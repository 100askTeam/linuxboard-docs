---
sidebar_position: 4
sidebar_label: 多屏与摄像头
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';
import { AvaotaPortLocator } from '@site/src/components/T527WiringGuide';

# 多屏显示与 MIPI 摄像头

T527-AvaotaA1 拥有极其丰富的显示与视觉接口：正面配齐 **HDMI 2.0（4K@60）**、**DisplayPort（2.5K@60）** 与 **板载 1.14" IPS 彩屏（`TFT1`）**，背面配齐 **50-Pin 显示扩展座（`FPC1`：RGB888 / LVDS / MIPI DSI + 电容触摸）** 与 **30-Pin 4-Lane MIPI CSI 摄像头座（`FPC2`）**。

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
> - **4 路独立 Video PLL 隔离**：出厂设备树已为四路显示链路分配独立时钟源——**`PLL_VIDEO0` → MIPI DSI**、**`PLL_VIDEO1` → DisplayPort (`&drm_edp`)**、**`PLL_VIDEO2` → HDMI 2.0 (`&hdmi`)**、**`PLL_VIDEO3` → DE 显示引擎**，彻底消除早期多屏同显争抢时钟导致的闪屏与黑屏问题。
> - **Xorg + Fluxbox 多屏桌面与自动热插拔**：开机默认拉起 Xorg 图形环境，由 `avaota-xrandr-setup` 与 `avaota-display-hotplug` 自动管理多屏布局（**外接 HDMI / DP 优先作为主屏，多屏接入时自动横向扩展**），并自动通过 `xinput` 变换矩阵将 `FPC1` 上的 Goodix **`GT911`** 电容触摸（`&twi4` `0x14`，`irq=PB12`，`reset=PB11`）精准映射到 **`DSI-1`** 输出区域。可通过 `DISPLAY=:0 xrandr` 查看实时多屏拓扑。
> - `FPC1` MIPI DSI 面板适配参考 `bsp/drivers/drm/panel/d320fpc2403.c`（`&dsi0combophy` / `&dsi1combophy`）。

---

## 2. 板载 1.14" IPS SPI 彩屏 (`TFT1`)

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

## 3. 背面 30-Pin 4-Lane MIPI CSI 摄像头 (`FPC2`)

背面 `FPC2`（丝印 **`OV13850`**）为 30-Pin 0.5 mm 下接翻盖座，支持 4-Lane MIPI CSI 模组（T527 支持最高 800 万像素在线 ISP / 1300 万像素离线 ISP）。板级 `board.dts` 已针对 `FPC2` 完成关键电源域配置：`vcc-pk-supply = <&reg_bldo3>`（1.8V）、`&twi3`（`PK10/PK11`，100 kHz，`twi-supply = <&reg_bldo3>`）以及 `&pd1 { pd1_vi@A523_PCK_VI { ppu-always-on; }; }`（防止 `Port K` 视频电源域在运行时休眠掉电）。

:::warning 1.8V 信号电平警告
- `FPC2` 的 Pin 2–4 输出 **3.3V (`DCDC4`)** 供模组电源 LDO 使用；
- 全部数字信号（4-Lane `PK0–PK9`、I2C `PK10/PK11`、`MCLK PK18`、`RSTN PK22`、`PWDN PK23`）均为 **1.8V (`BLDO3`)** 电压域，自制转接板严禁使用 3.3V I2C 上拉！
- 插拔 0.5 mm FPC 排线前**务必完全断电**，并轻拨黑色翻盖锁扣，确保排线金手指平整居中无歪斜。
:::

### 摄像头节点与全志 VIN 采图验证

接入兼容的 MIPI 摄像头模组（如 OV13850 等传感器）并在设备树 `vind0` / `sensor` 节点中启用后，可使用标准 V4L2 或 Tina 5.0 内置全志 VIN 测试工具 **`csi_test_mplane`** / **`csi_test_usrptr`** 进行采图验证。出厂默认固件内置 **`/etc/init.d/S91camera`** 单次静默 I2C 探测脚本（仅在 `TWI3` 检测到对应从机响应时才加载传感器模块，空板不接摄像头时零报错、不刷屏）：

```bash
# 1. 扫描 TWI3 总线（确认传感器 I2C 通信正常）
i2cdetect -l
i2cdetect -y 3

# 2. 查看全志 VIN 注册的 V4L2 视频节点与媒体拓扑
ls -l /dev/video* /dev/media*
v4l2-ctl --list-devices

# 3. 使用 Tina 5.0 预置的 csi_test_mplane 工具测试采图（查看完整参数说明）
csi_test_mplane --help
```

完整 50-Pin `FPC1` 与 30-Pin `FPC2` 逐脚信号映射请参阅 [120-Pin 扩展引脚总表](../Hardware/ExpansionPinout)。
