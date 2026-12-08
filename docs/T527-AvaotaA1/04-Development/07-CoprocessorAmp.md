---
sidebar_position: 7
sidebar_label: A55 + E906 异构示例
---

import { AmpHeteroDiagram } from '@site/src/components/T527HardwareDiagrams';

# A55 + E906 RISC-V 异构示例（AMP）

**T527-AvaotaA1** 采用 **8× Cortex-A55（Linux）+ 玄铁 XuanTie E906 RISC-V（FreeRTOS，200 MHz）** 异构多核架构（AMP，非对称多处理）。A55 主核负责 Linux 系统、网络、图形界面与 AI/视频业务，E906 小核独立运行 FreeRTOS 负责微秒级硬实时控制与外设采样，双核通过片内 **Linux `remoteproc` + VirtIO/RPMsg + `sunxi-msgbox` 邮箱中断** 通信。

| 核间分工 | Cortex-A55（Linux 5.15） | XuanTie E906（FreeRTOS，200 MHz） |
| --- | --- | --- |
| **核心优势** | 生态完善、网络/图形/存储/AI 算力强 | 微秒级硬实时响应、无 Linux 调度抖动、启动快 |
| **交互方式** | Linux Shell（`#`）+ `/usr/bin/amp_shell` | FreeRTOS `msh >` 终端（经 RPMsg 转发） |
| **典型任务** | X11 桌面、4K 编解码、NPU 推理、网络上云 | 周期采样（SPI/I2C/ADC）、PWM/电机控制、紧急 IO 保护 |

<AmpHeteroDiagram />

出厂默认镜像已内置 E906 固件 `/lib/firmware/amp_rv0.bin` 与 `/usr/bin/amp_shell`，开机即可直接验证。

---

## 第 1 步：启动 E906 小核并确认 RPMsg 节点

在开发板 Linux 终端查看已注册的 `remoteproc` 节点（T527 上 **`remoteproc1` 为 E906 RISC-V 小核**；`remoteproc0` 对应 HiFi4 DSP，公开 SDK 不含商业编译器，详见 [版本与勘误](../Hardware/ReleaseNotesAndErrata)，此处只启动 `remoteproc1`）：

```bash
for r in /sys/class/remoteproc/remoteproc*; do
  echo "$(basename "$r"): name=$(cat "$r/name") state=$(cat "$r/state") fw=$(cat "$r/firmware")"
done
```

预期输出：

```text
remoteproc0: name=dsp0_rproc state=offline fw=amp_dsp0.bin
remoteproc1: name=e906_rproc state=offline fw=amp_rv0.bin
```

启动 E906（`remoteproc1`）并确认 RPMsg 控制设备已就绪：

```bash
echo amp_rv0.bin > /sys/class/remoteproc/remoteproc1/firmware
echo start > /sys/class/remoteproc/remoteproc1/state
ls -l /dev/rpmsg*
```

启动成功后，`remoteproc1/state` 变为 `running`，内核自动创建控制节点：

```text
crw-------    1 root     root      237,   0 /dev/rpmsg_ctrl-e906_rproc@7130000
```

查看内核启动日志可确认 RPMsg 通道与心跳服务均已上线：

```bash
dmesg | grep -iE "e906|remoteproc1|rpmsg" | tail -n 10
```

```text
remoteproc remoteproc1: Booting fw image amp_rv0.bin, size 2046396
virtio_rpmsg_bus virtio0: rpmsg host is online
remoteproc remoteproc1: remote processor e906_rproc is now up
virtio_rpmsg_bus virtio0: creating channel sunxi,rpmsg_ctrl addr 0x400
virtio_rpmsg_bus virtio0: creating channel sunxi,rpmsg_heartbeat addr 0x401
```

---

## 第 2 步：通过 `amp_shell` 进入 E906 实时终端

使用 `-d` 指定 E906 的 RPMsg 控制设备进入 FreeRTOS 交互终端：

```bash
amp_shell -d /dev/rpmsg_ctrl-e906_rproc@7130000
```

连接成功后显示 `msh >` 提示符，可输入 E906 侧命令（如 `help`、`free`、`ts`、`list_irq`、`rpmsg_test`）：

```text
Success Create /dev/rpmsg1
=============================
          AMP Shell
============================
msh > free
Total Heap Size :   314540 Bytes    (  307 KB)
           Free :   145984 Bytes    (  142 KB)
       Min Free :    93712 Bytes    (   91 KB)

msh > ts
Name		State	Pri	HWM	Idx	StkCur		StkBot
rpmsg1-console                 	X	15	3596	15	0x40024250	0x4001fda0
IDLE                           	R	0	891	2	0x40005080	0x400041c0
Tmr Svc                        	B	31	1907	3	0x40007070	0x400051d0
ctrldev                        	B	6	3847	8	0x4001fba0	0x4001bd90
CLI                            	B	18	3696	5	0x40012bb0	0x4000f1f0
vring-ipi                      	B	16	8036	7	0x4001b290	0x40013440
```

退出 `amp_shell` 请在 `msh >` 下输入 **`amp_exit`**（正常销毁 `/dev/rpmsg1` 端点并恢复终端，切勿按 `Ctrl+Z` 挂起）；如需停止 E906 小核：

```bash
echo stop > /sys/class/remoteproc/remoteproc1/state
```

---

## 第 3 步：新增自定义 E906 命令与重新编译固件

在 SDK 源码中，E906 FreeRTOS 工程位于 `rtos/lichee/rtos/projects/t527_e906/demo/`（入口文件 `src/main.c`）。可通过 `FINSH_FUNCTION_EXPORT_CMD` 注册自定义实时命令：

```c
#include <stdio.h>
#include <console.h>

static int cmd_e906_ping(int argc, char **argv)
{
    (void)argc;
    (void)argv;
    printf("T527-AvaotaA1 E906 RTOS OK!\r\n");
    return 0;
}

FINSH_FUNCTION_EXPORT_CMD(cmd_e906_ping, e906_ping, test custom E906 command);
```

在 Ubuntu 24.04 编译主机上编译 E906 固件：

```bash
cd ~/t527_sdk/T527_Tina5.0_SDK/rtos
source envsetup.sh
lunch_rtos t527_e906_demo     # 选择 E906 演示工程
mrtos menuconfig              # 按需配置 RPMsg / GPIO / PWM / TWI 等驱动
mrtos -j$(nproc)              # 编译输出 lichee/rtos/build/t527_e906_demo/img/rt_system.elf
```

部署新固件到开发板有两种方式：
- **调试热更新**：先在板端 `echo stop > /sys/class/remoteproc/remoteproc1/state`，用 `adb push rt_system.elf /lib/firmware/amp_rv0.bin` 覆盖后重新 `echo start`；
- **打包进系统镜像**：覆盖到 `$T527_SDK/device/config/chips/t527/configs/demo_linux_aiot/bin/amp_rv0.bin`，再在 SDK 根目录执行 `./build.sh buildroot_rootfs && ./build.sh pack`。
