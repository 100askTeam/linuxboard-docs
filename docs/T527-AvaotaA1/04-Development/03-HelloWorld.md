---
sidebar_position: 3
sidebar_label: 应用交叉编译与部署
---

# 使用 Tina 5.0 SDK 交叉编译与部署应用

**前置条件**：已完成一次 [Tina 5.0 SDK 编译与打包](./02-DevelopmentEnvironmentSetup.md)。SDK 编译完成后，会在 `out/t527/demo_linux_aiot/buildroot/buildroot/host/` 下自动生成与板端系统版本一致的 **64 位交叉编译器、`sysroot`、`pkg-config` 与 CMake 工具链文件**。

| 环节 | 说明 |
| --- | --- |
| **开发编译（Ubuntu 24.04）** | 使用 SDK 的 `host/bin/aarch64-none-linux-gnu-gcc` / `cmake` 编译（自动绑定板端 `glibc 2.33` 与头文件/库） |
| **快速调试部署（开发板）** | 通过 `adb push` 或 `scp` 传至 `/tmp/` 直接运行验证 |
| **随固件交付（开发板）** | 放入 `buildroot/100ask_default/usr/bin/`，执行 `./build.sh buildroot_rootfs && ./build.sh pack` 打包进 `.img` |

## 第 1 步：导入 SDK 工具链环境

在 Ubuntu 编译主机终端导入 SDK 的 Buildroot `host/bin` 路径（请将 `T527_SDK` 替换为您的实际路径）：

```bash
export T527_SDK=~/t527_sdk/T527_Tina5.0_SDK
export T527_HOST="$T527_SDK/out/t527/demo_linux_aiot/buildroot/buildroot/host"
export PATH="$T527_HOST/bin:$PATH"

aarch64-none-linux-gnu-gcc --version | head -n 1
```

正常输出：

```text
aarch64-none-linux-gnu-gcc (GNU Toolchain for the A-profile Architecture 10.3-2021.07 (arm-10.29)) 10.3.1 20210621
```

> 请直接使用 `$T527_HOST/bin/` 下的编译器包装脚本：它会自动传入目标板 `--sysroot`，无需手动指定头文件路径，也避免误用 Ubuntu 24.04 系统自带交叉编译器（`glibc 2.39`）导致板端（`glibc 2.33`）无法运行。

## 第 2 步：编译单文件程序（与链接 SDK 动态库）

新建工作目录并编写测试源码 `hello_t527.c`：

```bash
mkdir -p ~/t527_apps/hello && cd ~/t527_apps/hello

cat << 'EOF' > hello_t527.c
#include <stdio.h>
#include <sys/utsname.h>
#include <unistd.h>

int main(void) {
    struct utsname info;
    if (uname(&info) == 0) {
        printf("Hello T527-AvaotaA1!\n");
        printf("System : %s %s (%s)\n", info.sysname, info.release, info.machine);
        printf("CPUs   : %ld online cores\n", sysconf(_SC_NPROCESSORS_ONLN));
    }
    return 0;
}
EOF
```

执行编译并用 `file`、`readelf` 核对目标架构与动态链接器：

```bash
aarch64-none-linux-gnu-gcc -O2 -Wall hello_t527.c -o hello_t527
file hello_t527
readelf -l hello_t527 | grep interpreter
```

实测输出如下（确认为 `ARM aarch64` 且动态链接器为 `/lib/ld-linux-aarch64.so.1`）：

```text
hello_t527: ELF 64-bit LSB pie executable, ARM aarch64, version 1 (SYSV), dynamically linked, interpreter /lib/ld-linux-aarch64.so.1, for GNU/Linux 3.7.0, with debug_info, not stripped
      [Requesting program interpreter: /lib/ld-linux-aarch64.so.1]
```

### 链接 SDK 中的第三方库（使用 `pkg-config`）

`$T527_HOST/bin/pkg-config` 已自动指向目标板 `sysroot`，编译自己的业务程序时可直接查询链接参数（如 `libgpiod`、`alsa`、`egl glesv2`、`gstreamer-1.0` 等）：

```bash
# 查看 SDK 中可用的库列表
pkg-config --list-all

# 编译时直接引用头文件与库路径（以 libgpiod / ALSA / OpenGL ES 为例）
aarch64-none-linux-gnu-gcc -O2 app_gpio.c $(pkg-config --cflags --libs libgpiod) -o app_gpio
aarch64-none-linux-gnu-gcc -O2 app_audio.c $(pkg-config --cflags --libs alsa) -o app_audio
aarch64-none-linux-gnu-gcc -O2 app_gl.c $(pkg-config --cflags --libs egl glesv2) -o app_gl
```

## 第 3 步：使用 SDK 自带 CMake 工具链编译工程

多文件 C / C++ 工程无需手写工具链配置，直接使用 SDK 生成的 `toolchainfile.cmake` 即可：

```bash
cat << 'EOF' > CMakeLists.txt
cmake_minimum_required(VERSION 3.10)
project(hello_t527 C)
add_executable(hello_t527_cmake hello_t527.c)
EOF

cmake -B build -DCMAKE_TOOLCHAIN_FILE="$T527_HOST/share/buildroot/toolchainfile.cmake"
cmake --build build -j$(nproc)
file build/hello_t527_cmake
```

生成的 `build/hello_t527_cmake` 同样为 `ELF 64-bit LSB pie executable, ARM aarch64`，可直接推送到开发板运行。

## 第 4 步：部署到开发板运行

### 方式 A：调试阶段快速运行（ADB / SCP）

通过 USB-C OTG 使用 ADB 推送到 `/tmp/`（内存文件系统，适合反复覆盖调试）：

```bash
adb devices
adb push hello_t527 /tmp/
adb shell "chmod +x /tmp/hello_t527 && /tmp/hello_t527"
```

> 若在独立 Ubuntu 服务器上编译、开发板插在 Windows 电脑上，先在 Windows 终端执行 `scp ubuntu@<Ubuntu-IP>:~/t527_apps/hello/hello_t527 .` 拉回本地，再执行 `adb push hello_t527 /tmp/`。开发板接入同一局域网后，也可直接 `scp hello_t527 root@<开发板IP>:/tmp/` 并 `ssh` 运行。

板端实测运行输出：

```text
Hello T527-AvaotaA1!
System : Linux 5.15.147 (aarch64)
CPUs   : 8 online cores
```

### 方式 B：打包进系统固件（长期交付与开机自启）

程序调试完成后，如需固化进系统镜像（断电不丢失），将其拷贝到 Buildroot 的板级根文件系统覆盖目录 `buildroot/100ask_default/` 并重新打包即可：

```bash
# 1. 将编译好的可执行文件放入板级 rootfs overlay
cp ~/t527_apps/hello/hello_t527 "$T527_SDK/buildroot/100ask_default/usr/bin/"
chmod +x "$T527_SDK/buildroot/100ask_default/usr/bin/hello_t527"

# 2. （可选）如需开机自动运行，新增一个 init 脚本（例如 S99myapp）
cat << 'EOF' > "$T527_SDK/buildroot/100ask_default/etc/init.d/S99myapp"
#!/bin/sh
case "$1" in
    start) /usr/bin/hello_t527 >/var/log/myapp.log 2>&1 & ;;
    stop)  killall hello_t527 2>/dev/null || true ;;
esac
EOF
chmod +x "$T527_SDK/buildroot/100ask_default/etc/init.d/S99myapp"

# 3. 重新生成根文件系统并打包完整烧录固件
cd "$T527_SDK"
./build.sh buildroot_rootfs
./build.sh pack
```

重新烧录 `out/t527_linux_demo_linux_aiot_uart0.img` 后，程序即直接存在于开发板的 `/usr/bin/hello_t527`。

## 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| `aarch64-none-linux-gnu-gcc: command not found` | 检查 `T527_HOST` 路径是否正确；若 `buildroot/host` 为空，需先完成一次 `./build.sh` |
| `file` 显示 `x86-64` | 误用了主机 `gcc`，确认已把 `$T527_HOST/bin` 放到 `PATH` 最前面并调用 `aarch64-none-linux-gnu-gcc` |
| 板端运行报 `version 'GLIBC_2.3x' not found` | 误用了 Ubuntu 24.04 自带交叉编译器，改用 SDK 的 `$T527_HOST/bin/aarch64-none-linux-gnu-gcc` 重新编译 |
| 板端运行报 `Permission denied` | 执行 `chmod +x /tmp/hello_t527` 赋予可执行权限 |
| 板端提示缺少某个 `.so` 动态库 | 先在 `$T527_SDK` 执行 `./build.sh buildroot_menuconfig` 勾选对应库并重编根文件系统，勿拷贝主机 x86 库 |
