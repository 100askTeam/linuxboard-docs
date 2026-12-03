---
sidebar_position: 4
sidebar_label: 双路 CAN FD
description: OmniGate-T153 左侧绿色端子双路 CAN 接线、状态检查与双向收发测试。
---

import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';

# 双路 CAN FD

**准备**：2 根连接线（自测回环用）；接外部节点时另备共地线与 `120 Ω` 终端电阻。

## 第 1 步：断电连接两路 CAN

在左侧绿色端子 `J4` 按丝印将 `CAN0` 与 `CAN1` 对应短接：
- **`CAN0_H` ↔ `CAN1_H`**
- **`CAN0_L` ↔ `CAN1_L`**（接外部设备时同时连接 **`GND`** 并在两端加 `120 Ω` 终端电阻）

<T153Step3DScene step="periph-can" />

## 第 2 步：确认 CAN 接口状态

开机默认自动启用 `can0` / `can1`（`1 Mbps`、`restart-ms 100`）：

```bash
ip -details link show can0
ip -details link show can1
```

看到 `UP` 与 `ERROR-ACTIVE` 即就绪。如需改波特率（如 `500000`），修改 `/etc/default/can` 后执行 `/etc/init.d/S42can restart`。

## 第 3 步：双向收发测试

**终端 1**（监听 `can1`）：

```bash
candump -L can1
```

**终端 2**（从 `can0` 发送一帧）：

```bash
cansend can0 123#1122334455667788
```

终端 1 收到 `123#1122334455667788` 即通过。再互换 `can0` 与 `can1` 反向验证一次（按 `Ctrl+C` 停止监听）。
