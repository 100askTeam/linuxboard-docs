---
sidebar_position: 3
sidebar_label: Linux 应用交叉编译入门
description: 使用 OmniGate-T153 SDK 交叉编译工具链编译 C 程序，通过 ADB 上传至开发板并运行验证。
---

# Linux 应用交叉编译入门

**前置条件**：已完成 [启动开发板](../01-QuickStart/01-BootAndLogin.md)，且 Ubuntu 编译主机上的 SDK 已完成一次 `./build.sh config`（交叉工具链已解压至 `out/toolchain/`）。

| 执行位置 | 完成工作 |
| --- | --- |
| Ubuntu 编译主机 | 编写 C 源码、用 Arm 交叉编译器编译、`file` 检查架构 |
| 开发板（串口或 ADB） | 接收可执行文件、赋予执行权限并运行 |

## 第 1 步：编写测试源码

在 **Ubuntu 编译主机**新建工作目录并创建 `helloworld.c`：

```bash
mkdir -p ~/t153-app/hello
cd ~/t153-app/hello
cat > helloworld.c <<'EOF'
#include <stdio.h>

int main(void)
{
    printf("OmniGate-T153 Hello World!\n");
    return 0;
}
EOF
```

## 第 2 步：加载 SDK 交叉编译工具链

主机自带的 `gcc` 生成的是 x86-64 程序，无法在开发板上运行。将 SDK 中的 Linaro Arm 交叉编译器加入当前终端 `PATH`（把 `/home/ubuntu/T153_Tina5SDK-V1` 替换为你的实际 SDK 根目录）：

```bash
export T153_SDK_ROOT="/home/ubuntu/T153_Tina5SDK-V1"
export T153_TOOLCHAIN="$T153_SDK_ROOT/out/toolchain/gcc-linaro-11.3.1-2022.06-x86_64_arm-linux-gnueabihf/bin"
export PATH="$T153_TOOLCHAIN:$PATH"

arm-linux-gnueabihf-gcc --version
```

正常会输出 `arm-linux-gnueabihf-gcc (GCC) 11.3.1 20220604`。

## 第 3 步：交叉编译并检查架构

编译 `helloworld.c`，并用 `file` 与 `readelf` 确认生成的是 32 位 ARM hard-float 可执行文件：

```bash
cd ~/t153-app/hello
arm-linux-gnueabihf-gcc helloworld.c -o helloworld
file helloworld
readelf -l helloworld | grep interpreter
```

预期输出包含：

```text
helloworld: ELF 32-bit LSB executable, ARM, EABI5 version 1 (SYSV), dynamically linked, interpreter /lib/ld-linux-armhf.so.3, ...
      [Requesting program interpreter: /lib/ld-linux-armhf.so.3]
```

> 看到 `ARM, EABI5` 即正确；若显示 `x86-64`，说明误用了主机 `gcc`。

## 第 4 步：通过 ADB 上传到开发板

将开发板 USB 数据线接入主机（参考 [启动开发板](../01-QuickStart/01-BootAndLogin.md) 中 ADB 连接步骤），执行推送：

```bash
adb devices
adb push ~/t153-app/hello/helloworld /tmp/
```

:::tip 编译主机与开发板不在同一台电脑时

若在独立 Ubuntu 主机编译、开发板插在 Windows 电脑上，可先用 `scp ubuntu@<Ubuntu-IP>:~/t153-app/hello/helloworld .` 拉回 Windows，再在 Windows 终端执行 `adb push helloworld /tmp/`。

:::

## 第 5 步：在开发板运行程序

通过串口终端或 `adb shell` 进入开发板 Linux Shell，赋予执行权限并运行：

```bash
chmod +x /tmp/helloworld
/tmp/helloworld
```

终端输出以下内容即完成整个交叉编译闭环：

```text
OmniGate-T153 Hello World!
```

:::info 临时测试 vs 随固件交付

`/tmp` 位于内存文件系统，断电重启后会清空，适合快速迭代测试（覆盖前需先结束正在运行的同名进程）。需随系统长期交付的应用，请加入 Buildroot package 或板级 `buildroot/overlay/` 后重新打包固件。

:::

## 常见问题

| 现象 | 处理 |
| --- | --- |
| `arm-linux-gnueabihf-gcc: command not found` | 检查 `T153_TOOLCHAIN` 路径是否存在；若 `out/toolchain` 为空，先在 SDK 根目录执行一次 `./build.sh config` |
| `file` 显示 `x86-64` | 误用了主机 `gcc`，改用 `arm-linux-gnueabihf-gcc` 重新编译 |
| `adb devices` 为空 | 检查是否接在分线器金属 USB 母口或直连 `USB2`，以及数据线是否支持数据传输 |
| 板端运行报 `Permission denied` | 执行 `chmod +x /tmp/helloworld` |
| 板端报 `not found` 但文件存在 | 用 `file` 和 `readelf -l` 核对架构与动态链接器 `/lib/ld-linux-armhf.so.3` |
| 板端提示缺少 `.so` 动态库 | 使用同版本 SDK 工具链与 sysroot 编译，或在 Buildroot 中勾选对应运行库，切勿拷贝主机 x86 库 |
