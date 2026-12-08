---
sidebar_position: 2
sidebar_label: Tina 5.0 SDK 编译
---

# Tina 5.0 SDK 编译与打包

**前置条件**：已完成 [准备编译主机环境](./01-ConfigHostEnv.md)（Ubuntu 24.04 LTS x86_64，预留不少于 150 GB ext4 磁盘空间）。

## 第 1 步：下载并解压 SDK

从百度网盘下载 T527 Tina 5.0 SDK 压缩包与校验文件：

- **百度网盘链接**：[AvaotaA1-T527-Tina5SDK](https://pan.baidu.com/s/15zFYFGKBZjs6KlcOt827ug?pwd=jkdz)
- **提取码**：`jkdz`

![AvaotaA1-T527-Tina5SDK 百度网盘目录内容](./images/tina5-sdk-netdisk.png)

将 `T527_Tina5.0_AIOT_V1.0.tar.gz` 与 `T527_Tina5.0_AIOT_V1.0-md5.txt` 放到 Ubuntu 本地目录（路径不要含中文或空格，如 `~/t527_sdk`），校验后解压：

```bash
mkdir -p ~/t527_sdk && cd ~/t527_sdk
md5sum -c T527_Tina5.0_AIOT_V1.0-md5.txt
tar -xzvf T527_Tina5.0_AIOT_V1.0.tar.gz
```

进入解压后的 SDK 根目录（若源码尚未检出，可执行 `.repo/repo/repo sync -l`）：

```bash
cd ~/t527_sdk/T527_Tina5.0_SDK
```

## 第 2 步：应用板级 Overlay

在 SDK 根目录下拉取板级仓库并执行 `apply_overlay.sh`：

```bash
git clone https://github.com/DongshanPI/T527-AvaotaA1_Tina5SDK.git ../T527-AvaotaA1_Tina5SDK
../T527-AvaotaA1_Tina5SDK/scripts/apply_overlay.sh "$PWD"
```

终端输出 `Done: overlay copied.` 即完成。

## 第 3 步：选择编译方案

```bash
source build/envsetup.sh
./build.sh config
```

在交互菜单中按名称依次选择：

| 提示项 | 选择值 |
| --- | --- |
| `platform` | `linux` |
| `linux_dev` | `buildroot` |
| `ic` | `t527` |
| `board` | `demo_linux_aiot` |
| `flash` | `default` |
| `kern_name` | `linux-5.15` |

## 第 4 步：全量编译与打包

```bash
./build.sh
./build.sh pack
```

首次全量编译耗时约 20–60 分钟。打包完成后，烧录镜像生成在：

```text
out/t527_linux_demo_linux_aiot_uart0.img
```

将 `.img` 拷贝到电脑，按 [更新系统固件](../QuickStart/FlashSystem) 烧录到开发板即可。

## 常用增量编译与配置命令

完成一次全量编译后，修改单个模块可直接增量编译，完成后再执行 `./build.sh pack` 重新打包：

| 修改内容 | 编译命令 |
| --- | --- |
| U-Boot / SPL | `./build.sh bootloader` |
| Linux 内核与驱动 | `./build.sh kernel` |
| 仅设备树 / 仅内核模块 | `./build.sh dtb` / `./build.sh modules` |
| Buildroot 根文件系统 | `./build.sh buildroot_rootfs` |
| E906 RISC-V / HiFi4 DSP | `./build.sh rtos` / `./build.sh dsp` |

常用配置菜单：

```bash
./build.sh menuconfig             # 内核配置（保存：./build.sh saveconfig）
./build.sh buildroot_menuconfig   # Buildroot 软件包配置（保存：./build.sh buildroot_saveconfig）
./build.sh uboot_menuconfig       # U-Boot 配置（保存：./build.sh uboot_saveconfig）
./build.sh clean                  # 清理中间编译产物
```
