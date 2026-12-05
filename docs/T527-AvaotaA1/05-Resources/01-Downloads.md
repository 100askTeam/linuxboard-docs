---
sidebar_position: 1
sidebar_label: 固件、SDK 与原理图
---

# 资料下载中心

本页汇总 **T527-AvaotaA1 (v1.7)** 全部 **Tina Linux 5.0** 开发与开源硬件资源，包括 **Tina 5.0 AIoT SDK 百度网盘**、**板级适配 Overlay 仓库**、**CERN-OHL-S 开源硬件工程** 以及 **全志官方烧录调试工具**。

---

## 1. Tina Linux 5.0 AIoT SDK 与全志公版资料

| 资源名称 | 获取地址与说明 |
| --- | --- |
| **AvaotaA1-T527-Tina5SDK（百度网盘）** | 链接：[https://pan.baidu.com/s/15zFYFGKBZjs6KlcOt827ug?pwd=jkdz](https://pan.baidu.com/s/15zFYFGKBZjs6KlcOt827ug?pwd=jkdz)<br/>提取码：**`jkdz`** |
| **网盘内包含文件** | • `T527_Tina5.0_AIOT_V1.0.tar.gz` — 全志 T527 Tina 5.0 AIoT V1.0 完整源码包<br/>• `T527_Tina5.0_AIOT_V1.0-md5.txt` — 源码压缩包 MD5 校验文件<br/>• `全志公版资料/` — T527 芯片手册、NPU / VPU / DSP / RISC-V 开发指南等公版资料 |
| **板级适配 Overlay 仓库（GitHub）** | [DongshanPI/T527-AvaotaA1_Tina5SDK](https://github.com/DongshanPI/T527-AvaotaA1_Tina5SDK)<br/>包含 Avaota-A1 v1.7 设备树与板级驱动补丁，详见 [Tina 5.0 SDK 源码与编译](../Development/DevelopmentEnvironmentSetup) |

---

## 2. Avaota-A1 v1.7 开源硬件工程（CERN-OHL-S）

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

## 3. 烧录工具、USB 驱动与技术社区

| 工具 / 社区 | 获取地址 | 用途说明 |
| --- | --- | --- |
| **Lynx Imager（推荐）** | [GitHub Releases](https://github.com/dshanpi/lynx-imager/releases) | 桌面图形化烧录工具，自动识别全志 T527 FEL 设备并烧录 `.img` 固件至板载 eMMC |
| **全志 Windows USB FEL 驱动** | [AllwinnerUSBFlashDeviceDriver.zip](https://dl.100ask.net/Hardware/MPU/T113i-Industrial/Tools/AllwinnerUSBFlashDeviceDriver.zip) | 也可在 Lynx Imager 设备连接页右上角直接点击「安装驱动」一键安装 |
| **MobaXterm** | [mobaxterm.mobatek.net](https://mobaxterm.mobatek.net/) | Windows 串口调试（115200 8N1）与 SSH / SFTP 一体化终端 |
| **100ASK 全志技术社区** | [forums.100ask.net/c/aw/15](https://forums.100ask.net/c/aw/15) | 官方问题反馈、经验分享与社区技术交流 |
