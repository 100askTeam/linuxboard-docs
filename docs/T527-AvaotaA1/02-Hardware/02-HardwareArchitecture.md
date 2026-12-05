---
sidebar_position: 2
sidebar_label: 系统架构与供电
---

import {
  SbcBlockDiagram,
  SbcPowerDiagram,
} from '@site/src/components/T527HardwareDiagrams';

# 硬件架构与电源域

本文基于 **Avaota Pi A_100ASK_1.7** 嘉立创EDA（EasyEDA Pro）量产原理图，详细拆解 **T527-AvaotaA1** 的异构计算子系统、双 PMIC 电源树与各 GPIO Bank 电压域分配，帮助硬件工程师与驱动开发者精准避坑。

---

## 1. 整板硬件系统框图

<SbcBlockDiagram />

---

## 2. Allwinner T527 SoC 内部功能域（CPUX / CPUS / MCU）

全志 T527 在芯片内部划分为 **CPUX 应用域** 与 **CPUS / MCU 低功耗异构域**：

- **CPUX 应用域**：包含两组 4 核 Arm Cortex-A55（共 8 核，L3 Cache 1 MB）、Mali-G57 MC01 GPU、4K 视频编解码引擎（VE）、Display Engine（DE/DI/G2D）、双千兆 GMAC、USB 3.1 / PCIe 2.1、HDMI 2.0、eDP 1.3、MIPI DSI/CSI、CAN 与 LEDC。
- **CPUS / MCU 域**：集成 **200 MHz XuanTie E906 RISC-V 实时核**、**600 MHz HiFi4 DSP**、**2 TOPS NPU** 以及独立音频子系统（Audio Codec / I2S / DMIC / OWA），并配有 `PL` / `PM` 两组独立的低功耗 GPIO（`S-TWI` / `S-UART` / `S-SPI0` / `S-PWM`），主控休眠时仍可由协处理器维持采集与响应。

![Allwinner T527 SoC CPUX 与 CPUS/MCU 功能域架构图](./images/t527-soc-domain.png)

---

## 3. 双 PMIC 电源树与 IO 电压域分配

Avaota-A1 采用 **前级 12V→5V 降压 + 双 PMIC（`U4 AXP717B` + `U5 AXP323`）** 的高裕量供电架构：

1. **前级输入防护与合路**：
   - 前侧 `DC1`（12V@2A，兼容 9V@3A）经过 TVS 瞬态抑制二极管 `D2 (SMCJ15CA)` 与防反接 MOS 管 `Q1 (YJL2305A)`，进入 `U3 (TPS54531DDAR)` 同步降压至 5V。
   - `TPS54531` 输出与顶部 `USB3` Type-C 的 `VBUS-USB` 通过双肖特基二极管 `D3 / D4 (SS54)` 防倒灌合路，形成全板 **`VBUS` 5V** 主干。
2. **主 PMIC `U4 (AXP717B)`**：负责 `VDD-CPUL`（小核集群）、`VDD-SYS/GPU/VE/DE`、`VCC-DRAM`（LPDDR4X 1.1V）、全板主 3.3V (`DCDC4`) 与 10 余路精密 LDO 电源域。
3. **副 PMIC `U5 (AXP323)`**：由 `AXP717B BLDO2` 上电使能，专供高瞬态电流负载 —— **大核集群 `VDD-CPUB`**（`DCDC1/2` 并联）与 **NPU / DSP / RISC-V `VDD-DNR`**（`DCDC3`），确保 8 核与 2 TOPS NPU 同时满载时的电源纹波与稳定性。

<SbcPowerDiagram />

---

## 4. T527 GPIO Bank 电平域速查表

在二次开发或连接外部传感器、显示模组、摄像头转接板前，请务必核对目标引脚所属 GPIO Bank 的供电电平：

| GPIO Bank | 电源轨 | 标称电压 | 板载主要用途 | 电平匹配注意 |
| --- | --- | --- | --- | --- |
| **`PB`** | `CLDO3` | **3.3V** | `PB9/10` UART0 调试串口；`PB0–3/7–8/11–14` 背面 `FPC1` 触摸/JTAG/显示 | 3.3V TTL，严禁接 5V 信号 |
| **`PC`** | `CLDO1` | **1.8V** | 板载 `U8` eMMC 5.1 高速数据线（`SDC2`） | 仅板内连接，HS200/HS400 1.8V |
| **`PD`** | `DCDC4` | **3.3V** | 背面 `FPC1` 50-Pin 显示/复用接口（RGB888 / LVDS / MIPI DSI / PWM） | 3.3V IO（`VCC-LVDS0/1` 模拟域为 1.8V `BLDO1`） |
| **`PE`** | `DCDC4` | **3.3V** | 正面 `H1` 40-Pin GPIO 排针主体（`PE0–PE15`：I2C/UART/SPI2/I2S2/PWM） | **标准 3.3V 电平** |
| **`PF`** | `CLDO3` | **3.3V** | 背面 `SIM1` MicroSD / TF 卡座（`PF0–PF6` SDC0 / JTAG） | 3.3V SD 3.0 兼容 |
| **`PG`** | `BLDO1` | **1.8V** | 板载 `U9` AW869C Wi-Fi 6 (`SDC1`) 与蓝牙 5.4 (`UART1` + 唤醒/复位) | 仅板内连接，固定 1.8V IO |
| **`PH`** | `CLDO3` | **3.3V** | `PH19` 驱动 4 颗 WS2812B 全彩 RGB LED（硬件 `LEDC`） | 板内单线驱动 |
| **`PI`** | `DCDC4` | **3.3V** | `PI15/PI16` 板载 CAN (`U11 TJA1051T`)；`PI8` 红外接收 (`CGQ1`) | 3.3V 逻辑，收发器转差分 CANH/L |
| **`PJ`** | `DCDC4` | **3.3V** | `PJ20–PJ26` 背面 `U18` SPI NAND 预留焊盘（`SPI0`） | 3.3V SPI0 |
| **`PK`** | **`BLDO3`** | **1.8V** | 背面 `FPC2` 30-Pin 4-Lane MIPI CSI 摄像头（差分线 + TWI3 + MCLK + RSTN/PWDN） | **⚠ 固定 1.8V IO！严禁对 `FPC2` 信号线上拉 3.3V** |
| **`PL`** | `ALDO3` | **3.3V** | `PL0/1` 双 PMIC 控制总线；`PL8–PL13` **板载 1.14" 屏与 40-Pin Pin 31–38 共用** | CPUS 域 3.3V；复用时注意与 `TFT1` 冲突 |
| **`PM`** | `ALDO3` | **3.3V** | `PM0/1` DSP/CPUS 调试串口（40P Pin 37/40）；`PM2/3` `S-TWI1`（40P Pin 28/29） | CPUS 域 3.3V |

---

## 5. 硬件复用冲突与并联关系汇总

在规划整板外设并发使用时，需重点关注以下两组原理图级直连关系：

1. **互斥冲突：`H1` 40-Pin 排针（Pin 31/32/33/35/36/38） ↔ 板载 1.14" IPS 彩屏 (`TFT1`)**
   - 这 6 根引脚分别对应 `PL9 (RST)`、`PL8 (BLK)`、`PL10 (CS)`、`PL12 (MOSI)`、`PL11 (CLK)`、`PL13 (DC)`。
   - **开发建议**：启用板载 1.14" IPS 屏时，请保持 40-Pin 的 Pin 31、32、33、35、36、38 悬空；若项目不需要板载小屏而希望复用 `S-SPI0` 或 6 路 GPIO，请先在设备树中将板载 SPI TFT 节点置为 `disabled`。
2. **并联共用：`USB3` Type-C（SBU1/SBU2） ↔ `H1` 40-Pin 排针（Pin 8 / Pin 10）**
   - 两者并联至同一路 **`UART0`（`PB9` CPUX-TX / `PB10` CPUX-RX）**。
   - **开发建议**：日常接入任选其一即可（有分线器插 `USB3`，无分线器用杜邦线接 40-Pin Pin 6/8/10），切勿同时在两处各接一台 USB-TTL 串口工具。
