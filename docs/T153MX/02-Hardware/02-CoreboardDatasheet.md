---
sidebar_position: 2
sidebar_label: mCore-T153MX 核心板手册
description: mCore-T153MX 核心板 3D 结构、硬件框图、供电与 IO 电压域、底板设计规范与 2D 机械封装图纸。
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import {
  CoreboardBlockDiagram,
  CoreboardMechanicalDiagram,
  CoreboardOverviewCard,
  CoreboardPowerDiagram,
} from '@site/src/components/T153HardwareDiagrams';
import T153Coreboard3DViewer from '@site/src/components/T153Coreboard3DViewer';

# mCore-T153MX 核心板手册

本手册涵盖核心板硬件架构、IO 电压域、启动机制、底板设计规范与机械封装。完整 140 脚定义见 [140-Pin 引脚定义与复用总表](./03-CoreboardPinout.md)。

## 1. 架构概览与 3D 预览

<CoreboardOverviewCard />

<T153Coreboard3DViewer />

<CoreboardBlockDiagram />

## 2. 供电体系与 IO 电压域

核心板仅需单路 **5.0V** 输入，内部集成全部内核/DDR/LDO 电源；各 GPIO Bank 默认电平由内部 0Ω 电阻决定。

<CoreboardPowerDiagram />

<Tabs>
  <TabItem value="io" label="GPIO Bank IO 电平与 0Ω 配置" default>

| Bank / 电源域 | 默认电平 | 0Ω 选贴配置（默认 / 预留 NC） | 典型外设与要点 |
| --- | --- | --- | --- |
| **PB (`VCC_IO`)** | 固定 3.3V | 直连不可改 | UART0/2/7/8、I2C2/4、I2S0、CAN1 |
| **PG (`VCC_PG`)** | 默认 3.3V | `R49` 贴 / `R47` NC（→1.8V） | GMAC1（3.3V RGMII PHY） |
| **PJ (`VCC_PJ`)** | 默认 3.3V | `R48` 贴 / `R46` NC（→1.8V） | CAN0/1、RS485-1/2、触摸 INT/RST |
| **PA4–PA22 (`VCC_PA`)** | 默认 1.8V | `R41` 贴 / `R45` NC（→3.3V） | GMAC0（1.8V RGMII）、GPADC1、CSI GPIO |
| **PA0–PA3 (`AVCC`)** | 固定 1.8V | 直连不可改 | 电阻触摸与 GPADC2，严禁接 3.3V |
| **PD (`VCC_PD`)** | 默认 1.8V | `R40` 贴 / `R44` NC（→3.3V） | MIPI DSI 须保持 1.8V；SPI 屏 3.3V 需转电平 |
| **PE (`VCC_PE`)** | 默认 1.8V | `R39` 贴 / `R43` NC（→3.3V） | SDIO Wi-Fi、CSI I2C；3.3V 外设需转电平 |
| **PF (`VCC18_PF`)** | 固定 1.8V | 直连不可改 | TF 卡信号 1.8V（卡座供电 3.3V） |
| **PK (`VCC_PK`)** | 默认 1.8V | `R30` 贴 / `R42` NC（→3.3V） | MIPI CSI 须保持 1.8V |
| **USB0 / USB1** | 固定 3.3V | 直连 | USB 2.0 高速差分信号 |
| **LINEOUTP / N** | 1.8V 模拟 | 直连 | 差分音频输出，经隔直电容接功放 |
| **RESET / NMI / FEL** | 1.8V RTC | 内部上拉至 `VCC_RTC` | 仅做下拉按键至 GND，严禁外部 3.3V 上拉 |

  </TabItem>
  <TabItem value="pwr" label="对外电源引脚">

| Pin # | 网络名 | 方向 | 电压 | 设计要求 |
| --- | --- | --- | --- | --- |
| 111, 112 | `VCC_5V` | 输入 | 5.0V ±5% | 唯一主供电入口，两脚并联并就近配 ≥ 22 µF + 100 nF 滤波 |
| 109, 110, 134 | `GND` | 参考地 | 0V | 全部就近接入底板完整地平面 |
| 136 | `VCC_3V3` | 辅助输出 | 3.3V | 仅作低电流参考，**严禁驱动外设**（建议悬空） |
| 135 | `VCC18_LDOA` | 辅助输出 | 1.8V | 内部 LDOA 输出，**严禁带载**（建议悬空） |

  </TabItem>
</Tabs>

:::danger 底板电平与电源注意事项
1. **`PA / PD / PE / PF / PK` 默认 1.8V**：对接 3.3V 外设必须加电平转换（如 `TXB0108` / `BSS138`），否则会导致异常或损毁 IO。
2. **`AP_RESET` / `FEL` / `AP_NMI` 为 1.8V RTC 域**：核心板已内部上拉，底板仅接按键下拉至 `GND`，切勿外接 3.3V 上拉。
3. **辅助电源不可带载**：Pin 136 (`VCC_3V3`) 与 Pin 135 (`VCC18_LDOA`) 不可给底板 PHY、4G、屏或 Wi-Fi 供电。
:::

## 3. 启动顺序与 FEL 刷机

- **启动配置**：`BOOT_SEL0/1`（`PC2/3`）核心板内部默认上拉，底板无需布线。
- **默认搜索顺序**：`SDC0 (TF卡)` → `SPI2 NOR` → `SPI2 NAND` → `eMMC2` → `SPI0 NAND` → `USB FEL`。
- **强制刷机**：拉低 Pin 128 (`FEL`) 后上电或按 Pin 100 (`AP_RESET`)，`USB0`（Pin 85/86）枚举为 `VID_1F3A_PID_EFE8`，使用 OpenixCLI / PhoenixSuit 烧录。

## 4. 底板设计规范

<Tabs>
  <TabItem value="min" label="最小系统必备接口（4 组）" default>

| 必备项 | 核心板引脚 | 设计要点 |
| --- | --- | --- |
| **5V 主供电与地** | Pin 111/112 (`VCC_5V`) + Pin 109/110/134 (`GND`) | 供电余量 ≥ 2A（挂 4G 或大屏建议 ≥ 5V/5A） |
| **UART0 调试口** | Pin 7 (`PB9` TX) + Pin 8 (`PB10` RX) | 固定 3.3V TTL，115200 8N1 |
| **USB0 烧录/ADB** | Pin 85 (`USB0_DP`) + Pin 86 (`USB0_DM`) | 90Ω 差分走线 + 低容 ESD |
| **FEL / RESET** | Pin 128 (`FEL`) + Pin 100 (`AP_RESET`) | 低有效按键或测试点下拉至 `GND` |

  </TabItem>
  <TabItem value="layout" label="高速信号 PCB 布线规范">

| 接口 | 阻抗 | 走线与防护要点 |
| --- | --- | --- |
| **双千兆 RGMII** | 50Ω 单端 | TX / RX 各自组内等长；GMAC0 (`PA`) 匹配 1.8V PHY，GMAC1 (`PG`) 匹配 3.3V PHY |
| **MIPI DSI / CSI** | 100Ω 差分 | 对内等长 ±5 mil，参考完整地平面不跨分割；保持 1.8V 域 |
| **USB0 / USB1** | 90Ω 差分 | 就近放超低容 ESD（< 1 pF）；Host VBUS 配自恢复保险丝与储能电容 |
| **CAN FD / RS485** | 120Ω 差分 | 总线侧预留 TVS 与 120Ω 终端电阻；若同时用蓝牙与双 RS485，避开 `UART7` 复用冲突 |
| **SDC0 (TF 卡)** | 50Ω 单端 | `SDC0_CLK` 串 22Ω 阻尼电阻并加 ESD；信号 1.8V，卡座供电 3.3V |

  </TabItem>
</Tabs>

## 5. 机械尺寸与推荐封装

<CoreboardMechanicalDiagram />

| 参数项 | 规格说明 |
| --- | --- |
| **标称外形与倒角** | 32.00 × 32.00 mm（±0.15 mm），4× C1.00 mm (45°)，Pin 1 角带防呆三角 |
| **模块参考厚度** | 1.60 mm PCB + 最高器件 1.22 mm，总高约 2.82 ± 0.20 mm（背面全平无器件） |
| **邮票孔规格** | 140-Pin（每边 35-Pin），间距 0.85 mm，跨距 28.90 mm，板边至首脚 1.55 mm，半孔 Ø0.46 mm |
| **底板推荐焊盘** | 1.20 × 0.60 mm 椭圆焊盘（间隙 0.25 mm），外缘 33.20 mm，内净空 30.80 mm |
| **编号方向与封装库** | 俯视正面自 Pin 1 **逆时针** 1→140；AD 封装库 `mCore-T153MX-AD_PCB.PcbLib`（见 [资料下载中心](../05-Resources/01-Downloads.md)） |
| **SMT 贴片建议** | 钢网厚建议 0.12 mm；底板核心板正下方顶层铺阻焊禁放凸起器件与裸露测试点 |
