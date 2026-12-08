---
sidebar_position: 1
sidebar_label: 规格参数
---

import { SbcOverviewCard } from '@site/src/components/T527HardwareDiagrams';

# 产品规格与配置说明

**T527-AvaotaA1** 是 AvaotaSBC 社区与 100ASK（百问网）联合推出的开源八核 AIoT 单板计算机（SBC），硬件设计采用 **CERN-OHL-S 强互惠开源硬件许可**（当前量产硬件版本 **v1.7**）。

:::info 一体化单板形态说明
T527-AvaotaA1 为 **100.00 × 75.00 mm 一体化整板开发板（SBC）**，全志 T527 主控、LPDDR4X 内存、eMMC 5.1 闪存与全部高速接口均直接集成于 8 层沉金主板之上，**不单独售卖核心板模块**。如需二次改板设计，可直接参考 [资料下载中心](../Resources/Downloads) 公开的 v1.7 开源原理图、PCB、BOM 与嘉立创EDA（EasyEDA Pro）工程文件。
:::

<SbcOverviewCard />

---

## 整板核心硬件规格

| 类别 | 规格参数 |
| --- | --- |
| **主控 SoC (`U14`)** | 全志 **Allwinner T527**（22 nm 工艺 · BGA664 封装） |
| **应用处理器 (CPUX)** | 8× Arm Cortex-A55 @ 最高 1.8 GHz（双 4 核 Cluster，1 MB 共享 L3 Cache，ARMv8.2 64 位） |
| **图形处理器 (GPU)** | Arm **Mali-G57 MC01**（支持 OpenGL ES 3.2/2.0/1.1、Vulkan 1.1/1.2/1.3、OpenCL 2.2） |
| **AI 算力与 ISP** | 内置 **2 TOPS NPU**（支持 INT8 / INT16 量化推理）；800 万像素在线 ISP + 1300 万像素离线 ISP |
| **实时小核与音频 DSP** | **XuanTie E906 RISC-V @ 200 MHz** + **HiFi4 DSP @ 600 MHz**（位于 CPUS / MCU 域，独立 MSGBOX 核间通信） |
| **视频编解码 (VPU)** | 解码：4K@60fps H.265 / VP9，4K@30fps H.264；编码：1080p@60fps / 4K@25fps H.264 |
| **板载内存 (`UD1`)** | **LPDDR4 / LPDDR4X**，支持 **1 GB / 2 GB / 4 GB**（32-bit 位宽，实际容量按出货版本装配） |
| **板载存储 (`U8` / `SIM1` / `U18`)** | **eMMC 5.1**（支持 16 / 32 / 64 / 128 GB）；背面 **MicroSD / TF 卡座（SD 3.0）**；背面预留 **SPI NAND (`W25N01GVZEIG`)** 焊盘 |
| **有线网络 (`RJ1` / `RJ2`)** | **2× 千兆以太网（10/100/1000 Mbps）**，双 RTL8211F-CG PHY + 双 HR911130A 隔离变压器 RJ45 |
| **无线通信 (`U9` / `RF1`)** | **AW869C / AIC8800D** 双频 **Wi-Fi 6（2.4 GHz + 5 GHz）+ Bluetooth 5.4**，配一代 IPEX 外接天线座 |
| **视频显示输出** | **HDMI 2.0**（`USB1`，最高 3840×2160@60fps）<br/>**DisplayPort**（`U15`，最高 2560×1600@60fps）<br/>正面内置 **1.14" 240×135@60fps IPS SPI 彩屏 (`TFT1`)**<br/>背面 50-Pin FPC (`FPC1`)：支持 **RGB888 (1080p@60) / LVDS (1080p@60) / MIPI DSI (2560×1600@60) / DBI** 与电容触摸 |
| **视频输入 (`FPC2`)** | 背面 **30-Pin 4-Lane MIPI CSI**（固定 **1.8V IO**，扩展支持 **HDMI IN**，详见 [多屏显示与 HDMI IN](../Peripherals/DisplayAndCamera)） |
| **USB 接口 (`USB2` / `USB3`)** | 前侧双层 Type-A (`USB2`)：**1× USB 3.0 Host + 1× USB 2.0 Host**<br/>顶部 Type-C (`USB3`)：**1× USB 2.0 OTG（FEL 烧录 / ADB）复用 UART0 调试串口** |
| **音频、总线与板载外设** | **3.5mm 耳机与麦克风 (`CN2`)**；**CAN 总线 (`CN3` + `TJA1051T`)**；**4× WS2812B 全彩 RGB LED**；**38 kHz 红外接收头 (`CGQ1`)**；**5V 风扇座 (`CN4`)**；**ON / RESET / FEL** 三颗物理按键 |
| **通用扩展排针 (`H1`)** | 正面 **40-Pin 2.54 mm 标准排针**（3.3V IO：UART0、DSP-UART、I2C、SPI2、I2S2、PWM 等） |
| **主供电输入 (`DC1`)** | **DC 12V / 2A**（兼容 9V / 3A），5.5 × 2.1 mm 圆口；经 `TPS54531` 5V 降压 + `AXP717B` + `AXP323` 双 PMIC 供电 |
| **机械尺寸与层数** | **100.00 × 75.00 mm**（圆角 R3.00 mm），**8 层沉金 PCB**，5× M3 整板固定孔 + 2× M2.7 散热孔 |
| **开源许可与软件系统** | 硬件 **CERN-OHL-S**；官方软件搭载全志 **Tina Linux 5.0 AIoT** |

---

## 硬件版本与容量核对

由于 Avaota-A1 采用多内存/存储容量的灵活装配方案，建议收到开发板并首次登录后运行以下命令确认实装容量：

```bash
# 查看实装 LPDDR4X 内存容量
free -h

# 查看板载 eMMC 与背面 TF 卡分区容量
cat /proc/partitions
df -h

# 查看 8 核 Cortex-A55 核心数与架构
nproc
uname -m
```

---

## CERN-OHL-S 开源硬件许可说明

> **Avaota A 系列** 定位为中高端性能开源单板计算机，提供 USB 3.0、双千兆以太网、HDMI 2.0、DisplayPort 与异构 NPU/DSP 算力。整板硬件工程遵循 **CERN-OHL-S（Strongly Reciprocal 强互惠开源硬件许可）**：您可以自由学习、制造和基于 Avaota-A1 原理图/PCB 进行二次研发；若公开发布修改后的衍生硬件设计，须以相同的 CERN-OHL-S 许可共享修改后的设计文件。

---

## 推荐配套附件清单

| 附件名称 | 推荐规格 | 典型用途 |
| --- | --- | --- |
| **12V 直流电源适配器** | 12V / 2A（5.5 × 2.1 mm，内正外负） | 日常开发与满载外设稳定供电 |
| **AvaotaUART USB-C 串口分线器** | 适配 Type-C SBU1/SBU2 调试协议 | 顶部 `USB3` 单口同时引出 UART0 串口与 USB0 (FEL/ADB) |
| **3.3V USB 转 TTL 串口工具** | 100ASK USBToolBox 或 CH340/CP2102/FT232 | 连接分线器 3-Pin 座或直连 40-Pin `Pin 6/8/10` |
| **一代 IPEX 外接双频天线** | 2.4 GHz + 5 GHz 双频天线（带 IPEX 一代扣头） | 扣接左上角 `RF1` 提升 Wi-Fi 6 与蓝牙 5.4 射频性能 |
| **MicroSD / TF 卡** | 16 GB–64 GB Class 10 / U1 / A1 | 扩展数据存储与大文件读写 |
| **散热片 / 5V 散热风扇** | 适配 36.88 mm 对角孔距（Ø2.70），风扇插头 MX1.25 2P | 长时间 NPU 推理或 4K 编解码场景下主动散热 |

---

## 购买与技术交流群

如需购买 **T527-AvaotaA1** 开发板及配套附件，或加入**技术交流群**获取售后与技术支持，请前往 [百问网官方淘宝店](https://detail.tmall.com/item.htm?id=796901435546&skuId=5786376139322) 联系淘宝客服。
