---
sidebar_position: 1
sidebar_label: 产品规格与 SKU 选型
description: mCore-T153MX 核心板与 OmniGate-T153 底板硬件规格、兼容外设清单及官方购买与技术支持渠道。
---

# 产品规格与 SKU 选型

本页汇总 **mCore-T153MX 核心板** 与 **OmniGate-T153 扩展底板** 的核心规格、已验证外设及官方订购渠道。

## 1. 硬件规格对比

| 模块 | mCore-T153MX 核心板 | OmniGate-T153 整板（含底板） |
| --- | --- | --- |
| **处理器** | Allwinner T153MX-BCX（4× Cortex-A7 + RISC-V E907） | 同核心板 |
| **内存 / 存储** | 最高 4 GB DDR4 / 64 GB eMMC 5.1（按 SKU） | 同核心板 + 1× TF 卡槽（`J6`） |
| **外形与封装** | 32.00 × 32.00 mm · 140-Pin 0.85 mm 邮票孔 | 97.00 × 77.00 mm · 6 层 1.6 mm PCB · 4× Ø3.80 mm 孔 |
| **主电源** | DC 5.0V 输入（Pin 111/112） | DC 12V 输入（`DC1`），`TMI32080` 8A 降压 |
| **以太网** | 2× RGMII（GMAC0 / GMAC1） | 2× 千兆 RJ45（双 `RTL8211F-CG` + 变压器） |
| **蜂窝网络** | 经 USB1 扩展 | 2× Mini-PCIe 4G 插槽（`M1`/`M2`）+ 2× Nano SIM |
| **无线连接** | SDIO + UART7 + I2S0 | 板载 `AIC8800D80`（Wi-Fi 6 + BT 5）+ IPEX 座 |
| **工业总线** | 2× CAN FD + 多路 UART | 10P 端子 `J4`：2× CAN FD（内置 120Ω）+ 2× RS485 |
| **USB / 调试** | USB0 OTG + USB1 Host + UART0 | 1× Type-C（OTG+UART0 复用）；双层 Type-A Host |
| **显示与触摸** | MIPI DSI 4-Lane / RGB666 / SPI1 / 触摸 | `J9` MIPI DSI 30P、`J8` RGB 50P、`J7` SPI 20P |
| **摄像头** | 双 2-Lane MIPI CSI（1.8V IO） | `J13` 30P FPC（MCSIA + MCSIB + 1.8V I2C） |
| **音频与人机** | 差分 LINEOUT + GPADC + GPIO | `AW8010AFCR` 功放 + `J5` 喇叭座；5 按键；6 LED |
| **系统软件** | Tina Linux 5.0（Linux 5.10 + Buildroot）+ E907 AMP | 出厂预烧 `t153_omnigate_mmc-buildroot` |

:::info 容量核对提示
4 GB DDR4 / 64 GB eMMC 为硬件平台支持上限，不同出货 SKU 实装容量以订货型号为准，上电后可通过 `free -h`（Linux 可用内存）与 `df -h` / `cat /proc/partitions`（eMMC 容量与分区）确认。
:::

## 2. 选型配置、套件清单与购买渠道

核心板实装容量配置（DDR4 / eMMC 规格组合）、默认 IO 电压域、整板套件清单、4G / 显示 / 摄像头等选配件，以及批量定制与加入官方技术交流群，均以官方店铺实时在售信息为准，具体选型请直接**联系店铺客服咨询**：

| 渠道 | 链接 |
| --- | --- |
| **淘宝店铺** | [百问网淘宝官方店（OmniGate-T153 / mCore-T153MX）](https://item.taobao.com/item.htm?id=1067547826167&skuId=6116683628079) |
| **天猫店铺** | [百问网天猫官方店（OmniGate-T153 / mCore-T153MX）](https://detail.tmall.com/item.htm?id=1019027440562&skuId=6192201527157) |

> **批量定制与技术交流群**：涉及容量选配、0Ω IO 电压域预配置、底板 ODM、产线预烧录或加入官方技术交流群，请联系淘宝或天猫店铺客服。

## 3. 已验证兼容外设（QVL）

| 类别 | 型号 / 规格 | 接口 | 状态 | 备注 |
| --- | --- | --- | --- | --- |
| **Wi-Fi / 蓝牙** | `AIC8800D80`（板载） | SDIO + UART7 | 已验证 | 默认拉起 `wlan0` / `hci0` |
| **千兆以太网** | 双 `RTL8211F-CG`（板载） | `J11` / `J12` | 已验证 | 支持自适应与 DHCP |
| **MIPI 显示屏** | 1024×768 4-Lane + Goodix 触摸 | `J9`（30P FPC） | 已验证 | Linux 阶段正常点亮与触控 |
| **4G 模组** | 移远 EC20 / 华为 ME909S | `M1` / `M2` | 软件就绪 | 预装 ModemManager / qmicli / pppd |
| **MIPI 摄像头** | 双 2-Lane MIPI CSI（1.8V） | `J13`（30P FPC） | 硬件就绪 | 需匹配 1.8V IO 模组 |
| **USB 外设** | U 盘、USB 网卡、USB 串口 | `USB1` | 已验证 | 经 `CH334F` 4 口 Hub 扩展 |
| **TF 存储卡** | MicroSD / TF 卡 | `J6` | 已验证 | 自动挂载 `/mnt/sdcard/mmcblk1p1` |
