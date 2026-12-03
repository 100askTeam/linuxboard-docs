---
sidebar_position: 5
sidebar_label: 版本履历与已知勘误
description: mCore-T153MX 与 OmniGate-T153 软硬件版本基线、已知硬件复用限制（Errata）与变更记录。
---

# 版本履历与已知勘误

## 1. 当前交付基线

| 类别 | 版本 / 基线 | 说明 |
| --- | --- | --- |
| **核心板硬件** | `mCore-T153-V1.1`（公开原理图 `OpenSCH V1`） | 32.00 × 32.00 mm，140-Pin 0.85 mm 邮票孔 |
| **底板硬件** | `OmniGate-T153MX V1` | 对应原理图 `SCH_V1` 与位号图 `bitmap_V1` |
| **Tina SDK** | Tina Linux 5.0（Linux 5.10.198 + Buildroot 2022.05） | 方案 `t153_omnigate_mmc-buildroot`，GCC 11.3.1 |
| **板级仓库** | [`dshanpi/T153MX-Tina5SDK_OmniGate`](https://github.com/dshanpi/T153MX-Tina5SDK_OmniGate) | 设备树、驱动、rootfs 叠加及 E907 AMP |
| **出厂固件** | `t153_linux_omnigate_DefaultSystem.zip` | 预集成双千兆、Wi-Fi/BT、CAN FD、RS485-1、音频、双 4G 工具栈与 E907 AMP Shell |

## 2. 已知硬件限制与勘误（Errata）

| 编号 | 模块 | 现象与限制说明 | 处理建议 |
| --- | --- | --- | --- |
| **E-01** | `UART7`（蓝牙 / `RS485-2`） | `PB11–14`（板载蓝牙）与 `PJ4/5`（`RS485-2`）共用 `UART7`，仅支持二选一；默认启用蓝牙 | 需双路 RS485 时停用蓝牙脚本并修改设备树 `uart7` pinctrl（见 [RS485 验证](../03-Peripherals/05-RS485.md)）；`RS485-1` 与 CAN 不受影响 |
| **E-02** | `J6` TF 卡槽 | `sdc0` 启用 `broken-cd` 轮询检测以兼容不同卡槽批次，插拔有短延迟 | 写入后拔卡前先执行 `sync` 或 `umount` |
| **E-03** | 固件文件名 | 下载站预编译包为 `t153_linux_omnigate_DefaultSystem.zip`，本地编译产物为 `out/t153_linux_omnigate_uart0.img` | 均为标准全志整包格式，解压后均可直接用 Lynx Imager 烧录 |
| **E-04** | `J9` MIPI DSI | 默认基线关闭 U-Boot 开机 Logo，屏幕在 Linux 启动阶段点亮 | 属默认配置行为，非硬件故障 |
| **E-05** | `J5` 音频接口 | 底板仅引出扬声器功放输出，无板载麦克风或模拟录音输入 | 需拾音请经 `USB1` 外接 USB 声卡或使用蓝牙音频 |

## 3. 变更记录

| 日期 | 版本 | 摘要 |
| --- | --- | --- |
| `2026-03` | `OmniGate V1 / Tina 5.0` | 首发基线：双千兆、Wi-Fi 6 / BT 5、双 CAN FD、RS485-1、双 4G 软件栈、MIPI DSI + 触摸、功放与 E907 AMP Shell |
