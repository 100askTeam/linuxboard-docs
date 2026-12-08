---
sidebar_position: 1
sidebar_label: 固件、SDK 与原理图
---

# 资料下载中心

本页汇总 **T527-AvaotaA1 (v1.7)** 全部 **Tina Linux 5.0** 开发与开源硬件资源，包括 **出厂默认系统镜像**、**Tina 5.0 AIoT SDK 百度网盘**、**板级适配 Overlay 仓库**、**CERN-OHL-S 开源硬件工程** 以及 **烧录调试工具**。

---

## 1. 出厂默认系统镜像（推荐）

| 资源名称 | 获取地址与说明 |
| --- | --- |
| **镜像目录（高速直链）** | [https://dl.100ask.net/Hardware/MPU/T527-AvaotaA1/images/](https://dl.100ask.net/Hardware/MPU/T527-AvaotaA1/images/) |
| **最新默认固件（v1.7）** | [T527-AvaotaA1_v1.7_Tina5.0_Default_20261208.zip](https://dl.100ask.net/Hardware/MPU/T527-AvaotaA1/images/T527-AvaotaA1_v1.7_Tina5.0_Default_20261208.zip)（约 599 MB）<br/>• 解压得到完整烧录镜像 `t527_linux_demo_linux_aiot_uart0.img`（约 1.1 GB），使用 Lynx Imager 写入板载 eMMC，详见 [烧录系统固件](../QuickStart/FlashSystem)<br/>• 基于 `Tina Linux 5.0 AIoT`（`Linux 5.15.147` · Buildroot），开箱支持双千兆以太网、Wi-Fi 6 / 蓝牙 5.4、板载 CAN、多屏与 1.14" IPS 屏、TF 卡热插拔、4× WS2812B 与 GPU / NPU / 4K 编解码 |
| **SHA-256 校验值** | • `.zip`：`066b4e57c545b2f1e5a443ce1dff11ba3483f223aeeb1d801857f8f192ef7a89`<br/>• `.img`：`92a1f99536c01c3e063b9dab150839957ff610e025c40eb3f286f4166e4d56bc` |

---

## 2. Tina Linux 5.0 AIoT SDK 与全志公版资料

| 资源名称 | 获取地址与说明 |
| --- | --- |
| **AvaotaA1-T527-Tina5SDK（百度网盘）** | 链接：[https://pan.baidu.com/s/15zFYFGKBZjs6KlcOt827ug?pwd=jkdz](https://pan.baidu.com/s/15zFYFGKBZjs6KlcOt827ug?pwd=jkdz)<br/>提取码：**`jkdz`** |
| **网盘内包含文件** | • `T527_Tina5.0_AIOT_V1.0.tar.gz` — 全志 T527 Tina 5.0 AIoT V1.0 源码包（需配合下方 Overlay 仓库编译）<br/>• `T527_Tina5.0_AIOT_V1.0-md5.txt` — 源码压缩包 MD5 校验文件<br/>• `全志公版资料/` — T527 芯片手册、NPU / VPU / DSP / RISC-V 开发指南等公版资料 |
| **板级适配 Overlay 仓库（GitHub）** | [DongshanPI/T527-AvaotaA1_Tina5SDK](https://github.com/DongshanPI/T527-AvaotaA1_Tina5SDK)<br/>解压基础 SDK 后执行 `scripts/apply_overlay.sh "$PWD"` 合入 Avaota-A1 v1.7 板级适配，详见 [Tina 5.0 SDK 编译](../Development/DevelopmentEnvironmentSetup) |

---

## 3. Avaota-A1 v1.7 开源硬件工程（CERN-OHL-S）

Avaota-A1 硬件工程遵循 **CERN-OHL-S** 开源硬件许可，同时提供 GitHub 主仓库与国内 Gitee 镜像：

| 资料类别 | GitHub 主仓库 | Gitee 国内镜像 |
| --- | --- | --- |
| **01 · 原理图 PDF (`01_SCH`)** | [查看原理图](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/01_SCH) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/01_SCH) |
| **02 · PCB 文件 (`02_PCB`)** | [查看 PCB](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/02_PCB) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/02_PCB) |
| **03 · Gerber 制板文件 (`03_GERBER`)** | [查看 Gerber](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/03_GERBER) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/03_GERBER) |
| **04 · BOM 物料清单 (`04_BOM`)** | [查看 BOM](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/04_BOM) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/04_BOM) |
| **05 · SMT 坐标点位 (`05_PICKANDPLACE`)** | [查看坐标文件](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/05_PICKANDPLACE) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/05_PICKANDPLACE) |
| **06 · 整板 3D 结构模型 (`06_3D`)** | [查看 3D 模型](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/06_3D) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/06_3D) |
| **07 · Altium Designer 转换版 (`07_ADPCB`)** | [查看 AD 工程](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/07_ADPCB) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/07_ADPCB) |
| **08 · 嘉立创EDA专业版工程 (`08_JLCEDA`)** | [查看 EasyEDA Pro 工程](https://github.com/AvaotaSBC/Avaota-A1/tree/master/hardware/v1.7/08_JLCEDA) | [国内镜像](https://gitee.com/avaotasbc/avaota-a1/tree/master/hardware/v1.7/08_JLCEDA) |

---

## 4. 烧录调试工具与购买渠道

| 工具 / 渠道 | 获取地址 | 用途说明 |
| --- | --- | --- |
| **Lynx Imager** | [GitHub Releases](https://github.com/dshanpi/lynx-imager/releases) | 桌面图形化烧录工具，内置 Windows USB FEL 驱动一键安装（在「设备连接」页右上角点击 **安装驱动**），自动识别全志 T527 FEL 设备并烧录 `.img` 固件至板载 eMMC，详见 [烧录系统固件](../QuickStart/FlashSystem) |
| **MobaXterm** | [mobaxterm.mobatek.net](https://mobaxterm.mobatek.net/) | Windows 串口调试（115200 8N1）与 SSH / SFTP 一体化终端 |
| **官方淘宝店（购买与技术交流群）** | [百问网官方淘宝店](https://detail.tmall.com/item.htm?id=796901435546&skuId=5786376139322) | 如需购买开发板或加入技术交流群，请联系淘宝客服 |
