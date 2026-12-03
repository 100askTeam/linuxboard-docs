---
sidebar_position: 2
sidebar_label: Tina SDK 编译与打包
description: 完成 OmniGate-T153 Tina Linux 5.0 SDK 根目录确认、板级配置应用、方案选择、全量编译打包与产物核验。
toc_max_heading_level: 3
---

# Tina SDK 编译与打包

**前置条件**：已完成 [准备编译主机环境](./01-ConfigHostEnv.md)（Ubuntu 24.04 x86_64，SDK 所在 ext4 分区预留不少于 100 GB 可用空间）。

| 项目 | 对应配置 |
| --- | --- |
| Tina SDK / 内核 | Tina Linux 5.0 · Linux `5.10.198`（`linux-5.10-origin`） |
| 根文件系统 | Buildroot `2022.05`（`sun8iw22p1_t153_mmc_defconfig`） |
| 方案 / 目标板 | `t153` · `omnigate` · `buildroot` · `default`（eMMC） |
| 交叉编译器 | Linaro GCC `11.3.1`（`arm-linux-gnueabihf-`） |
| E907 固件工程 | `t153_e907_bga_demo`（`amp_rv0.bin`） |

```mermaid
flowchart LR
    A[解压基础 SDK] --> B[应用 OmniGate overlay]
    B --> C[build.sh config 选 omnigate]
    C --> D[build.sh 全量编译]
    D --> E[build.sh pack 打包]
    E --> F[核验 .img 与 amp_rv0.bin]
```

## 第 1 步：获取并确认 SDK 根目录

从百度网盘文件夹 `DshanPI-OminiGate_T153MX` 下载基础 SDK 压缩包：

- 链接：[https://pan.baidu.com/s/1ai6yzYs5ujDba-luz-JeXw](https://pan.baidu.com/s/1ai6yzYs5ujDba-luz-JeXw)
- 提取码：`6mtk`

解压到 Ubuntu 本地 ext4 分区（路径不含空格、中文或 `@`，例如 `~/T153_Tina5SDK-V1`），进入解压后的顶层目录并校验：

```bash
test -f build/.tinatopdir && test -f build/envsetup.sh && \
test -x build.sh && test -d device && test -d kernel && test -d buildroot && \
echo "SDK root OK"
```

看到 `SDK root OK` 再继续。后续所有命令均在此目录执行：

```text
T153_Tina5SDK-V1/                  ← SDK 根目录（执行所有构建命令）
├── build/                         构建框架、envsetup.sh 与打包脚本
├── build.sh -> build/top_build.sh 顶层构建入口
├── brandy/                        boot0、U-Boot 等启动组件
├── buildroot/                     Buildroot 2022.05 源码与板级 defconfig
├── device/config/chips/t153/      T153 芯片配置（configs/omnigate/ 为本板配置）
├── kernel/linux-5.10-origin/      Linux 5.10.198 内核源码
├── out/                           编译与打包产物目录
├── platform/                      全志平台用户态组件
└── rtos/                          E907 FreeRTOS 源码
```

## 第 2 步：检查或应用 OmniGate 板级配置

在 SDK 根目录检查是否已内置 OmniGate 板级配置：

```bash
test -f device/config/chips/t153/configs/omnigate/buildroot/BoardConfig.mk && \
echo "OmniGate config exists"
```

若已输出 `OmniGate config exists`，可直接跳到第 3 步；若文件不存在，拉取板级适配仓库并应用 overlay：

```bash
git clone https://github.com/dshanpi/T153MX-Tina5SDK_OmniGate.git ../T153MX-Tina5SDK_OmniGate
../T153MX-Tina5SDK_OmniGate/scripts/apply_overlay.sh "$PWD"
```

:::tip 离线环境与脚本说明

- `apply_overlay.sh` 会校验目标 SDK 根目录存在 `.repo/` 目录，复制 `overlay/` 后自动执行校验；不会自动删除旧文件（如需删除请先审阅 `meta/delete_list.txt`）。
- 板级仓库已在 `overlay/buildroot/buildroot-202205/dl/` 预置 4G 所需的 9 个离线源码包（ModemManager、libqmi、libmbim、uqmi、pppd、usb-modeswitch、jimtcl 等），离线环境可提前随仓库一并拷贝，无需在编译时重新联网拉取。

:::

## 第 3 步：加载环境并选择方案

当前 SDK 为 Buildroot 体系，使用 `./build.sh config` 选择方案（**不提供** OpenWrt 的 `lunch` 命令）：

```bash
source build/envsetup.sh
./build.sh config
```

按菜单名称依次选择（增加其他板型后左侧序号可能变化，**以名称为准**）：

| 提示项 | 选择值 |
| --- | --- |
| `platform` | `linux` |
| `linux_dev` | `buildroot` |
| `ic` | `t153` |
| `board` | `omnigate` |
| `flash` | `default`（对应 eMMC） |
| `kern_name` | `linux-5.10-origin` |

配置完成后会写入根目录 `.buildconfig`，执行以下命令核对关键项：

```bash
grep -E 'LICHEE_(BOARD|LINUX_DEV|KERN_VER|BR_VER|BR_DEFCONF|COMPILER_TAR)=' .buildconfig
```

预期输出包含以下 6 行：

```text
export LICHEE_LINUX_DEV=buildroot
export LICHEE_BOARD=omnigate
export LICHEE_KERN_VER=linux-5.10-origin
export LICHEE_BR_VER=202205
export LICHEE_BR_DEFCONF=sun8iw22p1_t153_mmc_defconfig
export LICHEE_COMPILER_TAR=arm/gcc-linaro-11.3.1-2022.06-x86_64_arm-linux-gnueabihf.tar.xz
```

## 第 4 步：完整编译与打包

`./build.sh` 负责编译 Bootloader、Linux 内核、Buildroot 根文件系统与 E907 RTOS；`./build.sh pack` 负责按分区表组装最终 `.img` 烧录固件。两条命令须依次成功：

```bash
mkdir -p build-logs
set -o pipefail
./build.sh 2>&1 | tee build-logs/full-build.log
./build.sh pack 2>&1 | tee build-logs/pack.log
```

:::warning 排查失败时务必启用 `pipefail`

配合 `tee` 记录日志时，`set -o pipefail` 可保证编译出错时命令仍返回非零退出码（可用 `echo $?` 检查）。若编译报错，请保留日志中**第一处 `error`** 定位原因，修正后直接重跑 `./build.sh` 即可复用已编译产物。

:::

打包成功结尾会出现 `Dragon execute image.cfg SUCCESS`、`image is at` 和 `pack finish`：

```console
pack : Dragon execute image.cfg SUCCESS !
pack : ----------image is at----------
pack : 460M /home/ubuntu/T153_Tina5SDK-V1/out/t153_linux_omnigate_uart0.img
pack : pack finish
```

> 镜像大小会随软件裁剪变化（当前基线约 460 MB），以 `image is at` 下一行输出的绝对路径为准。

## 第 5 步：核对产物

确认目标镜像非空、时间戳属于本次打包，并记录校验值供烧录后核对：

```bash
stat -c '%y  %s bytes  %n' out/t153_linux_omnigate_uart0.img
sha256sum out/t153_linux_omnigate_uart0.img
ls -lh out/t153/omnigate/buildroot/zImage \
  out/t153/omnigate/pack_out/amp_rv0.bin \
  out/t153/omnigate/buildroot/buildroot/target/lib/firmware/amp_rv0.bin
```

| 产物 | 路径 | 说明 |
| --- | --- | --- |
| 完整烧录固件 | `out/t153_linux_omnigate_uart0.img` | 交付烧录用完整 eMMC 镜像 |
| 镜像构建副本 | `out/t153/omnigate/buildroot/t153_linux_omnigate_uart0.img` | 与顶层镜像同内容硬链接 |
| Linux 内核 | `out/t153/omnigate/buildroot/zImage` | 内核镜像（不可单独烧录） |
| E907 打包固件 | `out/t153/omnigate/pack_out/amp_rv0.bin` | `pack` 阶段使用的 AMP 固件 |
| E907 根文件系统副本 | `out/t153/omnigate/buildroot/buildroot/target/lib/firmware/amp_rv0.bin` | Linux `remoteproc` 运行期加载文件 |

核对无误后，进入 [更新系统固件](../01-QuickStart/02-FlashSystem.md) 烧录到开发板。

## 第 6 步：修改源码后的分组件编译与配置菜单

完成过一次全量构建后，日常修改单个组件可直接增量编译，**最后仍须执行 `./build.sh pack`** 生成新镜像：

| 修改内容 | 增量命令 | 随后打包 |
| --- | --- | --- |
| Linux 内核源码或配置 | `./build.sh kernel` | `./build.sh pack` |
| 设备树（`board.dts`） | `./build.sh dtb` | `./build.sh pack` |
| U-Boot / SPL | `./build.sh uboot`（或 `./build.sh bootloader`） | `./build.sh pack` |
| Buildroot 软件包 / rootfs overlay | `./build.sh rootfs` | `./build.sh pack` |
| E907 RTOS 源码 | `./build.sh rtos && ./build.sh rootfs` | `./build.sh pack` |
| 全量重建 / 跨组件修改 | `./build.sh` | `./build.sh pack` |

> 说明：`./build.sh rootfs` 会依次执行 Buildroot 编译与 `pack_buildroot_rootfs`（同步 `/lib/firmware/amp_rv0.bin` 并重新生成 `rootfs.ext4`）；若仅执行 `./build.sh buildroot_rootfs`，不会刷新打包用的 `rootfs.ext4`。

常用配置菜单与清理命令：

```bash
./build.sh menuconfig             # 配置 Linux 内核（保存后可执行 ./build.sh saveconfig）
./build.sh buildroot_menuconfig   # 配置 Buildroot 软件包（保存：./build.sh buildroot_saveconfig）
./build.sh uboot_menuconfig       # 配置 U-Boot（保存：./build.sh uboot_saveconfig）
./build.sh clean                  # 清理当前方案编译产物（慎用 distclean，会清除更多配置）
```

## 常见问题

| 现象 | 原因与处理 |
| --- | --- |
| `Please source envsetup.sh in the root of SDK` | 未在包含 `build/.tinatopdir` 的 SDK 根目录执行命令 |
| `./build.sh config` 列表中没有 `omnigate` | 尚未应用 OmniGate overlay 或应用路径有误，按第 2 步核对 `BoardConfig.mk` |
| `apply_overlay.sh` 提示 `无效 Tina SDK 目录` | 脚本会检查目标根目录下的 `.repo/`，请确认传入的是完整 SDK 根目录 |
| 编译器无法执行 / 缺 32 位库 | 确认主机为 `x86_64`，并安装 `gcc-multilib` 与 `g++-multilib` |
| 镜像修改未生效或时间戳未变 | 忘记执行 `./build.sh pack`，或误烧录了历史 `.img` 文件 |
