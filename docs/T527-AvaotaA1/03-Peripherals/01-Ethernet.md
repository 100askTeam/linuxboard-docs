---
sidebar_position: 1
sidebar_label: 双千兆以太网
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';
import { AvaotaPortLocator } from '@site/src/components/T527WiringGuide';
import { DualEthernetTopologyDiagram } from '@site/src/components/T527HardwareDiagrams';

# 双千兆以太网

T527-AvaotaA1 前侧右下角并排配置两路独立千兆以太网接口，均采用 **Realtek `RTL8211F-CG` 千兆 PHY** 搭配 **`HR911130A` 带隔离变压器 RJ45 网口**，在 **Tina Linux 5.0** 下支持双网独立通信，适合双网冗余工业网关、边缘视觉推流与设备级联。

---

## 1. 硬件位置与端口对应关系

<T527Step3DScene step="periph-eth" />

<AvaotaPortLocator focus="eth" />

| 物理网口位号 | 板面丝印 | 物理位置 | 千兆 PHY | T527 控制器 | Tina Linux 网卡名 |
| --- | --- | --- | --- | --- | --- |
| **`RJ1`** | `ETH0` | 前侧右侧偏左（紧邻 `DP`） | `U12` (`RTL8211F-CG`) | `GMAC0` | `eth0` |
| **`RJ2`** | `ETH1` | 前侧最右侧（紧邻 `IR`） | `U13` (`RTL8211F-CG`) | `GMAC1` | `eth1` |

---

## 2. 链路状态与千兆协商验证

插入六类（Cat6）或超五类千兆网线至千兆交换机或路由器，出厂默认固件的开机脚本 **`/etc/init.d/S41net_can_up`** 已自动将 `eth0` / `eth1` 设为 `UP` 并在后台发起 DHCP（`udhcpc -b -R -S`），插上网线数秒内即可自动获取 IP。在串口 / ADB / SSH 终端执行以下命令检查网卡状态与千兆速率：

```bash
# 查看所有以太网口状态与自动获取的 IPv4 地址
ip -br link
ip -br addr

# 检查 eth0 / eth1 物理协商速率（应显示 Speed: 1000Mb/s, Duplex: Full, Link detected: yes）
ethtool eth0 | grep -E "Speed|Duplex|Link detected"
ethtool eth1 | grep -E "Speed|Duplex|Link detected"
```

### 手动触发 DHCP 或配置静态 IP（Tina Linux 5.0）

若在自定义最小系统或无 DHCP 服务器的直连网络中使用，可手动请求 DHCP 或配置静态地址：

```bash
# 方式 1：拉起网卡并通过 udhcpc 请求 DHCP
ip link set eth0 up
udhcpc -i eth0

# 方式 2：为另一路网口 eth1 配置独立网段静态 IP（示例）
ip link set eth1 up
ip addr add 192.168.10.1/24 dev eth1
```

---

## 3. 连通性与千兆吞吐测速

```bash
# 1. 验证外网或网关连通性
ping -c 4 -I eth0 223.5.5.5

# 2. 使用 iperf3 测试千兆局域网吞吐（主机端先运行 iperf3 -s）
iperf3 -c <主机IP> -t 10 -P 4
```

正常千兆环境下，单口实测 TCP 吞吐率可达 **930–945 Mbps**。

---

## 4. 双网口独立子网与边缘网关参考

<DualEthernetTopologyDiagram />

在工业边缘网关或本地视觉采集场景下，可将 **`RJ1 (ETH0)`** 接入上行局域网 / 云端回传网络，**`RJ2 (ETH1)`** 连接本地工控设备或网络摄像头（如 RTSP IPC），使两个网口处于独立子网（默认互不转发）；如需让 `eth1` 侧设备经 `eth0` 访问上行网络，可按需开启内核转发与 NAT：

```bash
# 1. 为本地专网口 eth1 分配独立网段地址（eth0 保持上行 DHCP）
ip link set eth1 up
ip addr flush dev eth1
ip addr add 192.168.10.1/24 dev eth1

# 2. （可选）如需让 eth1 下联设备通过 eth0 出网，开启 IPv4 转发与 NAT
sysctl -w net.ipv4.ip_forward=1
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
```
