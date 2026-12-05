---
sidebar_position: 3
sidebar_label: CAN 总线
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';

# 板载 CAN 总线

T527-AvaotaA1 右侧边缘集成 1 路高速 CAN 接口 **`CN3`（丝印 `CAN`）**，背面紧邻其下方搭载 **NXP `TJA1051T` 高速 CAN 收发器（`U11`）**，直连全志 T527 内置 `CAN0` 控制器（`PI15` TX / `PI16` RX），适用于机器人关节电机控制、工业传感器采集与车载/自动化网关通讯。

---

## 1. 接口定位与脚位定义

:::danger 切勿与 5V 风扇口 (`CN4`) 混插
右侧边缘的 **`CN3 (CAN)`** 与板中左侧的 **`CN4 (FAN)`** 使用相同规格的 **MX1.25 2-Pin** 白色立贴座（`0533980271`，从上往下垂直插拔）。接线前请务必确认插入的是靠近右侧 `ETH1` 上方、丝印标有 **`CAN`** 的接口！
:::

<T527Step3DScene step="periph-can" />

| `CN3` 引脚 | 信号名称 | 连接至 `U11 (TJA1051T)` | 说明 |
| --- | --- | --- | --- |
| **Pin 1** | **`CANH`** | `U11` Pin 7 (`CANH`) | CAN 差分高电平（靠板内标 `1` 脚） |
| **Pin 2** | **`CANL`** | `U11` Pin 6 (`CANL`) | CAN 差分低电平 |
| **SoC 侧** | `CAN-TX0` / `CAN-RX0` | `PI15` (AH17) / `PI16` (AJ17) | 3.3V IO（`DCDC4`），收发器 5V `VBUS` 供电 |

> **终端电阻提醒**：与外部 USB-CAN 分析仪或另一台节点直连构成总线时，总线两端应确保具备 **120 Ω** 终端匹配电阻（可用万用表断电测量 `CANH` 与 `CANL` 间阻值确认总线匹配阻抗约为 60 Ω），避免高速通信出现波形反射丢帧。

---

## 2. SocketCAN (`awlink0`) 配置与收发验证

全志 T527 在 Tina Linux 5.0 SDK 中使用官方 **AWLINK SocketCAN** 驱动（`bsp/drivers/awlink/sunxi_awlink.c`，`CONFIG_AW_AWLINK_SUN55I=y`），注册的标准 SocketCAN 网络接口名为 **`awlink0`**（兼容标准 `iproute2` 与 `can-utils`）。

:::tip 出厂镜像已默认启用并自动拉起 `awlink0`
100ask 出厂默认固件已在内核与设备树中启用 `awlink0`，并由开机脚本 **`/etc/init.d/S41net_can_up`** 自动以 **`500 kbps`（`restart-ms 100`）** 拉起 `awlink0` 接口，无需手动编译或重新配置即可直接收发报文。若外接 USB-CAN 或使用主线内核，则将下文接口名 `awlink0` 替换为 `can0`。
:::

### 第 1 步：核对状态或修改波特率

```bash
# 查看开机自动拉起的 awlink0 详细状态（确认状态为 ERROR-ACTIVE，bitrate 500000）
ip -details -statistics link show awlink0

# 如需修改波特率（例如切换为 1 Mbps = 1000000）：
ip link set awlink0 down
ip link set awlink0 type can bitrate 1000000 restart-ms 100
ip link set awlink0 up
```

### 第 2 步：与外部 CAN 分析仪收发测试

在开发板侧启动抓包监听，同时发送一帧标准数据帧（ID `0x123`，数据 `11 22 33 44 55 66 77 88`）：

```bash
# 后台监听收到的 CAN 报文
candump awlink0 &

# 发送测试帧到 CAN 总线
cansend awlink0 123#1122334455667788
```

若外部 USB-CAN 分析仪配置了相同波特率（500 kbps），即可立即收到 `ID=0x123` 的 8 字节数据；从分析仪反向发送报文时，开发板终端上的 `candump` 也会同步打印。

### 第 3 步：无外部节点时的片内自环测试（Loopback）

手头暂无 USB-CAN 分析仪时，可启用硬件自环模式验证驱动与控制器工作正常：

```bash
ip link set awlink0 down
ip link set awlink0 type can bitrate 500000 loopback on
ip link set awlink0 up

candump awlink0 -n 2 &
cansend awlink0 1A2#DEADBEEF

# 测试完毕后恢复常规总线模式
ip link set awlink0 down
ip link set awlink0 type can bitrate 500000 loopback off restart-ms 100
ip link set awlink0 up
```

---

## 常见问题排查与 Tina 5.0 驱动开启说明

- **`Cannot find device "awlink0"`（基于原生全志 `demo_linux_aiot` 自行移植时）**：
  100ask 出厂固件已预置完整 CAN 驱动与开机拉起脚本；如果您从全志原生 `demo_linux_aiot` SDK 从零构建，默认未开启 **`bsp/drivers/awlink/sunxi_awlink.c`**（`compatible = "allwinner,t527-awlink"`），请按以下三步启用：
  1. 在内核配置（`./build.sh menuconfig` 或 `device/config/chips/t527/configs/demo_linux_aiot/linux-5.15/bsp_defconfig`）中开启 **`CONFIG_CAN=y`** 与 **`CONFIG_AW_AWLINK_SUN55I=y`**（可参考同 SDK 下 `demo_linux_car/linux-5.15/bsp_defconfig`）；
  2. 在 `demo_linux_aiot/linux-5.15/board.dts` 中参考 `demo_linux_car/linux-5.15/board.dts` 添加并启用 `awlink0` 设备树节点（`status = "okay"`，确认 `PI15` / `PI16` 未被其他外设占用）；
  3. 在 `./build.sh buildroot_menuconfig` 中勾选 **`can-utils`**（`BR2_PACKAGE_CAN_UTILS=y`）以便在板端使用 `candump` / `cansend`，随后执行 `./build.sh kernel && ./build.sh buildroot_rootfs && ./build.sh pack` 打包烧录。
- **发送后立刻进入 `BUS-OFF` 状态**：检查 ① `CANH` / `CANL` 是否接反；② 两端波特率是否严格一致；③ 总线两端是否接入 120 Ω 终端电阻。
