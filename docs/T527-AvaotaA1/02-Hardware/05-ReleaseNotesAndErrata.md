---
sidebar_position: 5
sidebar_label: 版本与勘误
---

import { Cn2AudioPinoutErrata } from '@site/src/components/T527Benchmarks';

# 版本履历与已知勘误

本页记录 **T527-AvaotaA1** 的硬件版本演进、实测确认的硬件勘误与 Tina 5.0 SDK 移植要点，便于开发者在查阅原理图、调试外设或自行定制内核时快速规避常见误区。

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
- **实际硬件真相（v1.7 实测与 PCB 核对）**：面对开发板前侧边缘，自左向右的真实接口顺序为：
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

### 勘误 5：历史文档曾误混入 H616 资料与重复 A527 目录

- **文档纠偏说明**：已彻底清理历史上误合并的 `A527-AvaotaA1` 重复目录与 `H616` 模板内容，全面对齐至 **Allwinner T527-AvaotaA1 v1.7** 真实原理图、64 位 `aarch64` 工具链及 `T527_Tina5.0_AIOT_V1.0` SDK 流程。

### 勘误 6：`CN2` 3.5mm 音频座（`PJ-327A0-SMT` / `C381135`）v1.7 引脚接线勘误 {#errata-cn2-audio}

- **实测与嘉立创EDA工程核对结论**：在 `Avaota Pi A_100ASK_1.7`（`PCB1_2`）与 `Avaota Pi A_1.7`（`PCB1_3`）中，`CN2` 选型为星坤 **`PJ-327A0-SMT`（立创编号 `C381135`）**，其原理图与 PCB 存在两处引脚对调：
  1. **Pin 3（耳机公共地线环）与 Pin 6（与 Pin 2 贴合的常闭检测开关）接反**：`HPOUTFB`（经 `R122` 0Ω 接 `GND`）接在了插上耳机就会断开的 **Pin 6** 上，而真正接触插头地线的 **Pin 3** 接到了高阻检测脚 `HP-DET`。
  2. **Pin 2（Tip 尖端）与 Pin 5（Ring 1 中环）左右声道互反**：`HPOUTR` 接在 Tip（Pin 2），`HPOUTL` 接在 Ring 1（Pin 5）。
- **直接表现**：未飞线修改的 v1.7 样板插入任意 3 段 / 4 段耳机时，由于插头地线悬空，左右耳串联产生 `L - R` 相减，导致**立体声播放时伴奏清晰但居中人声发虚（消人声）**，同时**耳机麦克风（`HS-MIC`）因缺少接地回路无法录到有效人声**（而单声道输出或 HDMI 音频 `PlaybackHDMI` 完全正常）。

<Cn2AudioPinoutErrata />

- **硬件修复方式**：
  - **下版改板**：在原理图 `PERF3` 页将 `CN2` 的 **`Pin 3 ↔ Pin 6`** 与 **`Pin 2 ↔ Pin 5`** 分别对调（若需支持 `HP-DET` 自动插拔检测，同步参考全志 T527 公版增加 `47kΩ` 串阻与 `1MΩ` 上拉至 `AVCC`）。
  - **现有 v1.7 样板手工飞线**：断开 `CN2.Pin 6` 到 `R122` 的连接（避免空载时将声道短接到地），割断 `CN2.Pin 3` 到 `HP-DET` 的走线并将 `CN2.Pin 3` 短线飞接至 `R122` 的 `HPOUTFB / GND` 焊盘，立体声原唱与 4 段 CTIA 耳机麦即可全部恢复正常。

---

## 3. Tina 5.0 SDK 公版 `demo_linux_aiot` 移植备忘（重要引脚与驱动差异）

若基于全志公版 `T527_Tina5.0_AIOT_V1.0`（`demo_linux_aiot` 方案）自行裁剪或升级内核设备树，请务必同步核对以下 **Avaota-A1 v1.7 硬件与驱动实测修正项**：

| 子系统 | 全志公版 `demo_linux_aiot` 默认状态 | Avaota-A1 v1.7 出厂固件实测修正 |
| --- | --- | --- |
| **4 路显示 Video PLL 隔离** | MIPI DSI 与 HDMI / DP 共用 Video PLL，热插拔 HDMI 会导致 DSI 闪屏 | 独立分配 4 路 PLL：`VIDEO0` → MIPI DSI、`VIDEO1` → DP、`VIDEO2` → HDMI、`VIDEO3` → DE，双屏零闪屏 |
| **`TFT1` vs `usbc0` / `s_irrx`** | `usbc0` ID 占用 `PL10`，`s_irrx` 占用 `PL11` | `PL8–PL13` 归板载 1.14" IPS 屏 (`&r_spi0`) 使用，关闭 `&s_irrx` 并移除 `usbc0` 的 `PL10` 占用；板载红外 `CGQ1` 改用 `PI8`（`&irrx`） |
| **`USB0 VBUS` vs `FPC1` 触摸中断** | `reg_usb0_vbus` 占用 `PB12` | `PB12` 为背面 `FPC1` 电容触摸中断（`CTP-INT`），`reg_usb0_vbus` 改至 **`PI12`** |
| **Wi-Fi 6 / BT 5.4 控制脚** | 参考板位于 `PM0/PM1/PM2` | Avaota-A1 实接 **`PG13 (wlan_regon)`**、**`PG14 (wlan_hostwake)`**、**`PG12 (bt_rst_n)`** |
| **4× WS2812B 彩灯 (`&ledc`)** | `PG0`、`led_count = <34>`、`reset_ns = <84>`、默认关闭 | 改至 **`PH19`**、`led_count = <4>`、**`reset_ns = <300000>`**（满足 WS2812B-2020 `>= 280 µs` 锁存规范，否则 4 颗灯珠颜色串扰） |
| **Audio Codec (`snd_sun55iw3_codec.c`)** | ① `sunxi_mic3_event` 未开启 `HMIC_BIAS_EN`；② 误带 `SNDRV_PCM_RATE_KNOT` 且分频表漏 `88200 / 176400`，导致 `44.1 kHz` 经 `plug` 倍频慢放 | ① 在 `sunxi_mic3_event` 自动开关 `HMIC_BIAS_EN`（`AL1 HBIAS`）；② 移除 `SNDRV_PCM_RATE_KNOT` 并补齐 `{88200, 7}` / `{176400, 6}`，44.1 kHz 原生直出 |
| **板载 CAN (`awlink0`)** | 默认未编入 `CONFIG_AW_AWLINK_SUN55I` | 已在内核启用 `CONFIG_AW_AWLINK_SUN55I=y` 并由 `/etc/init.d/S41net_can_up` 开机默认以 500 kbps 拉起 `awlink0` |
| **`FPC2` MIPI CSI (`Port K`)** | 未强制保持 VI 电源域常开 | 设 `vcc-pk-supply = <&reg_bldo3>`（1.8V）、`&twi3` 用 `reg_bldo3`、`pd1_vi` 设 `ppu-always-on`；开机脚本 `S91camera` 按 I2C `0x2b` 探活按需加载，避免未接模组时串口刷屏 |
