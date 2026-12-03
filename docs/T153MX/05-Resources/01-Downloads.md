---
sidebar_position: 1
sidebar_label: 固件、SDK 与硬件资料下载
description: OmniGate-T153 与 mCore-T153MX 默认系统固件、硬件工程资料包、全志 T153 芯片手册、Tina Linux 5.0 SDK 与烧录工具下载。
---

# 资料下载

本页集中提供 **mCore-T153MX 核心板** 与 **OmniGate-T153 底板** 开发、评估与硬件设计所需的全部公开资料，按阶段按需下载即可。

| 适用编译主机 | 软件基线 |
| --- | --- |
| Ubuntu 24.04 LTS `x86_64` | Tina Linux 5.0 · Linux `5.10.198` · Buildroot `2022.05` |

## 1. 默认系统固件（免编译直接烧录）

体验板卡接口或恢复出厂系统时，直接下载预编译默认固件（已内置 A7 Linux + E907 AMP Shell 等全部外设支持）：

- **公开下载目录**：[OmniGate-T153 默认固件目录](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/images/)
- **固件压缩包**：[t153_linux_omnigate_DefaultSystem.zip](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/images/t153_linux_omnigate_DefaultSystem.zip)（约 232 MB，标准 ZIP 格式，Windows / macOS 可直接右键解压）
- **SHA-256 校验值**：
  - ZIP 压缩包：`b3ee084e4e17417f179ec8c582e938ee8643a1c0305ff0c6ddd479bcba3e5364`
  - 解压后 `.img`：`0e325c38688b0129a3efb75da47b4edc45d11f3799200720be3285d196536511`

在 Ubuntu 主机下载并解压：

```bash
mkdir -p "$HOME/OmniGate-T153/firmware"
cd "$HOME/OmniGate-T153/firmware"
wget -c https://dl.100ask.net/Hardware/MPU/OmniGate-T153/images/t153_linux_omnigate_DefaultSystem.zip
unzip -o t153_linux_omnigate_DefaultSystem.zip -d DefaultSystem
ls -lh DefaultSystem/t153_linux_omnigate_DefaultSystem.img
```

解压得到 `.img` 固件后，按 [更新系统固件](../01-QuickStart/02-FlashSystem.md) 烧录。

## 2. 硬件工程资料包（原理图 / 位号图 / 封装库）

对应硬件版本 `mCore-T153-V1.1` / `OmniGate-T153MX V1`（[全部硬件文件目录](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/hardware/)）：

| 资料名称 | 文件名 | 用途 | 下载 |
| --- | --- | --- | --- |
| **核心板公开版接口原理图** | `mCore-T153MX-OpenSCH_V1.pdf` | 底板原理图设计参考 | [PDF 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/hardware/mCore-T153MX-OpenSCH_V1.pdf) |
| **核心板 AD PCB 封装库** | `mCore-T153MX-AD_PCB.zip` | 底板 PCB 140-Pin 封装设计 | [ZIP 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/hardware/mCore-T153MX-AD_PCB.zip) |
| **核心板 140-Pin 引脚复用表** | `mCore-T153MX-140Pin-Pinout.csv` | 硬件选脚与复用核对 | 在 [140-Pin 引脚定义](../02-Hardware/03-CoreboardPinout.md) 页面右上角点击「导出 CSV」 |
| **OmniGate 底板原理图（V1）** | `DshanPI_OmniGate-T153MX_SCH_V1.pdf` | 整板评估 / 参考电路设计 | [PDF 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/hardware/DshanPI_OmniGate-T153MX_SCH_V1.pdf) |
| **OmniGate 底板位号图（V1）** | `DshanPI_OmniGate-T153MX_bitmap_V1.pdf` | 器件位置核对与调试 | [PDF 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/hardware/DshanPI_OmniGate-T153MX_bitmap_V1.pdf) |

## 3. 全志 T153 芯片手册

以下为全志 T153 芯片官方 PDF 手册（[全部手册目录](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/datasheet/)）：

| 手册名称 | 文件名 | 适用场景 | 下载 |
| --- | --- | --- | --- |
| **T153 Brief（简介）** | `T153_Brief_V0.90.pdf` | 芯片核心架构、外设规格快速选型 | [PDF 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/datasheet/T153_Brief_V0.90.pdf) |
| **T153 Datasheet（数据手册）** | `T153_Datasheet_V1.00.pdf` | 电气参数、封装尺寸、功耗与引脚特性 | [PDF 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/datasheet/T153_Datasheet_V1.00.pdf) |
| **T153 User Manual（用户手册）** | `T153_User_Manual_V1.00.pdf` | 寄存器定义、时钟树、地址映射与各模块硬件细节 | [PDF 下载](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/datasheet/T153_User_Manual_V1.00.pdf) |

## 4. Tina Linux 5.0 基础 SDK 与板级仓库

### 基础 SDK

- **网盘文件夹**：`DshanPI-OminiGate_T153MX`
- **下载链接**：[百度网盘](https://pan.baidu.com/s/1ai6yzYs5ujDba-luz-JeXw)（提取码：`6mtk`）

### OmniGate 板级适配仓库（Overlay）

- **GitHub 仓库**：[dshanpi/T153MX-Tina5SDK_OmniGate](https://github.com/dshanpi/T153MX-Tina5SDK_OmniGate)
- **编译方案**：`t153_omnigate_mmc-buildroot`（Linux `5.10.198` + Buildroot `2022.05`）

下载基础 SDK 与板级仓库后，按 [准备编译主机环境](../04-Development/01-ConfigHostEnv.md) 和 [Tina SDK 编译与打包](../04-Development/02-DevelopmentEnvironmentSetup.md) 完成编译打包。

## 5. 烧录与串口调试工具

| 主机系统 | 工具名称 | 用途 |
| --- | --- | --- |
| **Windows / Linux / macOS** | [Lynx Imager（推荐）](https://github.com/dshanpi/lynx-imager/releases) | 桌面图形化烧录工具，自动识别全志 FEL 设备并烧录 `.img` 固件 |
| **Windows** | [全志 USB 烧录驱动](https://dl.100ask.net/Hardware/MPU/T113i-Industrial/Tools/AllwinnerUSBFlashDeviceDriver.zip) | 让 Windows 正确识别全志 FEL/FES 设备（`VID_1f3a_PID_efe8`） |
| **Ubuntu / Linux** | `picocom` / `minicom` | UART0 调试串口终端（`115200 8N1`） |
| **Windows** | MobaXterm / PuTTY | UART0 调试串口终端（`115200 8N1`） |
