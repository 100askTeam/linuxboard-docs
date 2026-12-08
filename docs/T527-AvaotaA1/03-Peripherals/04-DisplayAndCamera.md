---
sidebar_position: 4
sidebar_label: 多屏显示与 HDMI IN
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';
import { AvaotaPortLocator } from '@site/src/components/T527WiringGuide';

# 多屏显示与 HDMI IN 扩展

T527-AvaotaA1 具备丰富的显示与视频输入接口：正面配齐 **HDMI 2.0（4K@60）**、**DisplayPort（2.5K@60）** 与 **板载 1.14" IPS 彩屏（`TFT1`）**，背面配齐 **50-Pin 显示扩展座（`FPC1`：RGB888 / LVDS / MIPI DSI + 电容触摸）** 与 **30-Pin 4-Lane MIPI CSI 接口（`FPC2`，扩展用于 HDMI IN）**。

---

## 1. 前侧 HDMI 2.0 与 DisplayPort 位置核对

<T527Step3DScene step="periph-display" />

<AvaotaPortLocator focus="video" />

| 接口位号 | 板面丝印 | 最高输出规格 | 物理位置核对 |
| --- | --- | --- | --- |
| **`USB1`** | `HDMI` | **3840 × 2160 @ 60fps**（HDMI 2.0 + 音频直通，`&hdmi` 默认启用） | 前侧中部**左侧**（紧邻双层 USB-A） |
| **`U15`** | `DP` | **2560 × 1600 @ 60fps**（标准立式 DisplayPort，`&drm_edp` 出厂固件默认启用） | 前侧中部**右侧**（紧邻 `ETH0` 网口） |
| **`TFT1`** | `SPI TFT` | **240 × 135 @ 60fps**（1.14" IPS · `ZJY114TC-IG01-HSD` / `ST7789V3`） | 板面右侧，直连 `&r_spi0`（`PL8–PL13`） |
| **`FPC1`** | `RGB888/LVDS/MIPI DSI...` | RGB 1080p@60 · LVDS 1080p@60 · DSI 2560×1600@60 + `TWI4` 触摸 | **背面左侧** 50-Pin 0.5 mm 翻盖座（3.3V IO） |

### 检查显示设备与分辨率（Tina 5.0 DRM/KMS 后端）

T527 Tina Linux 5.0 AIoT 方案内核默认启用全志 **DRM/KMS 图形框架**（`CONFIG_AW_DRM=y`、`CONFIG_AW_DRM_LCD_DSI=y`、`CONFIG_AW_DRM_EDP=y`、`CONFIG_AW_DRM_PANFROST=y`），而非旧版 `disp2`。接入显示器后，可在终端检查 DRM Connector 连接状态与 Framebuffer 节点：

```bash
# 查看所有 DRM 显示输出端口的连接状态（HDMI / DSI / eDP）
for p in /sys/class/drm/card*-*; do
  [ -f "$p/status" ] && echo "$(basename "$p"): $(cat "$p/status")"
done

# 查看所有已注册的 Framebuffer 节点及其名称（含 DRM 主屏与板载 avaota-st7789 小屏）
ls -l /dev/fb*
for fb in /sys/class/graphics/fb*; do
  [ -f "$fb/name" ] && echo "$(basename "$fb"): $(cat "$fb/name")"
done
```

> **多屏架构与时钟隔离（出厂默认固件已优化）**：
> - **4 路独立 Video PLL 隔离**：出厂设备树为四路显示链路分配了独立时钟源——**`PLL_VIDEO0` → MIPI DSI**、**`PLL_VIDEO1` → DisplayPort (`&drm_edp`)**、**`PLL_VIDEO2` → HDMI 2.0 (`&hdmi`)**、**`PLL_VIDEO3` → DE 显示引擎**，避免多屏同显争抢时钟导致闪屏。
> - **Xorg + Fluxbox 多屏桌面与自动热插拔**：开机默认拉起 Xorg 图形环境，由 `avaota-xrandr-setup` 与 `avaota-display-hotplug` 自动管理多屏布局（**外接 HDMI / DP 优先作为主屏，多屏接入时自动横向扩展**），并通过 `xinput` 变换矩阵将 `FPC1` 上的 Goodix **`GT911`** 电容触摸（`&twi4` `0x14`，`irq=PB12`，`reset=PB11`）绑定到 **`DSI-1`** 输出区域。可通过 `DISPLAY=:0 xrandr` 查看当前多屏拓扑。
> - 默认固件已内置 **DshanPI-Display 3.2 寸 MIPI DSI 屏（1024×768，面板 `D320FPC2403-MIPI`）** 驱动 `bsp/drivers/drm/panel/d320fpc2403.c`（`&dsi0combophy` / `&dsi1combophy`），按下方第 2 节接好排线即可点亮与触控。

---

## 2. 背面 50-Pin MIPI DSI 屏幕连接 (`FPC1`)

默认固件开箱适配 **`DshanPI-Display 3.2 inch 1024×768`** MIPI DSI 电容触摸屏（面板型号 `D320FPC2403-MIPI`，集成 `GT911` 触摸），通过配套的**蓝色 50-Pin 转 30-Pin 转接板**与两条 FPC 排线接入开发板背面 **`FPC1`** 接口。

:::warning 排线方向与断电提示（必读）
- 插拔任何 0.5 mm FPC 排线前**务必完全断电**，轻掀黑色翻盖锁扣，将排线推到底对齐后再压紧锁扣；
- **50-Pin 宽排线为反向排线**（两头金手指分处正反两面），插入开发板背面 `FPC1` 与蓝色转接板 `J2` 时**两端均需「金手指朝上、蓝色补强片朝下贴板」**；
- **30-Pin 窄排线为同向排线**（两头金手指在同一面），插入蓝色转接板 `J1` 与屏幕背面 `P1` 时**两端均需「蓝色补强片朝上、金手指朝下贴板」**。
:::

| 排线规格 | 两端接口 | 排线类型 | 插入方向（相对各板面） |
| --- | --- | --- | --- |
| **50-Pin 宽排线** | 开发板背面 **`FPC1`** ↔ 蓝色转接板 **`J2`（`连接控制板`）** | 反向（异面） | **两端均金手指朝上**、蓝色补强片朝下贴紧板面 |
| **30-Pin 窄排线** | 蓝色转接板 **`J1`（`连接MIPI DSI屏幕`）** ↔ 3.2" 屏背面 **`P1`** | 同向（同面） | **两端均蓝色补强片朝上**、金手指朝下贴紧板面 |

### 第 1 步：连接 50-Pin 宽排线（开发板背面 `FPC1` ↔ 转接板 `J2`）

将开发板翻转至背面，在 `FPC1`（丝印 `RGB888/LVDS/MIPI DSI...`）处插入 50-Pin 宽排线（**带字面与金手指朝上**，蓝色补强片朝下贴板）；另一端插入蓝色转接板 **`J2`（`连接控制板`）**（空白面与金手指朝上，蓝色补强片朝下贴板）：

![50-Pin 宽排线连接开发板背面 FPC1 与转接板背面视图](./images/mipi-dsi-wiring-board-back.jpg)

### 第 2 步：连接 30-Pin 窄排线（转接板 `J1` ↔ 3.2" 屏幕背面 `P1`）

使用 30-Pin 窄排线连接蓝色转接板 **`J1`（`连接MIPI DSI屏幕`）** 与 3.2" 屏幕背面 **`P1`**，**两端均为蓝色补强片朝上、金手指朝下**：

![蓝色转接板 J1/J2 与 3.2 寸 MIPI DSI 屏幕 P1 接线实拍](./images/mipi-dsi-wiring-adapter-panel.jpg)

### 第 3 步：确认整机摆放并上电开机

接线完成后，将蓝色转接板、3.2" 屏幕与开发板全部正面朝上平放（排线自然舒展无扭折），接上 12V 电源即可在 `DSI-1` 直接点亮桌面并支持 `GT911` 电容触控：

![MIPI DSI 屏幕与 T527-AvaotaA1 接线完成正面全景](./images/mipi-dsi-wiring-front.jpg)

---

## 3. 板载 1.14" IPS SPI 彩屏 (`TFT1`)

板载 `TFT1` 实装型号为 **`ZJY114TC-IG01-HSD`**（1.14 英寸 `240 × 135` IPS，**ST7789V3** 控制器），SDK 已内置专用内核 Framebuffer 驱动 **`kernel/linux-5.15/drivers/staging/fbtft/fb_avaota_st7789v3.c`**（`CONFIG_FB_TFT_AVAOTA_ST7789V3=y`，`compatible = "avaota,a1-tft114"`，挂载于 `&r_spi0` @ 20 MHz，偏移 `x-offset=40, y-offset=52`），与正面 40-Pin 排针 Pin 31–38 共用以下 `PL` 域信号：

| `TFT1` 功能 | 板级网络名 | T527 引脚 | 共用 40-Pin 排针 |
| --- | --- | --- | --- |
| **SDIN (MOSI)** | `SPI-LCD-MOSI` | `PL12` (`S-SPI0-MOSI`) | `H1` Pin 35 |
| **SCLK (CLK)** | `SPI-LCD-CLK` | `PL11` (`S-SPI0-CLK`) | `H1` Pin 36 |
| **RS (DC)** | `SPI-LCD-DC` | `PL13` | `H1` Pin 38 |
| **RES (RST)** | `SPI-LCD-RST` | `PL9` | `H1` Pin 31 |
| **CS** | `SPI-LCD-CS` | `PL10` (`S-SPI0-CS0`) | `H1` Pin 33 |
| **BLK (背光)** | `SPI-LCD-BLK` | `PL8` | `H1` Pin 32 |

驱动加载后会注册名称为 **`avaota-st7789`** 的独立 Framebuffer 设备（出厂默认固件开机自动运行 **`/etc/init.d/S98tft_info`** / `avaota-tft-info`，在 1.14" 屏上实时显示板卡 IPv4 地址、SoC 温度与系统状态）。如需自行测试底层 Framebuffer 刷屏，先暂停状态守护进程，再通过 `name` 确认设备节点：

```bash
# 1. 查找名称为 avaota-st7789 的 framebuffer 节点（通常为 /dev/fb0 或 /dev/fb1）
grep -H "avaota-st7789" /sys/class/graphics/fb*/name

# 2. 暂停开机状态屏程序（避免与手动刷屏冲突）
/etc/init.d/S98tft_info stop

# 3. 向实际匹配的节点写入随机像素数据测试刷屏（将 fbX 替换为上一步查到的编号）
dd if=/dev/urandom of=/dev/fbX bs=1024 count=64

# 4. 清屏并恢复板载状态信息显示
dd if=/dev/zero of=/dev/fbX bs=1024 count=64
/etc/init.d/S98tft_info start
```

---

## 4. 背面 30-Pin 4-Lane MIPI CSI / HDMI IN 扩展座 (`FPC2`)

背面 `FPC2`（板面丝印 `OV13850`）为 30-Pin 0.5 mm 下接翻盖座，物理通道为 4-Lane MIPI CSI + `TWI3`（`PK10/PK11`）+ 控制信号。板级 `board.dts` 已完成该接口的电源域配置：`vcc-pk-supply = <&reg_bldo3>`（1.8V）、`&twi3`（`twi-supply = <&reg_bldo3>`）以及 `&pd1 { pd1_vi@A523_PCK_VI { ppu-always-on; }; }`。

:::info HDMI IN 扩展使用文档
该 4-Lane MIPI CSI 接口已扩展用于 **HDMI IN 视频采集输入**功能。如需使用该接口实现 HDMI IN 采集或查看配套软硬件说明，请参考专题文档：[https://solution.100ask.org/docs/course/](https://solution.100ask.org/docs/course/)。
:::

:::warning 1.8V 信号电平警告
- `FPC2` 的 Pin 2–4 输出 **3.3V (`DCDC4`)** 供外部模组电源 LDO 使用；
- 全部数字信号（4-Lane `PK0–PK9`、I2C `PK10/PK11`、`MCLK PK18`、`RSTN PK22`、`PWDN PK23`）均为 **1.8V (`BLDO3`)** 电压域，自制转接板严禁使用 3.3V I2C 上拉；
- 插拔 0.5 mm FPC 排线前**务必完全断电**，并轻拨黑色翻盖锁扣，确保排线金手指平整居中无歪斜。
:::

完整 50-Pin `FPC1` 与 30-Pin `FPC2` 逐脚信号映射请参阅 [120-Pin 扩展引脚总表](../Hardware/ExpansionPinout)。
