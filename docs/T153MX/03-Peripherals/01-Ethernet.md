---
sidebar_position: 1
sidebar_label: 双千兆以太网
description: OmniGate-T153 双千兆以太网口接线、DHCP 获取 IP 与 Ping 连通测试。
---

import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';

# 双千兆以太网

**准备**：网线 · 带 DHCP 功能的路由器 · 已登录串口或 ADB 终端。

## 第 1 步：插入网线

前侧右侧为两个千兆 RJ45 网口（左 `J12 · Ethernet 1`，右 `J11 · Ethernet 0`）。建议**先插单个网口**测通后，再换插另一个网口。

<T153Step3DScene step="periph-eth" />

## 第 2 步：确认链路与自动获取 IP

插线后等待 3～10 秒，在开发板终端查看链路和 IPv4 地址：

```bash
ip -br link
cat /sys/class/net/eth0/carrier
cat /sys/class/net/eth1/carrier
ip -br addr show eth0
```

- 对应接口出现 `LOWER_UP` 且 `carrier` 为 `1` 表示物理连通；
- 固件默认自动运行 DHCP，如未获得 IPv4 可手动触发一次：`udhcpc -f -q -i eth0`。

## 第 3 步：Ping 测试连通

查看网关地址并指定网口测试（将 `<网关IP>` 替换为 `ip route` 中对应 `via` 地址）：

```bash
ip route
ping -I eth0 -c 4 <网关IP>
ping -I eth0 -c 4 1.1.1.1
```

测试另一网口（或双网口同时连接）时，务必使用 `-I` 分别指定接口：

```bash
ping -I eth1 -c 4 <ETH1网关IP>
```

服务异常时可执行 `/etc/init.d/S40network restart` 恢复自动管理。
