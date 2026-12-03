---
sidebar_position: 1
sidebar_label: 启动开发板
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';
import { T153UartWiringGuide } from '@site/src/components/T153WiringGuide';

# 启动开发板

**准备**：DC 12V 电源 · USB-C 串口分线器与 3-Pin 线 · 3.3V USB 转串口工具（非标配，如需购买请联系客服）· Type-C 数据线（可选）。

## 第 1 步：插串口分线器并接 3 根串口线

**断电**将分线器插入前侧 `USB2`：**白色 3-Pin 座朝左（面向 `DC IN`）**，<strong style={{color: '#dc2626'}}>插反无串口输出</strong>。

<T153Step3DScene step="boot-uart" />

按白座 `1 / 2 / 3` 丝印交叉接 3 线至 3.3V USB 转串口工具（切勿按线色盲猜，**`3V3 / 5V` 电源针不接**）：

<T153UartWiringGuide />

| 分线器白座（`1/2/3`） | USB 转串口 |
| --- | --- |
| **1 · RX** | **TXD**（USBToolBox `P3`） |
| **2 · TX** | **RXD**（USBToolBox `P2`） |
| **3 · GND** | **GND**（USBToolBox `P7`） |

## 第 2 步：打开电脑串口终端

参数固定为 **115200 · 8N1 · 无流控**。先打开终端，再进行下一步上电。

<Tabs>
<TabItem value="ubuntu" label="Ubuntu" default>

```bash
sudo apt install -y picocom adb
ls /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo picocom -b 115200 --flow n /dev/ttyUSB0   # 退出：Ctrl+A 后按 Ctrl+X
```

</TabItem>
<TabItem value="windows" label="Windows">

1. 设备管理器 → **端口 (COM 和 LPT)** 查看新增 `COMx`。
2. MobaXterm / PuTTY 打开该 `COMx`：**115200、8N1、None**。

</TabItem>
</Tabs>

## 第 3 步：接入 12V 电源上电

将标配 **DC 12V**（中心正极）电源插入最左侧 `DC1`，**左列顶红灯**与 `USB2` 旁绿灯立即亮起，串口开始打印启动日志。

<T153Step3DScene step="boot-power" />

## 第 4 步：看指示灯并进入系统

约 15 秒启动完成：**左列顶红灯常亮**，**右列红 → 黄 → 绿自上而下循环亮灭**。

<T153Step3DScene step="boot-ready" />

串口出现 `#` 提示符后回车进入 root Shell，可执行检查：

```bash
uname -a
cat /proc/partitions
ip -br link
```

## 第 5 步：连接 ADB（可选）

保持分线器不动，Type-C 数据线接分线器右侧金属 `USB` 母口连电脑（勿插 `USB1` 双层 USB-A）。

<T153Step3DScene step="boot-adb" />

系统启动完成后，Windows 设备管理器「通用串行总线设备」下会出现 **`T153MX-OminiGate ADB`**：

![系统启动完成后设备管理器出现 T153MX-OminiGate ADB](./images/adb-device-ready.png)

主机终端执行：

```bash
adb devices
adb shell uname -a
```

下一步：烧录或更新固件见 [更新系统固件](./02-FlashSystem.md)。
