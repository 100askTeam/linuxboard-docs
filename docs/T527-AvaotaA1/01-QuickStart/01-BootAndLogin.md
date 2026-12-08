---
sidebar_position: 1
sidebar_label: 开机与登录
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';
import { T527UartWiringGuide } from '@site/src/components/T527WiringGuide';

# 快速启动与登录

本文介绍 **T527-AvaotaA1** 开发板首次开箱的硬件连接、UART0 调试串口接线、12V 上电启动及 ADB / SSH 登录方式。

---

## 开始前准备

| 准备项 | 规格与说明 |
| --- | --- |
| **开发板** | T527-AvaotaA1 单板计算机 × 1（搭载 Tina Linux 5.0 系统） |
| **主电源适配器** | **DC 12V / 2A**（兼容 9V / 3A），5.5 × 2.1 mm 圆口（内正外负），接入前侧 `DC1` |
| **串口调试工具** | **方式 A**：AvaotaUART USB-C 串口分线器 + 3.3V USB-TTL（插顶部 `USB3` OTG 口）<br/>**方式 B**：任意 3.3V USB-TTL 模块 + 3 根杜邦线（直连顶部 40-Pin `H1` Pin 6/8/10） |
| **USB Type-C 数据线** | 支持数据传输的 Type-A 转 Type-C 或双头 Type-C 线（用于 ADB 登录与 FEL 刷机） |
| **终端软件** | Windows 推荐 MobaXterm / WindTerm / PuTTY；Linux / macOS 可使用 `minicom` 或 `picocom` |

---

## 第 1 步：连接 UART0 调试串口

主板调试串口 **UART0（`PB9` TX / `PB10` RX，115200 8N1）** 同时引出到顶部 **`USB3 (OTG)`** 与 40-Pin 排针 **`H1`**，下方**两种方式任选其一**（切勿同时接入两台串口工具，且不接 3.3V / 5V 电源针）：

<T527Step3DScene step="boot-uart" />

<T527UartWiringGuide />

---

## 第 2 步：在电脑打开串口终端

1. 将 USB-TTL 调试器插入电脑 USB 口，在 Windows **设备管理器 → 端口 (COM 和 LPT)** 记下对应 COM 口号（Linux 下通常为 `/dev/ttyUSB0` 或 `/dev/ttyACM0`）。
2. 在 MobaXterm 中新建 **Serial** 会话，按以下参数配置：
   - **波特率（Speed）**：`115200`
   - **数据位 / 停止位 / 校验**：`8` / `1` / `None`
   - **硬件流控（Flow control）**：**`None`**（务必关闭流控，否则无法在终端输入命令）

Linux 主机命令行打开示例：

```bash
picocom -b 115200 /dev/ttyUSB0
```

---

## 第 3 步：接入 12V 主电源上电

将 **12V / 2A** 直流电源适配器插入前侧左下角的 **`DC1`（丝印 `12VDC`）** 圆口。开发板支持上电自启，接通后左侧电源指示灯 **`LED1`（丝印 `PWR`）** 常亮，串口终端在 1 秒内开始打印 BOOT0 / U-Boot / Linux 启动日志。

<T527Step3DScene step="boot-power" />

:::tip 关于供电优先级
顶部 `USB3` Type-C 接口虽经肖特基二极管合路至 `VBUS` 可供轻量测试应急上电，但在驱动 **HDMI 2.0 / DP 显示、USB 3.0 移动硬盘、双千兆网口、4× WS2812B 彩灯或 NPU 满载推理** 时，请务必使用前侧 **`DC1` 12V@2A** 主电源供电，防止掉压重启。
:::

---

## 第 4 步：确认系统就绪与账号登录

约 15–30 秒后系统完成引导：默认固件已将控制台日志级别设为静默（`loglevel=4`），开机自动拉起 **Xorg + Fluxbox 图形桌面**、**板载 1.14" IPS 状态屏**（实时展示 IP / 温度 / 系统负载）、左侧 **4 颗 WS2812B 柔和呼吸彩灯**，并自动启用 `eth0`/`eth1`、`wlan0`、`awlink0` 与 USB ADB 服务。在串口终端按回车即可看到登录提示符。

<T527Step3DScene step="boot-ready" />

**Tina Linux 5.0**（Buildroot 2022.05 / Linux 5.15.147）系统默认串口登录信息如下：

| 系统版本 | 默认主机名与串口 | 默认账号与密码 | 说明 |
| --- | --- | --- | --- |
| **Tina Linux 5.0 AIoT** | 主机名 `Longan` · `ttyS0` (115200 8N1) | **`root`**（`/etc/inittab` 默认免密直进 `/bin/sh`） | 全志官方 AIoT SDK，完整支持 NPU / 视频硬编解码 / E906 / DSP |

登录后可执行基础系统体检命令，核对八核 CPU、`Linux 5.15.147` 内核、实装 LPDDR4X 容量与 eMMC / TF 存储：

```bash
uname -a
nproc
free -h
cat /proc/partitions
df -h
```

---

## 第 5 步：通过 ADB 或 SSH 登录与传输文件

### 方式 A：USB-C ADB 登录（Tina Linux 5.0）

使用 USB 数据线将电脑连接到顶部 **`USB3`（OTG）** 口（若已插串口分线器，保持**白色 3-Pin 座朝上**，并将数据线接入分线器底面尾部的 USB-C 母口即可同时保留串口日志与 ADB）。系统开机脚本 **`/etc/init.d/S50adb_start`** 会自动将 `10.usbc0` 切换为 USB Device 模式并拉起 `adbd` 服务：

- **USB 设备标识**：`VID:PID = 0x18d1:0x4ee7`（标准 Google ADB 协议），设备名为 **`T527-AvaotaA1 ADB`**，序列号自动绑定芯片唯一 ChipID。
- **驱动支持**：Windows 10 / 11 通过系统自带 **`winusb.inf`** 免驱识别（设备管理器中直接显示为 `T527-AvaotaA1 ADB`），无需安装第三方驱动。

<T527Step3DScene step="boot-adb" />

在电脑命令行执行：

```bash
adb devices
adb shell
```

若电脑成功识别到设备，会看到类似输出：

![ADB 设备识别成功](./images/adb-device-ready.png)

使用 ADB 在电脑与开发板之间互传文件：

```bash
# 推送主机文件到开发板 /root 目录
adb push ./hello_t527 /root/

# 从开发板拉取日志或图片到主机
adb pull /root/capture.jpg ./
```

### 方式 B：以太网 / Wi-Fi SSH 登录（Tina Linux 5.0）

接入网线或连接 Wi-Fi 后，在串口终端运行 `ip -4 addr` 查看开发板 IP 地址，即可通过 SSH 远程登录：

```bash
ssh root@<开发板IP地址>
```

---

## 常见问题排查

- **串口无任何输出**：
  1. 确认 `DC1` 电源已接入且 `LED1 (PWR)` 常亮；短按左侧中部的 **`RESET`** 键重新触发启动打印。
  2. 确认 TX 与 RX **已交叉连接**（板端 TX 接工具 RXD，板端 RX 接工具 TXD）。
  3. 若使用 USB-C 串口分线器，由于 Type-C SBU1/SBU2 具有正反面对应关系，**务必确认分线器的白色 3-Pin 串口座朝上插入 `USB3` 接口**（插反将无串口输出）。
- **串口能看日志但无法敲入字符**：检查终端软件是否关闭了硬件流控（`RTS/CTS` / `Flow control: None`），以及工具 `TXD` 线是否插牢。
- **Windows 看不到 `T527-AvaotaA1 ADB` 或 `adb devices` 为空**：
  1. 确认数据线接在顶部 **`USB3 (OTG)`** 口，且为支持数据传输的 Type-C 线（非纯充电线）。
  2. 若宿主机同时运行了 **VMware Workstation / VirtualBox** 等虚拟机，虚拟机可能自动劫持该 USB 设备（宿主机设备管理器会看不到 `T527-AvaotaA1 ADB`）。请在虚拟机顶部菜单选择 **虚拟机 → 可移动设备 → `100ask T527-AvaotaA1 ADB` → 断开连接（与主机连接）** 将其释放回 Windows 宿主机。
  3. Linux 主机若提示 `no permissions`，请添加 udev 规则 `SUBSYSTEM=="usb", ATTR{idVendor}=="18d1", ATTR{idProduct}=="4ee7", MODE="0666"` 并执行 `sudo udevadm control --reload-rules`。
