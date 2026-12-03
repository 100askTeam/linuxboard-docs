---
sidebar_position: 4
sidebar_label: OmniGate 底板接口与结构
description: OmniGate-T153 底板供电架构、各连接器引脚定义、3D/2D 机械尺寸、安装孔坐标与关键器件清单。
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import {
  BaseboardMechanicalDiagram,
  BaseboardPowerDiagram,
  J4TerminalDiagram,
} from '@site/src/components/T153HardwareDiagrams';
import T153Board3DViewer from '@site/src/components/T153Board3DViewer';

# OmniGate-T153 底板接口与结构

本手册汇总 **OmniGate-T153** 底板供电架构、连接器脚位定义、3D/2D 机械图纸与外壳开孔参考。整板外观定位见 [单板介绍](../01-BoardIntroduction.md)。

## 1. 供电架构

<BaseboardPowerDiagram />

- **主供电 `DC1`（DC-044A）**：中心正极 12V（Pin 1），外圈负极 `GND`（Pin 2/3）。外接双 4G、显示屏或总线满载时请使用独立 12V 直流电源，勿仅靠 USB Type-C 供电。

## 2. 工业总线端子（`J4` · 10-Pin 3.81 mm）

连接器 `KF2EDGR-3.81-10P`，板载双 `TJA1044GTK/3Z` CAN FD 收发器（内置 120Ω 终端电阻）与双 `SIT3088ETK` 自动流控 RS485 收发器。

<J4TerminalDiagram />

| Pin | 信号 | 芯片引脚 / 节点 | 说明 |
| --- | --- | --- | --- |
| 1 | `VCC_5V` | 底板 5V | 辅助电源输出，勿超载或反接 |
| 2 / 3 | `CAN0_H` / `CAN0_L` | `PJ12/13` → `can0` | CAN0 FD（内置 120Ω） |
| 4 / 5 | `CAN1_H` / `CAN1_L` | `PJ14/15` → `can1` | CAN1 FD（内置 120Ω） |
| 6 / 7 | `RS485_B1` / `RS485_A1` | `PJ0/1` → `/dev/ttyAS5` | RS485-1（默认启用） |
| 8 / 9 | `RS485_B2` / `RS485_A2` | `PJ4/5` (UART7) | RS485-2（与板载蓝牙互斥，见 [勘误](./05-ReleaseNotesAndErrata.md)） |
| 10 | `GND` | 参考地 | 建议与对端共地 |

## 3. USB 与调试接口

<Tabs>
  <TabItem value="usb2" label="USB2 · Type-C（OTG + UART0 复用）" default>

丝印 `USB OTG+UART0`，经 `SBU1/SBU2` 引出 UART0 调试串口，配合配套 **USB-C 串口分线器** 使用（接线步骤见 [启动开发板](../01-QuickStart/01-BootAndLogin.md)）：

| Type-C 引脚 | 网络名 | 功能 |
| --- | --- | --- |
| `A4, A9, B4, B9` | `VBUS` | 5V 输入（经 `DSS34` 与主 5V 隔离） |
| `A6, B6` / `A7, B7` | `USB0_DP` / `USB0_DM` | USB0 高速数据（ADB / FEL 烧录） |
| `A8` (SBU1) / `B8` (SBU2) | `UART0_TX` / `UART0_RX` | `PB9` / `PB10`（3.3V TTL，115200 8N1） |
| `A5 / B5` (CC1/CC2) | 5.1kΩ 下拉 | 经 `R188` / `R190` 下拉至 `GND`（UFP 模式） |

  </TabItem>
  <TabItem value="usb1" label="USB1 · 双层 Type-A Host 与 Hub 分配">

主控 `USB1` 经板载 `CH334F`（`1a86:8091`）1 转 4 高速 Hub 扩展：

- **下行口 3 / 4**：前侧双层 Type-A 座 `USB1`，每口独立配自恢复保险丝（`F1`/`F2`）与 ESD 防护。
- **下行口 1 / 2**：内部直连背面双 4G Mini-PCIe 插槽 `M1`（4G_1）与 `M2`（4G_2）。

</TabItem>
</Tabs>

## 4. 显示与摄像头 FPC 接口

三路显示共用电容触摸总线（`PB2/PB3` I2C2，`PJ7/PJ6` INT/RST，3.3V），**同一时间仅接一路显示屏，插拔排线前务必断电**。
俯视 Pin 1 朝向：`J13` 靠左；`J7` / `J8` / `J9` 均靠下（朝向前侧网口）。

<Tabs>
  <TabItem value="j9" label="J9 · MIPI DSI (30P)" default>

0.5 mm 间距前插后翻盖 FPC，4-Lane MIPI DSI（1.8V 信号）+ 3.3V 电容触摸：

| Pin | 信号 | Pin | 信号 | Pin | 信号 |
| --- | --- | --- | --- | --- | --- |
| 1 | `GND` | 11 | `DSI_DN2` (`PD7`) | 21 | `VCC_5V` |
| 2 | `DSI_CKN` (`PD5`) | 12 | `DSI_DP2` (`PD6`) | 22 | `GND` |
| 3 | `DSI_CKP` (`PD4`) | 13 | `GND` | 23 | `VCC_3V3` |
| 4 | `GND` | 14 | `DSI_DN3` (`PD9`) | 24 | `VCC_3V3` |
| 5 | `DSI_DN0` (`PD1`) | 15 | `DSI_DP3` (`PD8`) | 25 | `VCC_3V3` |
| 6 | `DSI_DP0` (`PD0`) | 16 | `GND` | 26 | `RPI_SCL` (`PB2`) |
| 7 | `GND` | 17 | `LCD_RESET` (`PD23`) | 27 | `RPI_SDA` (`PB3`) |
| 8 | `DSI_DN1` (`PD3`) | 18 | `LCD_PWM` (`PD22`) | 28 | `CTP_INT` (`PJ7`) |
| 9 | `DSI_DP1` (`PD2`) | 19 | `VCC_5V` | 29 | `CTP_RST` (`PJ6`) |
| 10 | `GND` | 20 | `VCC_5V` | 30 | `GND` |

  </TabItem>
  <TabItem value="j8" label="J8 · RGB LCD (50P)">

0.5 mm 间距 FPC，RGB666 并口（1.8V IO），同时兼容电容与 4 线电阻触摸：

| Pin 范围 | 信号定义 | 说明 |
| --- | --- | --- |
| 1–2 / 3–4 | `BL_5V`（经 `D21`） / `VCC_3V3` | 背光 5V / 逻辑 3.3V |
| 5–8, 15–16, 23–24, 31, 39, 44, 50 | `GND` | 参考地 |
| 9–14 / 17–22 / 25–30 | `LCD_D2–7` / `D10–15` / `D18–23` | B / G / R 各 6-bit（`PD0–17`） |
| 32 / 33 | `LCD_PWM` (`PD22`) / `LCD_RESET` (`PD23`) | 调光 / 复位（1.8V） |
| 35–38 | `CTP_INT` / `CTP_RST` / `RPI_SCL` / `RPI_SDA` | 电容触摸（3.3V） |
| 40–43 | `DE` / `VSYNC` / `HSYNC` / `PCLK` | 同步与时钟（`PD18–21`） |
| 45–48 | `TP_X2` / `TP_X1` / `TP_Y2` / `TP_Y1` | 电阻触摸（`PA0–3`，1.8V） |
| 34, 49 | `NC` | 悬空 |

  </TabItem>
  <TabItem value="j7" label="J7 · SPI LCD (20P)">

0.5 mm 间距 `FPC-05FB-20PH20`，经板载 `U15`（`TXB0108RGYR`）由 1.8V 转换至 **3.3V** 输出；Pin 8–11 电阻触摸默认 `R71–74` 不贴（NC）：

| Pin | 信号 | Pin | 信号 |
| --- | --- | --- | --- |
| 1 / 2 | `GND` / `NC` | 11 / 12 | `TP_Y1` (NC) / `GND` |
| 3 / 4 | `RPI_SCL` (`PB2`) / `RPI_SDA` (`PB3`) | 13 / 14 | `SPI1_MISO_3V3` (`PD13`) / `SPI1_CS_3V3` (`PD10`) |
| 5 / 6 | `CTP_INT` (`PJ7`) / `CTP_RST` (`PJ6`) | 15 / 16 | `RS_3V3` (`PD15`) / `SPI1_SCK_3V3` (`PD11`) |
| 7 | `GND` | 17 / 18 | `SPI1_MOSI_3V3` (`PD12`) / `LCD_RESET_3V3` (`PD23`) |
| 8–10 | `TP_X2` / `TP_Y2` / `TP_X1` (NC) | 19 / 20 | `LCD_PWM_3V3` (`PD22`) / `VCC_3V3` |

  </TabItem>
  <TabItem value="j13" label="J13 · MIPI CSI (30P)">

:::caution 1.8V IO 提示
Pin 23–25 供电为 3.3V，但 **MIPI、I2C（`CSI_SCL/SDA` 已上拉 1.8V）及 `CSI_GPIO1/2` 全部为 1.8V IO**，接模组前务必核对电平。
:::

| Pin | 信号 | Pin | 信号 | Pin | 信号 |
| --- | --- | --- | --- | --- | --- |
| 1 | `GND` | 11 | `MCSIA_D0N` (`PK3`) | 21 / 22 | `NC` / `GND` |
| 2 / 3 | `MCSIB_D0N/P` (`PK9/8`) | 12 / 13 | `MCSIA_D0P` (`PK2`) / `GND` | 23–25 | `VCC_3V3` |
| 4 | `GND` | 14 / 15 | `MCSIA_CKN/P` (`PK1/0`) | 26 / 27 | `CSI_SCL/SDA` (`PE3/4`, 1.8V) |
| 5 / 6 | `MCSIB_CKN/P` (`PK11/10`) | 16 | `GND` | 28 / 29 | `CSI_GPIO1/2` (`PA21/22`, 1.8V) |
| 7 | `GND` | 17 / 18 | `MCSIA_D1N/P` (`PK5/4`) | 30 | `GND` |
| 8 / 9 | `MCSIB_D1N/P` (`PK7/6`) | 19 / 20 | `NC` | — | — |
| 10 | `GND` | — | — | — | — |

  </TabItem>
</Tabs>

## 5. 网络、双 4G、存储与人机接口

| 接口位号 | 类型与规格 | 硬件通路与说明 |
| --- | --- | --- |
| `J11` / `J12` | 双千兆 RJ45（`HR911130C`） | 右 `J11` (`Ethernet 0`) = GMAC0 (`PA` 1.8V + `U9`)；左 `J12` (`Ethernet 1`) = GMAC1 (`PG` 3.3V + `U10`) |
| `M1` + `J2` | 背面 4G_1 Mini-PCIe + Nano SIM 1 | 独立 `U2` 3.4V 供电，走 `HUB_USB1`；严格配对 `J2` (`SIM_CARD1`)；指示灯 `LED2` 中 `4G1` |
| `M2` + `J3` | 背面 4G_2 Mini-PCIe + Nano SIM 2 | 独立 `U3` 3.4V 供电，走 `HUB_USB2`；严格配对 `J3` (`SIM_CARD2`)；指示灯 `LED2` 下 `4G2` |
| `J10` | IPEX 一代射频座 | 连 `U8 AIC8800D80`（Wi-Fi 6 / BT 5），无线测试前务必接天线；SDIO 经 `U14` 转电平 |
| `J15` | 自弹 TF 卡槽（`TF-123-ARP9H17`） | SDC0 4-bit（`PF0–5` 1.8V 信号，3.3V 供电），Pin 9 卡检 `PF6` |
| `J5` | 2-Pin 1.25 mm 喇叭座 | `U16 AW8010AFCR` 功放输出：Pin 1 (`+`) = `SPK+`，Pin 2 (`-`) = `SPK-`（无麦克风输入） |
| `J14` | 顶部右侧 3-Pin 2.54 mm 焊盘 | 自左向右：`5V`、`DO`（`PJ8` / LEDC WS2812 / PWM）、`GND` |
| `AP_RST1` / `FEL1` | 系统按键（核心板下方） | 左 `RESET` 硬件复位；右 `FEL` 按住上电/复位进入 USB 刷机模式 |
| `K1`–`K3` | 左侧边 3 颗微动按键（间距 6.60 mm） | 电阻分压接 `PA20` (`GPADC1_6`)，Linux 节点 `/dev/input/event0` |
| `LED2` / `LED1` / `LED4` | 指示灯 | `LED2` 上→下：`PWR`/`4G1`/`4G2`；`LED1` 上→下：`PE2`/`PE1`/`PJ9`；`LED4` 为 Type-C `VBUS` 指示灯 |

## 6. 3D 结构预览与 2D 机械尺寸

<T153Board3DViewer />

<BaseboardMechanicalDiagram />

<Tabs>
  <TabItem value="pcb" label="PCB 物理规格" default>

| 参数项 | 规格说明 |
| --- | --- |
| **PCB 外轮廓** | 97.00 × 77.00 mm，四角倒圆角 R1.50 mm |
| **3D 整板总包络** | 99.24 × 80.00 × 21.14 mm（顶面最高 +15.30 mm · 背面最深 -4.24 mm） |
| **层数与板厚** | 6 层 FR-4（Top / GND1 / PWR1 / PWR2 / GND2 / Bottom），标称厚 1.6 mm |
| **主安装孔（4×）** | Ø3.80 mm 金属化孔（焊盘 Ø6.00 mm，配 M3），孔距 90.00 × 49.00 mm |
| **4G 锁紧孔（4×）** | Ø2.70 mm 接地通孔（焊盘 Ø4.50 mm，配 M2.5/M2），每槽孔距 24.20 mm |

  </TabItem>
  <TabItem value="holes" label="安装孔精确坐标">

坐标原点为 **PCB 正面俯视左上角 `(0, 0)`**（单位：mm），同步附左下角原点坐标：

| 孔位 | 用途 | 钻孔 / 焊盘 | 网络 | 左上角原点 | 左下角原点 |
| --- | --- | --- | --- | --- | --- |
| `H1` | 左上主安装孔 | Ø3.80 / Ø6.00 | 隔离 | `(3.50, 3.50)` | `(3.50, 73.50)` |
| `H2` | 右上主安装孔 | Ø3.80 / Ø6.00 | 隔离 | `(93.50, 3.50)` | `(93.50, 73.50)` |
| `H3` | 左中下主安装孔 | Ø3.80 / Ø6.00 | 隔离 | `(3.50, 52.50)` | `(3.50, 24.50)` |
| `H4` | 右中下主安装孔 | Ø3.80 / Ø6.00 | 隔离 | `(93.50, 52.50)` | `(93.50, 24.50)` |
| `M1-L / R` | 背面 4G_1 固定孔 | Ø2.70 / Ø4.50 | `GND` | `(10.37, 3.10)` / `(34.57, 3.10)` | `(10.37, 73.90)` / `(34.57, 73.90)` |
| `M2-L / R` | 背面 4G_2 固定孔 | Ø2.70 / Ø4.50 | `GND` | `(42.76, 3.10)` / `(66.96, 3.10)` | `(42.76, 73.90)` / `(66.96, 73.90)` |

  </TabItem>
  <TabItem value="cutout" label="外壳开孔与伸出量">

以下沿边坐标以正面左上角 `(0, 0)` 为基准（单位：mm）；背面需为双 4G 模组（Y = 0.07–56.15 mm）预留净空：

| 板边 | 接口位号 | 沿边中心 | 开孔跨度 | 伸出板边 |
| --- | --- | --- | --- | --- |
| 前侧 (`Y=77`) | `DC1` (12V 电源) | X = 11.93 | 6.13 – 17.74（宽 11.61） | +1.50 |
| 前侧 (`Y=77`) | `USB2` (立式 Type-C) | X = 23.44 | 21.38 – 25.50（宽 4.11） | +2.59 |
| 前侧 (`Y=77`) | `USB1` (双层 Type-A) | X = 36.52 | 28.40 – 44.64（宽 16.25） | +2.46 |
| 前侧 (`Y=77`) | `LED2` / `LED1` | X = 48.97 / 53.66 | 46.64 – 55.99（总宽 9.35） | +2.63 |
| 前侧 (`Y=77`) | `J12` (Ethernet 1) | X = 66.87 | 57.98 – 75.76（宽 17.78） | +3.08 |
| 前侧 (`Y=77`) | `J11` (Ethernet 0) | X = 86.43 | 77.53 – 95.31（宽 17.78） | +3.08 |
| 左侧 (`X=0`) | `J4` (10P 3.81 端子) | Y = 27.88 | 8.14 – 47.63（长 39.49） | +2.37 |
| 左侧 (`X=0`) | `K1` / `K2` / `K3` | Y = 59.76 / 66.36 / 72.97 | 间距 6.60 | +1.79 |
| 顶侧 (`Y=0`) | `J15` (TF 卡槽) | X = 24.58 | 18.83 – 30.33（宽 11.50） | 缩进 0.81 |
| 右侧 (`X=97`) | `J7` (SPI) / `J9` (DSI) | Y = 17.47 / 37.36 | 排线区 10.2 – 47.5 | 齐平板边 |

  </TabItem>
  <TabItem value="bom" label="关键器件参考清单">

| 类别 | 位号 | 型号 | 贴装面 | 立创编号 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 主降压 | `U12` | `TMI32080` | 正面 | `C29779869` | 12V→5V / 8A DC-DC |
| 3.3V / 1.8V | `U11` / `U13` | `TLV62085RLTR` / `CJ6211B18F` | 背面 | `C477932` / `C2992028` | 3.3V (3A) 与 1.8V LDO |
| 双 4G 供电 | `U2`, `U3` | `MP1495S` | 正面 | — | 双路独立 3.4V 降压 |
| 千兆 PHY | `U9`, `U10` | `RTL8211F-CG` | 正面 | `C187932` | 双路 RGMII PHY |
| USB Hub | `U1` | `CH334F` | 正面 | — | 1 转 4 高速 Hub |
| CAN / 485 | `U4/5`, `U6/7` | `TJA1044GTK/3Z` / `SIT3088ETK` | 背面 | `C2157795` / `C601076` | 双 CAN FD + 双 RS485 |
| 电平转换 | `U14`, `U15` | `TXB0108RGYR` | 背 / 正 | `C194701` | Wi-Fi SDIO / SPI LCD 转换 |
| 音频功放 | `U16` | `AW8010AFCR` | 背面 | `C164085` | D 类差分功放 |
| 前侧座子 | `DC1`, `USB2`, `USB1`, `J11/12` | `DC-044A` / `U23401-01` / `HC-USB3.0` / `HR911130C` | 正面 | `C720575` / `C20624786` / `C7501881` / `C50933` | 供电、Type-C、USB-A、RJ45 |
| 其余座子 | `J4`, `J15`, `J5`, `J10`, `J7/8/9/13` | `KF2EDGR-10P` / `TF-123` / `MX1.25-2P` / `U.FL` / FPC | 正面 | `C441179` / `C2982548` / `C7430473` / `C88374` | 端子、TF、喇叭、天线、FPC |

  </TabItem>
</Tabs>
