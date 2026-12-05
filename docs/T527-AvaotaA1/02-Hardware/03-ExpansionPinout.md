---
sidebar_position: 3
sidebar_label: 120-Pin 扩展引脚
---

import { Header40PinDiagram } from '@site/src/components/T527HardwareDiagrams';
import T527PinoutTable from '@site/src/components/T527PinoutTable';

# 120-Pin 扩展引脚复用总表

T527-AvaotaA1 对外共引出 **3 组、合计 120 路** 高密度扩展引脚，全部数据直接提取自 **Avaota Pi A_100ASK_1.7** 原理图网表与全志 T527 BGA664 芯片管脚定义：

- **正面 `H1`（40-Pin 2.54 mm 排针）**：**3.3V IO**（PE / PB / PL / PM 域），涵盖 UART0、DSP-UART、I2C、SPI2、I2S2、PWM；其中 Pin 31–38（`PL8–PL13`）与板载 1.14" IPS 屏共用。
- **背面 `FPC1`（50-Pin 0.5 mm 翻盖座）**：**3.3V IO**（PD / PB 域），涵盖 RGB888 / 双路 LVDS / 双路 MIPI DSI / DBI 显示、电容触摸（`CTP-INT/RST/SCK/SDA`）、JTAG、CAN0、UART2/3/4/7、SPI1/2 与 19 路 PWM。
- **背面 `FPC2`（30-Pin 0.5 mm 翻盖座）**：**固定 1.8V IO（`BLDO3` · PK 域）**，支持 4-Lane MIPI CSI 摄像头（丝印 `OV13850`），Pin 2–4 提供 3.3V 模组电源。

:::warning 电平域安全红线
1. 正面 `H1`（40-Pin）与背面 `FPC1`（50-Pin）所有信号线均为 **3.3V IO**，**严禁直接接入 5V 逻辑电平**。
2. 背面 `FPC2`（30-Pin MIPI CSI）所有信号线（含 `MCSI0-SCK/SDA`、`MCLK`、`RSTN`、`PWDN`）均为 **1.8V IO（`BLDO3`）**，自制摄像头转接板时**严禁将 I2C 或控制脚上拉至 3.3V**！
:::

---

## 1. 正面 40-Pin GPIO (`H1`) 交互引脚图

点击下方任意引脚，即可在下方的 120-Pin 总表中精准高亮过滤出该引脚的 BGA 球号、电压域与全部复用功能：

<Header40PinDiagram />

---

## 2. 全板 120-Pin 扩展引脚检索与 CSV 导出

支持按 **连接器（`H1` / `FPC1` / `FPC2`）**、**电平域（`3.3V` / `1.8V` / 电源 / GND）**、**复用外设（UART / I2C / SPI / PWM / I2S / CAN / 显示 / 摄像头 / JTAG）** 组合筛选，并可一键导出 UTF-8 CSV 表格供原理图与设备树核对：

<T527PinoutTable />
