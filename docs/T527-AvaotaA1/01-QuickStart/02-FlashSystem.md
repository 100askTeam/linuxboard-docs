---
sidebar_position: 2
sidebar_label: 烧录系统固件
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';

# 更新系统固件

:::danger 烧录会清空板载 eMMC 数据
操作前请先备份重要文件。
:::

## 第 1 步：下载工具与镜像

| 项目 | 下载 / 路径 | 注意 |
| --- | --- | --- |
| **Lynx Imager** | [GitHub Releases](https://github.com/dshanpi/lynx-imager/releases) | 桌面图形烧录工具（内置驱动一键安装） |
| **默认固件** | [下载默认固件 (dl.100ask.net)](https://dl.100ask.net/Hardware/MPU/T527-AvaotaA1/images/)（或见 [资料下载中心](../Resources/Downloads)） | 压缩包须先解压得到 `.img` |
| **自编译固件** | `out/t527_linux_demo_linux_aiot_uart0.img` | 选完整镜像，勿选 `boot.img` |

## 第 2 步：连接 USB 数据线

**断电**用支持数据传输的 Type-C 线连接顶部丝印标注 **`OTG`** 的 **`USB3`** 接口至电脑（若已插 AvaotaUART 串口分线器，保持白色 3-Pin 座朝上，数据线接入分线器底面尾部的 USB-C 母口；前侧双层 USB-A 不支持烧录）。

<T527Step3DScene step="flash-cable" />

## 第 3 步：进入 FEL 烧录模式

开发板中左侧纵向排列三颗按键，自上而下依次为 `ON`、`RESET`、`FEL`（最下方）。顺序：**① 按住最下方 `FEL` 不松 → ② 插 `DC1` 12V 电源（已通电则短按中间 `RESET`）→ ③ 1～2 秒后松开 `FEL`**。

<T527Step3DScene step="flash-fel" />

## 第 4 步：使用 Lynx Imager 写入固件

### 4.1 进入烧录向导

点击 **进入烧录向导**。

![进入烧录向导](./images/lynx-01-workbench.png)

### 4.2 选择芯片厂商

点击 **全志（Allwinner）**。

![选择全志](./images/lynx-02-vendor.png)

### 4.3 选择芯片型号

① 选 **T 系列** → ② 选 **T527**。

![选择 T527](./images/lynx-03-board.png)

### 4.4 选择存储介质

① 选 **eMMC** → ② 点击 **下一步：选择系统 →**。

![选择 eMMC 并进入下一步](./images/lynx-04-storage.png)

### 4.5 选择 `.img` 镜像

① 选 **安装厂商系统** → ② 点击 **选择镜像…** 选中解压后的 `.img` 固件文件。

![选择厂商系统与镜像文件](./images/lynx-05-select-image.png)

加载完成后可查看镜像分区布局（`boot-resource` / `env` / `boot` / `rootfs` / `UDISK`），点击 **下一步：设备连接 →**。

![确认镜像分区布局并进入设备连接](./images/lynx-06-image-layout.png)

### 4.6 核对设备并烧录

确认出现 **Allwinner 全志 USB 设备（FEL / FES）**，核对目标板型（`T527`）与系统镜像无误后点击 **确认烧录**。

![确认 FEL 设备并开始烧录](./images/lynx-07-device-ready.png)

:::tip 未检测到设备
- 按住 `FEL` 短按一次 `RESET`（1～2 秒后松开 `FEL`），点击右上角 **重新检测**；
- Windows 首次使用直接点击右上角 **安装驱动**；
- 确认使用的是支持数据传输的 Type-C 线，且接入顶部 **`USB3 (OTG)`** 口。
:::

### 4.7 等待烧录完成

烧录过程依次自动执行 **准备 → 擦除 → 写入 → 校验 → 结束动作**，请等待进度完成并显示 **任务已结束**（期间勿断电、勿拔线）。

![烧录进度](./images/lynx-08-flashing.png)

![烧录完成](./images/lynx-09-complete.png)

## 第 5 步：验证启动

烧录完成后开发板将自动重启，`LED1 (PWR)` 电源灯常亮；串口（`115200 8N1`）进入 `#` Shell 后执行以下命令核对系统、分区与外设状态：

```bash
uname -a
cat /proc/partitions
ip -br link
```
