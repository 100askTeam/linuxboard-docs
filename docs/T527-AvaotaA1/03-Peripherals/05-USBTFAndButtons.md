---
sidebar_position: 5
sidebar_label: USB / TF 与按键风扇
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';

# USB 3.0、TF 卡、按键与散热风扇

本页介绍前侧双层 **USB 3.0 / 2.0 Host (`USB2`)**、背面 **MicroSD / TF 卡座 (`SIM1`)**、三颗系统物理按键（`ON` / `RESET` / `FEL`）以及 **5V 散热风扇接口 (`CN4`)** 的硬件定义与验证步骤。

---

## 1. 双层 USB 3.0 + USB 2.0 Host (`USB2`)

前侧 `USB2` 为双层直立 Type-A 母座，分别由 T527 的 **USB2（5 Gbps SuperSpeed USB 3.0）** 与 **USB1（480 Mbps High-Speed USB 2.0）** 控制器驱动。

<T527Step3DScene step="periph-usb-host" />

插入 USB 3.0 U 盘或外置固态硬盘盒后，验证速率协商与读写性能：

```bash
# 查看 USB 拓扑与协商速率（5000M 表示成功协商为 USB 3.0 SuperSpeed）
lsusb -t

# 查看新增块设备（例如 /dev/sda1）并挂载
lsblk
mkdir -p /mnt/usb
mount /dev/sda1 /mnt/usb

# 测试大文件连续写入与读取速度
dd if=/dev/zero of=/mnt/usb/test.bin bs=4M count=64 oflag=direct
dd if=/mnt/usb/test.bin of=/dev/null bs=4M iflag=direct
rm -f /mnt/usb/test.bin && umount /mnt/usb
```

---

## 2. 背面 MicroSD / TF 卡座 (`SIM1`)

背面右上角 `SIM1`（丝印 **`TFCard/JTAG`**）支持 SD 3.0 协议，挂载于 `SDC0`（`PF0–PF5` 数据时钟 + `PF6` 插卡检测，`CLDO3` 3.3V 供电）。

<T527Step3DScene step="periph-tf" />

热插拔数据 TF 卡后的检测与挂载命令：

```bash
# 查看内核热插拔识别日志
dmesg | grep -i "mmc" | tail -n 12

# 确认 TF 卡块设备（以板载 eMMC 为主系统时，TF 卡通常为 mmcblk1 或 mmcblk0）
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT
```

---

## 3. 系统物理按键（`ON` / `RESET` / `FEL`）与 5V 风扇口 (`CN4`)

开发板中左侧纵向排列三颗轻触按键，紧邻 `FEL` 键左侧设有 2-Pin 1.25 mm 散热风扇座 **`CN4`**：

| 位号与丝印 | 连接引脚 | 功能说明 |
| --- | --- | --- |
| **`PWR1` (`ON`)** | `U4 AXP717B` `PWRON` | 关机状态短按开机；开机状态短按可上报电源键事件，长按约 6–8 秒强制断电 |
| **`RESET1` (`RESET`)** | `U14 T527` `RESET` (`AJ11`) | 硬件全局复位，用于死机重启或配合 `FEL` 键触发线刷 |
| **`FEL1` (`FEL`)** | `U14 T527` `FEL` (`F16`) | 按住不放再上电/短按 `RESET` 强制进入全志 USB FEL 刷机模式 |
| **`CN4` (`FAN`)** | Pin 1 `GND` / Pin 2 `5V` | MX1.25 2-Pin 5V 散热风扇座（注意区分右侧边缘同外观的 `CN3` CAN 座） |

### 实时监控 SoC 核心温度

长时间运行 8 核编译、4K 视频解码或 NPU 推理时，可通过 `thermal_zone` 实时查看全志 T527 结温并按需开启散热片与 5V 风扇：

```bash
# 读取各温区温度（单位：毫摄氏度，除以 1000 即为 ℃）
paste /sys/class/thermal/thermal_zone*/type /sys/class/thermal/thermal_zone*/temp
```
