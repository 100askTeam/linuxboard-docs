---
sidebar_position: 7
sidebar_label: E906 与 HiFi4 协处理器
---

import {
  T527ComputeBenchmarks,
  T527MediaPipelineDiagram,
} from '@site/src/components/T527Benchmarks';

# E906 RISC-V、HiFi4 DSP 与全芯片异构总览

除了 8× Cortex-A55、**Mali-G57 GPU**、**VIP9000 NPU** 与 **CedarX VPU**，全志 T527 还带有两颗独立协处理器：**平头哥 XuanTie E906 RISC-V (200 MHz)** 与 **Cadence HiFi4 DSP (600 MHz)**。

- 图形渲染与 GLSL 开发请参阅：[Mali-G57 GPU 开发](./GpuDevelopment)
- AI 模型量化与 VIPLite / AWNN 开发请参阅：[VIP9000 NPU 开发](./NpuDevelopment)
- 4K 硬解、视频演示与 `libvencoder` 编码请参阅：[4K 视频编解码开发](./VideoCodecDevelopment)

<T527MediaPipelineDiagram />

---

## 1. XuanTie E906 RISC-V 实时核（200 MHz）

T527 片内 **XuanTie E906** 独立运行 FreeRTOS / RT-Thread，通过 **Linux `remoteproc` + RPMsg（`sunxi-msgbox` 邮箱中断 + 共享保留内存）** 与主核通信，适合处理微秒级 PWM、编码器采样以及对延迟敏感的 CAN/串口控制任务。

### SDK 工程路径与编译

在 `T527_Tina5.0_SDK` 源码中，E906 RTOS 工程位于 `rtos/lichee/rtos/projects/t527_e906/`：

```bash
cd ~/t527_sdk/T527_Tina5.0_SDK/rtos
source envsetup.sh
lunch_rtos t527_e906_demo     # 选择 E906 默认演示工程
mrtos menuconfig              # 按需勾选 RPMsg / GPIO / PWM / UART 外设驱动
mrtos -j$(nproc)              # 编译生成 amp_rv0.bin 固件
```

### 在 Linux 主核动态启停与加载固件

将编译好的 E906 固件放置到板端 `/lib/firmware/` 后，通过标准 Linux `remoteproc` 接口控制启停：

```bash
# 1. 查看已注册的 remoteproc 节点与当前运行状态
for r in /sys/class/remoteproc/remoteproc*; do
  echo "$(basename "$r"): name=$(cat "$r/name") state=$(cat "$r/state")"
done

# 2. 切换并启动 E906 固件（设备树开启 E906 remoteproc 节点后生效）
echo amp_rv0.bin > /sys/class/remoteproc/remoteproc0/firmware
echo start > /sys/class/remoteproc/remoteproc0/state

# 3. 核对 RPMsg 通信设备节点（默认创建 /dev/rpmsg_ctrl0）
ls -l /dev/rpmsg*
```

---

## 2. HiFi4 DSP 音频协处理器（600 MHz）

T527 内置 **Cadence Tensilica HiFi4 DSP**（最高 600 MHz），可用于运行 **多麦波束成形（Beamforming）、回声消除（AEC）、降噪（NS）与本地关键词唤醒（KWS）** 等音频前端算法，降低 A55 主核在常驻语音场景下的负载。

- **开发工具链**：基于 Xtensa Xplorer /全志 Tina5.0 DSP RTOS 工程编译固件（需在全志开发者平台申请 DSP SDK 授权包）；
- **核间交互方式**：与 E906 一致，通过 `remoteproc` 加载 DSP 固件镜像，借助 `rpmsg_audio` / 共享环形缓冲向 Linux ALSA 传递降噪后的 PCM 音频流。

```bash
# 查看板端 DSP 调试与控制节点（启用 DSP 节点时可见）
ls -l /dev/dsp* /sys/class/remoteproc/ 2>/dev/null
```

---

## 3. 全芯片异构基准与无风扇满载温控总览

下方汇总了 **T527-AvaotaA1** 在室温无主动散热风扇条件下，连续跑完 GPU、NPU 与 4K 视频编解码压力测试后的全项指标与 6 温区实测温度（均低于 **50 ℃**）：

<T527ComputeBenchmarks />

---

## 4. 全志 T527 官方异构开发文档索引

| 方向 | 官方文档与入口 |
| --- | --- |
| **Tina 5.0 异构与 NPU 文档** | https://docs.aw-ol.com/t527/ |
| **全志在线开发者论坛** | https://bbs.aw-ol.com/ |
| **100ask 技术支持社区** | https://forums.100ask.net/ |
| **板卡 SDK 与默认镜像下载** | [固件、SDK 与原理图](../Resources/Downloads) |
