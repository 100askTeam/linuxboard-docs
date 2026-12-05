---
sidebar_position: 2
sidebar_label: Tina 5.0 SDK 编译
---

# Tina 5.0 SDK 源码配置与编译

本章节介绍如何获取全志 **T527 Tina Linux 5.0 AIoT V1.0** 官方 SDK 源码包、合入 **Avaota-A1** 板级适配仓库并完成系统固件的编译、打包与烧写。

---

## 1. 获取 Tina 5.0 AIoT SDK 源码包

全志 T527 Tina 5.0 源码与公版参考文档托管在百度网盘，请前往下载：

| 资源项 | 链接与说明 |
| --- | --- |
| **百度网盘分享链接** | [AvaotaA1-T527-Tina5SDK（点击打开）](https://pan.baidu.com/s/15zFYFGKBZjs6KlcOt827ug?pwd=jkdz) |
| **提取码** | **`jkdz`** |
| **网盘目录清单** | ① `T527_Tina5.0_AIOT_V1.0.tar.gz`（Tina 5.0 AIoT 主源码压缩包）<br/>② `T527_Tina5.0_AIOT_V1.0-md5.txt`（MD5 完整性校验文件）<br/>③ `全志公版资料/`（T527 芯片手册、NPU/VPU/异构核开发指南等公版文档） |

![AvaotaA1-T527-Tina5SDK 百度网盘目录内容](./images/tina5-sdk-netdisk.png)

将下载好的 `T527_Tina5.0_AIOT_V1.0.tar.gz` 与 `T527_Tina5.0_AIOT_V1.0-md5.txt` 拷贝到 Ubuntu 编译主机的 Linux 原生目录（例如 `~/t527_sdk/`）。

---

## 2. 校验 MD5 并解压 SDK 源码

进入存放压缩包的目录，先执行 MD5 校验以排除网盘下载损坏，随后解压源码：

```bash
mkdir -p ~/t527_sdk && cd ~/t527_sdk

# 1. 校验压缩包完整性（输出 OK 后再解压）
md5sum -c T527_Tina5.0_AIOT_V1.0-md5.txt

# 2. 解压 Tina 5.0 SDK（耗时约 3–8 分钟，视磁盘速度而定）
tar -xzvf T527_Tina5.0_AIOT_V1.0.tar.gz
```

解压完成后，SDK 根目录（以 `T527_Tina5.0_SDK` 为例）包含以下核心子目录：

```text
T527_Tina5.0_SDK/
├── build.sh                  # 统一配置、编译、打包入口脚本（调用 build/mkcommon.sh）
├── brandy/brandy-2.0/        # Boot0 (SPL) 与 U-Boot-2018 源码（sun55iw3p1_t527_defconfig）
├── bsp/                      # 全志独立 BSP 驱动与公版 DTSI（DRM/VIN/AWLINK/RemoteProc 等）
├── buildroot/buildroot-202205/  # Buildroot 2022.05 根文件系统（sun55iw3p1_aiot_defconfig）
├── device/config/chips/t527/ # T527 板级方案配置（demo_linux_aiot/linux-5.15/board.dts 等）
├── kernel/linux-5.15/        # Linux 5.15.147 aarch64 内核源码树
├── platform/allwinner/       # 全志应用框架（wifimanager / btmanager / TPlayer / CedarX 等）
├── prebuilt/                 # 预编译库与工具链压缩包
├── rtos/                     # XuanTie E906 RISC-V FreeRTOS（t527_e906）与 HiFi4 DSP 源码
├── tee_kit/                  # OP-TEE / ARM Trusted Firmware (BL31)
└── out/                      # 编译输出目录（工具链解压路径、临时产物与最终 .img 固件）
```

:::tip 若压缩包内采用 repo 本地仓库结构
部分版本解压后若存在隐藏目录 `.repo/` 而工作区文件尚未检出，请在 SDK 根目录执行：

```bash
.repo/repo/repo sync -l
```
:::

---

## 3. 拉取并合入 Avaota-A1 板级适配仓库（Overlay）

100ASK 为 T527-AvaotaA1 提供了专用板级适配补丁仓库 **`DongshanPI/T527-AvaotaA1_Tina5SDK`**，基于全志 T527 Tina 5.0 AIoT (`demo_linux_aiot`) 完成 **Avaota-A1 v1.7** 硬件差异适配：

```bash
cd ~/t527_sdk
git clone https://github.com/DongshanPI/T527-AvaotaA1_Tina5SDK.git
cd T527-AvaotaA1_Tina5SDK
git submodule update --init

# 将板级适配文件覆盖拷贝到 Tina 5.0 SDK 根目录（请将目标路径替换为实际解压目录）
cp -rfvd ./* ~/t527_sdk/T527_Tina5.0_SDK/
```

### Avaota-A1 v1.7 相对全志公版的主要板级适配要点

| 适配模块 | 核心修改路径 | 适配内容说明 |
| --- | --- | --- |
| **板级设备树与内核配置** | `device/config/chips/t527/configs/demo_linux_aiot/linux-5.15/board.dts`<br/>`device/config/chips/t527/configs/demo_linux_aiot/linux-5.15/bsp_defconfig` | 对齐 Avaota-A1 v1.7 硬件引脚与电源域，启用 `CONFIG_AW_DRM=y` 显示框架 |
| **板载 1.14" IPS 彩屏 (`TFT1`)** | `kernel/linux-5.15/drivers/staging/fbtft/fb_avaota_st7789v3.c` | 新增 `ZJY114TC-IG01-HSD`（ST7789V3，240×135）驱动（`CONFIG_FB_TFT_AVAOTA_ST7789V3=y`），挂载于 `&r_spi0`（`PL8–PL13`），并解除公版 `s_irrx (PL11)` / `usbc0 ID (PL10)` / `s_twi0` 引脚冲突 |
| **Wi-Fi 6 / BT 5.4 (`AW869C`)** | `board.dts` + `/etc/init.d/S90wifi_start` | 修正无线模组控制引脚为 `PG13 (wlan_regon)`、`PG14 (wlan_hostwake)`、`PG12 (bt_rst_n)`；开机按序加载 `aic8800_bsp.ko` → `aic8800_fdrv.ko` → `aic8800_btlpm.ko` 并拉起 `wifi_daemon` |
| **双千兆网口 (`GMAC0/1`)** | `board.dts` | 双路 RGMII（`tx-delay=<3>`、`rx-delay=<4>`），`gmac1` PHY 硬件复位引脚设为 `PI5` |
| **FPC1 显示与 Goodix 触摸** | `bsp/drivers/drm/panel/d320fpc2403.c`<br/>`board.dts` (`&twi4`) | 基于 DRM/KMS 适配 `FPC1` MIPI DSI 面板，并在 `&twi4`（`PB13/PB14`）启用 `goodix,gt911`（`reg=0x14`，`irq=PB12`，`reset=PB11`）；将 `reg_usb0_vbus` 改至 `PI12` 避让 `PB12` |
| **FPC2 摄像头 1.8V 电源域** | `board.dts` (`&pio` / `&twi3` / `&pd1`) | 设置 `vcc-pk-supply = <&reg_bldo3>`（1.8V）、`&twi3`（`PK10/PK11`）供电为 `reg_bldo3`，并为 `pd1_vi@A523_PCK_VI` 添加 `ppu-always-on` 防止运行时休眠钳位 |
| **ADB OTG 模式切换** | `/etc/init.d/S50adb_start` | 适配 T527 (`sun55iw3p1`) 节点 `/sys/devices/platform/soc@3000000/10.usbc0/otg_role` 与 `usb_device`，开机自动拉起 FunctionFS `adbd` |

---

## 4. 配置方案、全量编译与固件打包

全志 Tina Linux 5.0 AIoT SDK 统一使用根目录下的 **`./build.sh`** 脚本（内部由 `build/mkcommon.sh` 调度）进行方案配置、分模块编译与镜像打包：

### 第 1 步：选择板级方案配置

```bash
cd ~/t527_sdk/T527_Tina5.0_SDK
./build.sh config
```

在交互菜单中依次核对以下与实测 SDK（`.buildconfig`）一致的选项（序号以终端实际提示为准）：

| 配置项 | 选择值 | 对应底层变量 |
| --- | --- | --- |
| **Platform** | `linux` | `LICHEE_PLATFORM=linux` |
| **Linux Dev (Rootfs)** | **`buildroot`**（Buildroot 2022.05） | `LICHEE_LINUX_DEV=buildroot` (`sun55iw3p1_aiot_defconfig`) |
| **IC** | **`t527`** | `LICHEE_IC=t527` (`LICHEE_CHIP=sun55iw3p1`) |
| **Board** | **`demo_linux_aiot`** | `LICHEE_BOARD=demo_linux_aiot` |
| **Kernel** | **`linux-5.15`**（Linux 5.15.147） | `LICHEE_KERN_VER=linux-5.15` (`LICHEE_KERN_DEFCONF=bsp_defconfig`) |
| **Flash** | `default` | 兼容板载 eMMC 5.1 与 TF 卡 |

### 第 2 步：执行全量编译与常用增量命令

```bash
# 全量编译（Bootloader + Linux 5.15 内核与 BSP + Buildroot 根文件系统 + 协处理器固件）
./build.sh
```

首次全量编译耗时约 20–60 分钟（取决于主机 CPU 核心数与磁盘 IO）。日常开发调试时，可按需执行以下单模块命令加速迭代：

| 常用命令 | 作用说明 |
| --- | --- |
| `./build.sh bootloader` | 单独编译 `brandy-2.0`（Boot0 / SPL 与 U-Boot-2018） |
| `./build.sh kernel` | 增量编译 Linux 5.15 内核、独立 `bsp/` 驱动模块与设备树 |
| `./build.sh dtb` / `./build.sh modules` | 仅重新编译设备树（`.dtb`）或内核模块（`.ko`） |
| `./build.sh menuconfig` | 打开内核图形配置菜单；修改后执行 `./build.sh saveconfig` 回存至 `bsp_defconfig` |
| `./build.sh buildroot_menuconfig` | 打开 Buildroot 2022.05 软件包菜单；修改后执行 `./build.sh buildroot_saveconfig` 保存 |
| `./build.sh buildroot_rootfs` | 重新构建 Buildroot 根文件系统（输出 `rootfs.ext4`，默认配置容量 512 MB） |
| `./build.sh rtos` / `./build.sh dsp` | 单独编译 XuanTie E906 RISC-V FreeRTOS（`amp_rv0.bin`）或 HiFi4 DSP（`amp_dsp0.bin`）固件 |
| `./build.sh clean` / `./build.sh distclean` | 清理中间编译产物 / 彻底重置编译配置 |

### 第 3 步：打包完整烧录镜像

编译完成后执行打包命令，按 `device/config/chips/t527/configs/demo_linux_aiot/buildroot/sys_partition.fex`（包含 `boot-resource` 32 MiB、`env` 16 MiB、`boot` 96 MiB、`rootfs` 2 GiB、`UDISK`）封装全志标准单文件固件：

```bash
./build.sh pack
```

打包成功后，终端会输出最终固件路径：

```text
out/t527_linux_demo_linux_aiot_uart0.img
```

---

## 5. 烧录自编译固件到开发板

将生成的 **`out/t527_linux_demo_linux_aiot_uart0.img`** 拷贝到电脑主机，按照 [更新系统固件（Lynx Imager 线刷）](../QuickStart/FlashSystem) 写入板载 eMMC 5.1，上电后即可在 UART0 串口终端查看您自己编译的新系统！
