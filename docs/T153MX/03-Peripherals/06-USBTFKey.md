---
sidebar_position: 6
sidebar_label: USB、TF 卡与按键
description: OmniGate-T153 双层 USB Host、TF 卡热插拔与左侧三颗用户按键测试步骤。
---

import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';

# USB、TF 卡与按键

**准备**：U 盘 · TF 卡（无重要数据）。（USB ADB 调试请见 [启动开发板](../01-QuickStart/01-BootAndLogin.md)。）

## 1. USB Host（U 盘读写）

### 第 1 步：插入 U 盘至前侧双层 Type-A（`USB1`）

<T153Step3DScene step="periph-usb-host" />

### 第 2 步：查看分区并挂载读写

```bash
lsusb
cat /proc/partitions
```

确认新增分区（以 `/dev/sda1` 为例，按实际名称替换）后挂载、查看并安全卸载：

```bash
mkdir -p /mnt/usb
mount /dev/sda1 /mnt/usb
ls -al /mnt/usb
sync && umount /mnt/usb
```

## 2. TF 卡热插拔

### 第 1 步：将 TF 卡插入后侧 `J6` 卡座（金属触点朝下）

<T153Step3DScene step="periph-tf" />

### 第 2 步：确认自动挂载并安全卸载

插卡后等待 1～2 秒（固件自动挂载至 `/mnt/sdcard/mmcblk1p1`）：

```bash
dmesg | tail -n 15
mount | grep mmcblk1
ls -al /mnt/sdcard/mmcblk1p1
```

拔卡前先同步并卸载，避免数据损坏：

```bash
sync && umount /mnt/sdcard/mmcblk1p1
```

## 3. 用户按键（`KEY1`～`KEY3`）

### 第 1 步：确认左侧三颗按键位置

<T153Step3DScene step="periph-keys" />

### 第 2 步：监听按键输入事件

查看按键对应的 `event` 节点（通常为 `sunxi-gpadc1` 对应的 `event0`）：

```bash
cat /proc/bus/input/devices
```

启动监听并逐个按下/松开 `KEY1`～`KEY3`，终端持续刷出数据即正常（按 `Ctrl+C` 退出）：

```bash
od -Ax -tx1 /dev/input/event0
```
