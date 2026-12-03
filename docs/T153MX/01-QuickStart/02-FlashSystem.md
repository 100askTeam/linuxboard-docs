---
sidebar_position: 2
sidebar_label: 更新系统固件
---

import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';

# 更新系统固件

:::danger 烧录会清空板载 eMMC 数据
操作前请先备份重要文件。
:::

## 第 1 步：下载工具与镜像

| 项目 | 下载 / 路径 | 注意 |
| --- | --- | --- |
| **Lynx Imager** | [GitHub Releases](https://github.com/dshanpi/lynx-imager/releases) | 桌面图形烧录工具 |
| **默认固件** | [下载 `t153_linux_omnigate_DefaultSystem.zip`](https://dl.100ask.net/Hardware/MPU/OmniGate-T153/images/t153_linux_omnigate_DefaultSystem.zip) | 须先解压得到 `.img` |
| **自编译固件** | `out/t153_linux_omnigate_uart0.img` | 选完整镜像，勿选 `boot.img` |

<details>
<summary>Ubuntu 终端下载与解压命令</summary>

```bash
mkdir -p "$HOME/OmniGate-T153/firmware" && cd "$HOME/OmniGate-T153/firmware"
wget -c https://dl.100ask.net/Hardware/MPU/OmniGate-T153/images/t153_linux_omnigate_DefaultSystem.zip
unzip -o t153_linux_omnigate_DefaultSystem.zip -d DefaultSystem
ls -lh DefaultSystem/*.img
```

</details>

## 第 2 步：连接 USB 数据线

**断电**用支持数据传输的 Type-C 线连接分线器右侧金属 `USB` 母口（或直连 `USB2`）至电脑（双层 USB-A 不支持烧录）。

<T153Step3DScene step="flash-cable" />

## 第 3 步：进入 FEL 烧录模式

顺序：**① 按住核心板下方右侧 `FEL` 不松 → ② 插 `DC1` 12V 电源（已通电则短按左侧 `RESET`）→ ③ 1～2 秒后松开 `FEL`**。

<T153Step3DScene step="flash-fel" />

## 第 4 步：使用 Lynx Imager 写入固件

### 4.1 进入烧录向导

点击 **进入烧录向导**。

![进入烧录向导](./images/lynx-01-workbench.png)

### 4.2 选芯片厂商

点击 **全志（Allwinner）**。

![选择全志](./images/lynx-02-vendor.png)

### 4.3 选型号

① 选 **T 系列** → ② 选 **T153 · Omnigate T153**。

![选择 T153 Omnigate](./images/lynx-03-board.png)

### 4.4 选存储介质

点击 **eMMC** → 点击 **下一步：选择系统 →**。

![选择 eMMC](./images/lynx-04-storage.png)

![点击下一步选择系统](./images/lynx-05-next-image.png)

### 4.5 选 `.img` 镜像

① 选 **安装厂商系统** → ② 点击 **更换系统镜像…** 选中解压后的 `.img` → ③ 点击 **下一步：设备连接 →**。

![选择系统镜像](./images/lynx-06-select-image.png)

### 4.6 核对设备并烧录

确认出现 **Allwinner 全志 USB 设备（FEL / FES）** → 点击 **确认烧录**。

![确认 FEL 设备并开始烧录](./images/lynx-07-device-ready.png)

:::tip 未检测到设备
- 按住 `FEL` 短按一次 `RESET`（1～2 秒后松开 `FEL`），点击 **重新检测**；
- Windows 首次使用直接点击右上角 **安装驱动**。
:::

### 4.7 确认写入并等待完成

弹窗点击 **确认**，等待进度完成并显示 **任务已结束**（期间勿断电、勿拔线）。

![确认写入弹窗](./images/lynx-08-confirm-modal.png)

![烧录进度](./images/lynx-09-flashing.png)

![烧录完成](./images/lynx-10-complete.png)

## 第 5 步：验证启动

自动重启后，左列顶红灯常亮、右列红→黄→绿循环亮灭；串口进入 `#` Shell 执行：

```bash
uname -a
cat /proc/partitions
ip -br link
```
