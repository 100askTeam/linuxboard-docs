---
sidebar_position: 3
sidebar_label: HelloWorld 交叉编译
---

# aarch64 应用交叉编译入门（HelloWorld）

全志 T527 的 8 颗 Arm Cortex-A55 核心运行 **64 位 ARMv8 (`aarch64`) Tina Linux 5.0** 系统。本页演示如何在 Ubuntu 编译主机上编写第一个 C 程序，使用 `aarch64-linux-gnu-gcc`（静态链接快速验证）或 **Tina 5.0 SDK 内置交叉工具链**进行编译，并通过 ADB 或 SSH 推送至 **T527-AvaotaA1** 运行。

---

## 1. 编写示例源代码

在 Ubuntu 主机上新建实验目录与 `hello_t527.c`：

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

---

## 2. 使用 64 位交叉编译器编译

### 方式 A：静态链接（免配置 sysroot，推荐首次快速验证）

使用 `-static` 可避免主机与板端 `glibc` / `musl` 版本差异导致 `not found` 报错：

```bash
aarch64-linux-gnu-gcc -O2 -Wall -static hello_t527.c -o hello_t527
```

### 方式 B：使用 Tina 5.0 SDK 内置工具链动态链接（面向 Tina 5.0 正式应用）

若应用需要链接 Buildroot 根文件系统编译的第三方动态库（如 OpenCV、TPlayer / CedarX 视频编解码库、GStreamer、NPU VIP 推理库或 DRM/LVGL），请直接使用 SDK 解压后的官方 **ARM GNU Toolchain (`gcc-arm-10.3-2021.07`)** 并配合 Buildroot sysroot：

```bash
# 设定 SDK 根目录（请替换为您的实际路径）
export T527_SDK=~/t527_sdk/T527_Tina5.0_SDK

# 1. SDK 官方 64 位交叉编译器（执行一次 ./build.sh 后自动解压至 out/toolchain/）
export CC="$T527_SDK/out/toolchain/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-none-linux-gnu-gcc"

# 2. Buildroot 2022.05 目标板 sysroot（包含头文件与动态库）
export SYSROOT="$T527_SDK/out/t527/demo_linux_aiot/buildroot/buildroot/host/aarch64-buildroot-linux-gnu/sysroot"

# 3. 动态链接编译示例
$CC --sysroot="$SYSROOT" -O2 -Wall hello_t527.c -o hello_t527
```

### 确认目标架构为 `ARM aarch64`

```bash
file hello_t527
```

预期输出应包含 **`ELF 64-bit LSB executable, ARM aarch64`**：

```text
hello_t527: ELF 64-bit LSB executable, ARM aarch64, version 1 (GNU/Linux), ...
```

---

## 3. 推送到开发板并运行

### 通过 ADB 推送（Tina 5.0 USB-C OTG 连接）

```bash
adb push hello_t527 /root/
adb shell "chmod +x /root/hello_t527 && /root/hello_t527"
```

### 通过 SSH / SCP 推送（网口或 Wi-Fi 连接）

```bash
scp hello_t527 root@<开发板IP>:/root/
ssh root@<开发板IP> "chmod +x /root/hello_t527 && /root/hello_t527"
```

成功运行后，终端将打印当前内核版本（`Linux 5.15.147`）与 8 核在线数量：

```text
Hello T527-AvaotaA1!
System : Linux 5.15.147 (aarch64)
CPUs   : 8 online cores
```

---

## 4. CMake 交叉编译工具链模板

针对中大型 C / C++ 工程，可在项目根目录添加 `toolchain-t527.cmake`（默认优先使用 Tina 5.0 SDK 内置工具链与 Buildroot sysroot，未设置 `T527_SDK` 时回退到系统 `aarch64-linux-gnu-gcc`）：

```cmake
set(CMAKE_SYSTEM_NAME Linux)
set(CMAKE_SYSTEM_PROCESSOR aarch64)

if(DEFINED ENV{T527_SDK})
  set(TC_PREFIX "$ENV{T527_SDK}/out/toolchain/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-none-linux-gnu-")
  set(CMAKE_SYSROOT "$ENV{T527_SDK}/out/t527/demo_linux_aiot/buildroot/buildroot/host/aarch64-buildroot-linux-gnu/sysroot")
  set(CMAKE_C_COMPILER   "${TC_PREFIX}gcc")
  set(CMAKE_CXX_COMPILER "${TC_PREFIX}g++")
else()
  set(CMAKE_C_COMPILER   aarch64-linux-gnu-gcc)
  set(CMAKE_CXX_COMPILER aarch64-linux-gnu-g++)
endif()

set(CMAKE_FIND_ROOT_PATH_MODE_PROGRAM NEVER)
set(CMAKE_FIND_ROOT_PATH_MODE_LIBRARY ONLY)
set(CMAKE_FIND_ROOT_PATH_MODE_INCLUDE ONLY)
```

随后通过一条命令完成构建：

```bash
export T527_SDK=~/t527_sdk/T527_Tina5.0_SDK
cmake -B build -DCMAKE_TOOLCHAIN_FILE=toolchain-t527.cmake
cmake --build build -j$(nproc)
```
