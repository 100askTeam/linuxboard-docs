---
sidebar_position: 3
sidebar_label: Wi-Fi 6 与蓝牙 5
description: OmniGate-T153 板载 AIC8800D80 天线安装、Wi-Fi 联网与蓝牙扫描操作步骤。
---

import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';

# Wi-Fi 6 与蓝牙 5

**准备**：Wi-Fi/蓝牙 IPEX 天线 · Wi-Fi 热点名称与密码 · 开启蓝牙的手机。

## 第 1 步：扣紧天线并确认驱动

将 IPEX 天线垂直按紧至后侧顶部 `J10` 天线座。

<T153Step3DScene step="periph-wifi" />

在开发板终端确认 `wlan0` 已就绪（如不存在可先执行 `/etc/init.d/S45aic8800-bluetooth restart`）：

```bash
ip link show wlan0
```

## 第 2 步：连接 Wi-Fi

将 `<SSID>` 和 `<PASSWORD>` 替换为实际热点的名称与密码：

```bash
mkdir -p /var/run/wpa_supplicant
wpa_passphrase '<SSID>' '<PASSWORD>' > /tmp/wifi-network.conf
{
  echo 'ctrl_interface=/var/run/wpa_supplicant'
  echo 'update_config=1'
  cat /tmp/wifi-network.conf
} > /etc/wpa_supplicant.conf
chmod 600 /etc/wpa_supplicant.conf

killall wpa_supplicant 2>/dev/null || true
wpa_supplicant -B -i wlan0 -c /etc/wpa_supplicant.conf
sleep 3
wpa_cli -i wlan0 status
```

看到 `wpa_state=COMPLETED` 后获取 IPv4 并 Ping 网关：

```bash
udhcpc -i wlan0
ip -br addr show wlan0
ping -I wlan0 -c 4 <网关IP>
```

## 第 3 步：蓝牙扫描测试

先确认 `hci0` 为 `UP RUNNING`：

```bash
hciconfig -a
```

进入 `bluetoothctl` 扫描周边蓝牙设备：

```bash
bluetoothctl
```

依次输入以下命令，看到附近手机名称或 MAC 即正常：

```text
power on
scan on
scan off
quit
```

:::warning UART7 复用说明
默认固件将 UART7 分配给蓝牙（`/dev/ttyAS7`），与第二路 RS485 二选一。
:::
