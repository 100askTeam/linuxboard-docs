---
sidebar_position: 5
sidebar_label: 版本与勘误
---

import { Cn2AudioPinoutErrata } from '@site/src/components/T527Benchmarks';

# 版本履历与已知勘误

本页记录 **T527-AvaotaA1** 的硬件版本演进、已知硬件勘误与公开 SDK 功能边界说明。

---

## 1. 硬件版本演进

| 硬件版本 | 主要特征与说明 |
| --- | --- |
| **v1.7 (100ASK 量产版)** | 当前主推量产版本（对应嘉立创EDA工程 `Avaota Pi A_100ASK_1.7`）：8 层沉金 PCB、100.00 × 75.00 mm；整合全志 T527、LPDDR4X、eMMC 5.1、双 PMIC (`AXP717B` + `AXP323`)、双千兆 (`RTL8211F`)、HDMI 2.0 + DP、1.14" IPS 屏、Wi-Fi 6 / BT 5.4、CAN (`TJA1051T`)、4× WS2812B 与背面 50P / 30P CSI / TF / SPI NAND 焊盘。 |
| **v1.6 / v1.3 早期社区版** | 早期 AvaotaSBC 原型与社区验证版本，部分器件位号或供电细节与 v1.7 存在差异，当前文档全部参数与 3D 模型均以 **v1.7 量产版** 为准。 |

---

## 2. 硬件与历史资料已知勘误（必读）

### 勘误 1：前侧 HDMI 2.0 与 DisplayPort 物理位置核对

- **历史误标现象**：早期部分宣传海报中曾将前侧中部的 `HDMI 2.0` 与 `DisplayPort` 文字标注互换。
- **v1.7 实际接口顺序**：面对开发板前侧边缘，自左向右的接口顺序为：
  1. `DC1`（12VDC 电源）
  2. `USB2`（双层 USB 3.0 + 2.0 Host）
  3. **`USB1`（左 · 标准 HDMI 2.0，板面丝印 `HDMI`）**
  4. **`U15`（右 · 立式 DisplayPort，板面丝印 `DP`）**
  5. `RJ1`（`ETH0`）→ `RJ2`（`ETH1`）

### 勘误 2：板载 CAN 座 (`CN3`) 与 5V 风扇座 (`CN4`) 外观同型号

- **风险说明**：板右侧边缘的 **`CN3`（CAN 总线）** 与板中左侧的 **`CN4`（5V 风扇）** 均采用相同型号的 `MX1.25 2-Pin` 白色立贴座（`0533980271`，垂直插拔）。
- **规避方法**：插线前务必核对 PCB 丝印 —— 靠近右侧边缘、紧邻 `ETH1` 上方标 **`CAN`** 的为 CAN 差分接口（Pin 1 `CANH` / Pin 2 `CANL`）；位于板中左侧、紧邻 `FEL` 按键左侧标 **`FAN`** 的为 5V 风扇口（Pin 1 `GND` / Pin 2 `5V`）。切勿将 5V 风扇误插至 CAN 座或将 CAN 收发器误接 5V 风扇口！

### 勘误 3：40-Pin 排针 Pin 31–38 与板载 1.14" IPS 屏共用

- **硬件事实**：`H1` 的 Pin 31 (`PL9`)、Pin 32 (`PL8`)、Pin 33 (`PL10`)、Pin 35 (`PL12`)、Pin 36 (`PL11`)、Pin 38 (`PL13`) 与正面右侧的 `TFT1` 1.14" IPS SPI 屏幕物理直连。
- **使用建议**：详见 [硬件架构与电源域](./HardwareArchitecture) 与 [120-Pin 扩展引脚总表](./ExpansionPinout)。

### 勘误 4：背面 30-Pin MIPI CSI (`FPC2`) 为 1.8V IO 域

- **硬件事实**：`FPC2` 虽然在 Pin 2–4 引出了 `DCDC4` 3.3V 电源供摄像头模组 LDO 使用，但全部数字信号（MIPI 差分线、`TWI3` I2C、`MCLK`、`RSTN`、`PWDN`）均属于 **`PK` 域（`BLDO3` 1.8V）**。
- **规避方法**：自制传感器转接板时，I2C 上拉与控制电平必须使用 1.8V，严禁直接上拉至 3.3V。

### 勘误 5：`CN2` 3.5mm 音频座（`PJ-327A0-SMT` / `C381135`）v1.7 引脚接线勘误 {#errata-cn2-audio}

- **勘误说明**：v1.7 硬件中 `CN2` 采用星坤 **`PJ-327A0-SMT`（`C381135`）**，原理图与 PCB 存在两处引脚对调：
  1. **Pin 3（耳机公共地线环）与 Pin 6（与 Pin 2 贴合的常闭检测开关）接反**：`HPOUTFB`（经 `R122` 0Ω 接 `GND`）接在了插上耳机就会断开的 **Pin 6** 上，而真正接触插头地线的 **Pin 3** 接到了高阻检测脚 `HP-DET`。
  2. **Pin 2（Tip 尖端）与 Pin 5（Ring 1 中环）左右声道互反**：`HPOUTR` 接在 Tip（Pin 2），`HPOUTL` 接在 Ring 1（Pin 5）。
- **直接表现**：未飞线修改的 v1.7 样板插入任意 3 段 / 4 段耳机时，由于插头地线悬空，左右耳串联产生 `L - R` 相减，导致**立体声播放时伴奏清晰但居中人声发虚（消人声）**，同时**耳机麦克风（`HS-MIC`）因缺少接地回路无法录到有效人声**（而单声道输出或 HDMI 音频 `PlaybackHDMI` 完全正常）。

<Cn2AudioPinoutErrata />

- **硬件修复方式**：
  - **下版改板**：在原理图 `PERF3` 页将 `CN2` 的 **`Pin 3 ↔ Pin 6`** 与 **`Pin 2 ↔ Pin 5`** 分别对调（如需支持 `HP-DET` 自动插拔检测，可增加 `47 kΩ` 串阻与 `1 MΩ` 上拉至 `AVCC`）。
  - **现有 v1.7 样板手工飞线**：断开 `CN2.Pin 6` 到 `R122` 的连接（避免空载时将声道短接到地），割断 `CN2.Pin 3` 到 `HP-DET` 的走线并将 `CN2.Pin 3` 短线飞接至 `R122` 的 `HPOUTFB / GND` 焊盘，立体声原唱与 4 段 CTIA 耳机麦即可全部恢复正常。

---

## 3. 公开 SDK 功能边界说明

- **HiFi4 DSP（`remoteproc0` / `dsp0_rproc`）**：T527 片内集成 600 MHz Cadence Tensilica HiFi4 DSP（固件位于 `/lib/firmware/amp_dsp0.bin`），但自行编译 DSP 固件依赖 **Cadence Xtensa Xplorer 商业工具链** 与全志 DSP SDK 授权包，公开 Tina 5.0 SDK 中不提供该编译器；如需基于 HiFi4 二次开发，请先通过全志开发者平台（`docs.aw-ol.com`）申请授权。
- **H.265 (HEVC) 硬件编解码边界**：T527 硬件支持 H.265/H.264/VP9 解码，硬件编码支持 **H.264** 与 **JPEG**（无 H.265 硬件编码器）。
