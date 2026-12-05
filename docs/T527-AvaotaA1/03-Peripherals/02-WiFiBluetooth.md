---
sidebar_position: 2
sidebar_label: Wi-Fi 6 / 蓝牙
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';

# Wi-Fi 6 与蓝牙 5.4

T527-AvaotaA1 正面左上角板载 **`U9`（`AW869C` / `AIC8800D` 方案）双频 Wi-Fi 6（2.4 GHz + 5 GHz）+ Bluetooth 5.4** 二合一无线模组，并配套一代 IPEX 射频天线座 **`RF1`**。

---

## 1. 天线安装与硬件通路

:::tip 测试前务必扣紧外接天线
无线模组未接天线时 5 GHz 信号衰减极大，扫描热点可能极弱或断流。请将双频 IPEX 天线扣头对准左上角 **`RF1`** 垂直轻按听到“咔哒”声扣紧，避免斜掰损坏座体。
:::

<T527Step3DScene step="periph-wifi" />

| 通路 | T527 引脚 | IO 电压域 | 说明 |
| --- | --- | --- | --- |
| **Wi-Fi SDIO (`SDC1`)** | `PG0–PG5`（CLK/CMD/D0–D3） | **1.8V (`BLDO1`)** | 对应无线网卡 `wlan0` |
| **Wi-Fi 使能与唤醒** | `PG13` (`WL-REG-ON`) · `PG14` (`WL-WAKE-AP`) | 1.8V (`BLDO1`) | 模组电源控制与中断唤醒 |
| **Bluetooth HCI (`UART1`)** | `PG6–PG9`（TX/RX/RTS/CTS） | **1.8V (`BLDO1`)** | 对应蓝牙控制节点 `hci0` |
| **Bluetooth 复位与唤醒** | `PG12` (`BT-RST-N`) · `PG10/11` | 1.8V (`BLDO1`) | 硬件复位与双向唤醒 |

---

## 2. Wi-Fi 6 扫描与联网验证（Tina Linux 5.0）

在 T527 Tina Linux 5.0 AIoT（Buildroot）系统中，板载 `AW869C`（`AIC8800D80` 芯片，固件位于 `/lib/firmware/aic8800d80/`）由开机脚本 **`/etc/init.d/S90wifi_start`** 按顺序加载驱动模块 **`aic8800_bsp.ko` → `aic8800_fdrv.ko` → `aic8800_btlpm.ko`**，并自动拉起后台服务 `wifi_daemon` 且通过 `wifi -o sta` 切入 Station 模式。

### 方式 A：使用 Tina 内置 `wifimanager` CLI（`wifi` 命令，推荐）

```bash
# 1. 确认 wlan0 无线网卡已就绪（若开机未自动加载，可手动执行 /etc/init.d/S90wifi_start）
ip -br link show wlan0

# 2. 确保 STA 模式已开启，并扫描周边 2.4 GHz / 5 GHz 热点
wifi -o sta
wifi -s

# 3. 连接指定热点（无密码热点可省略密码参数）
wifi -c "<WiFi名称>" "<WiFi密码>"

# 4. 查看已连接/已保存的热点信息与 IPv4 连通性
wifi -l all
ip -br addr show wlan0
ping -c 4 -I wlan0 223.5.5.5
```

> **常用 `wifi` 子命令速查**：`wifi -d`（断开连接）、`wifi -i`（查看当前连接状态）、`wifi -o ap <SSID> <密码> <信道>`（切换为 SoftAP 热点模式）、`wifi -h`（查看完整帮助）。

### 方式 B：使用标准 `wpa_supplicant` + `udhcpc`

```bash
cat << 'EOF' > /tmp/wpa.conf
ctrl_interface=/var/run/wpa_supplicant
network={
    ssid="你的WiFi名称"
    psk="你的WiFi密码"
}
EOF

ip link set wlan0 up
wpa_supplicant -B -i wlan0 -c /tmp/wpa.conf
udhcpc -i wlan0
ping -c 4 -I wlan0 223.5.5.5
```

---

## 3. Bluetooth 5.4 验证

系统默认集成 **BlueZ 5 工具链**（`bluetoothd`、`bluetoothctl`、`btattach`、`btmon`）与全志蓝牙测试工具 **`bt_test`**（`BR2_PACKAGE_BTMG_DEMO=y`）。确认蓝牙设备节点 `hci0` 已就绪后即可进行周边设备扫描与配对：

```bash
# 检查蓝牙内核模块（aic8800_btlpm）与适配器状态
lsmod | grep aic8800
hciconfig -a

# 启动 BlueZ 守护进程（若尚未运行）并使用 bluetoothctl 扫描附近蓝牙设备
bluetoothd -n &
bluetoothctl << 'EOF'
power on
scan on
EOF
```

扫描到手机或蓝牙外设 MAC 地址后，即可使用 `bluetoothctl pair <MAC>` 与 `connect <MAC>` 完成配对连接；亦可使用全志内置交互工具 `bt_test` 验证经典蓝牙 / BLE 扫描与音频通路。

---

## 常见排查

- **看不到 `wlan0` 网卡**：执行 `dmesg | grep -iE "mmc1|sdio|aic|wlan"` 检查 `SDC1` 是否识别到 SDIO 模组、模块加载顺序是否遵循 `aic8800_bsp.ko` → `aic8800_fdrv.ko`，以及 `/lib/firmware/aic8800d80/` 固件是否齐全。
- **板级设备树引脚核对**：Avaota-A1 v1.7 的模组控制引脚为 `PG13 (wlan_regon)`、`PG14 (wlan_hostwake)`、`PG12 (bt_rst_n)`，与全志公版参考板（`PM0/PM1/PM2`）不同，移植新内核时务必核对 `board.dts`。
- **5 GHz 热点搜不到**：检查无线国家码设置（`iw reg get`），可执行 `iw reg set CN` 后重新 `wifi -s` 扫描。
