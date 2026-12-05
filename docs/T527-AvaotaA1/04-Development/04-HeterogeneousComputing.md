---
sidebar_position: 4
sidebar_label: GPU / NPU 与 4K 编解码
---

import {
  T527ComputeBenchmarks,
  T527MediaPipelineDiagram,
} from '@site/src/components/T527Benchmarks';

# GPU、NPU、4K 视频编解码与异构算力指南

基于 **T527 Tina Linux 5.0 AIoT** 出厂默认固件（Linux 5.15.147 / Buildroot 2022.05），**T527-AvaotaA1** 可完整调用芯片内部的 **8× Cortex-A55、Mali-G57 GPU、2 TOPS VIP9000 NPU、CedarX 4K 视频编解码引擎（VPU）、XuanTie E906 RISC-V 实时核与 HiFi4 DSP**。

本页汇总全部硬件加速单元的**实机压测可视化数据**与**可复现测试步骤**。

---

## 1. 异构算力实机基准数据看板

<T527ComputeBenchmarks />

<T527MediaPipelineDiagram />

### 异构计算单元总览

| 计算单元 | 硬件架构与频率 | Tina Linux 5.0 驱动与关键节点 | 实测能力与适用场景 |
| --- | --- | --- | --- |
| **主控应用核 (CPUX)** | 8× Arm Cortex-A55 @ 1.8 GHz | Linux 5.15.147 aarch64 | 系统调度、双千兆网关、业务逻辑 |
| **图形处理器 (GPU)** | **Mali-G57 MC01** | `CONFIG_AW_DRM_PANFROST=y` · `/dev/dri/renderD128` · Mesa 22.2.2 | OpenGL ES 3.1 硬件渲染（`glmark2-es2` 峰值 **507 FPS**） |
| **AI 加速器 (NPU)** | **芯原 VIP9000** · **2 TOPS** @ **696 MHz** | `vipcore.ko`（开机自载）· `/dev/vipcore` · `libVIPlite.so` | YOLOv3 **45.5 ms**、人脸 5 关键点检测，CPU 占用 < 11% |
| **视频引擎 (VPU)** | **CedarX Video Engine** | `/dev/cedar_dev` · `gst-omx`（`omxh264dec` / `omxhevcvideodec`）· `demoVencoder` | **4K H.265 61.3 FPS / H.264 48.5 FPS 硬解**，**4K/1080p H.264 硬编** |
| **实时协处理器 (MCU)** | **XuanTie E906 RISC-V** @ 200 MHz | `e906_rproc@7130000` · `/lib/firmware/amp_rv0.bin` | 硬实时 IO 采集、运动控制、低功耗常驻唤醒 |
| **音频 DSP** | **Cadence HiFi4 DSP** @ 600 MHz | `dsp0_rproc@0` · `rpbuf_controller0` · `/lib/firmware/amp_dsp0.bin` | 语音降噪、回声消除 (AEC)、端侧唤醒 (KWS) |

---

## 2. Mali-G57 GPU 硬件渲染测试

### 第 1 步：确认 Panfrost 硬件 DRM 渲染节点就绪

```bash
# 确认 GPU 渲染节点 /dev/dri/card0 与 /dev/dri/renderD128 已注册
ls -la /dev/dri/ /dev/dri/by-path/
```

正常应看到 `platform-1800000.gpu-card -> ../card0` 与 `platform-1800000.gpu-render -> ../renderD128`。

### 第 2 步：在 X11 桌面运行 `glmark2-es2` 基准测试

```bash
# 运行 7 个代表性 OpenGL ES 3.1 渲染场景（每个场景持续 2 秒）
DISPLAY=:0 glmark2-es2 \
  -b build:duration=2 \
  -b texture:duration=2 \
  -b shading:duration=2 \
  -b bump:duration=2 \
  -b effect2d:duration=2 \
  -b pulsar:duration=2 \
  -b ideas:duration=2
```

> **实测核对要点**：输出开头应显示 `GL_VENDOR: Panfrost`、`GL_RENDERER: Mali-G57 (Panfrost)`、`GL_VERSION: OpenGL ES 3.1 Mesa 22.2.2`（确认走真硬件 GPU 渲染而非软件 `llvmpipe`）。7 场景实测综合得分 **417**（`effect2d` **507 FPS**、`bump` **478 FPS**、`texture` **431 FPS**），期间 8 核 CPU 总占用仅 **10.9%**。

---

## 3. 2 TOPS AI NPU（VIP9000）模型推理测试

出厂默认固件已在开机阶段自动加载 `vipcore.ko`（`/dev/vipcore`、IRQ 111、工作频率 **696 MHz / VF3**），并预装 `libVIPlite.so`、`libVIPuser.so` 与示例程序 **`/usr/bin/npu_detect_test`**（YOLOv3）和 **`/usr/bin/npu_detect_face`**（人脸与 5 关键点检测）。

### 第 1 步：检查 NPU 驱动与设备节点

```bash
lsmod | grep vipcore
ls -l /dev/vipcore
dmesg | grep -iE "vipcore|npu" | head -n 12
```

### 第 2 步：推送 SDK 预编译 `.nb` 模型并执行实机推理

测试模型与示例图片位于 Tina 5.0 SDK 的 `buildroot/package/auto/sdk_demo/` 目录，可通过 ADB 推送到开发板 `/tmp/npu_test/` 后直接运行：

```bash
# 在电脑主机端执行（推送 YOLOv3 与人脸检测模型及测试输入）
adb shell "mkdir -p /tmp/npu_test"
adb push buildroot/package/auto/sdk_demo/npu_detect_test/4.0.0_Beta.nb /tmp/npu_test/
adb push buildroot/package/auto/sdk_demo/npu_detect_test/bus_640x384.yuv /tmp/npu_test/
adb push buildroot/package/auto/sdk_demo/npu_detect_face_test/face_det_v4.0.0_T527.nb /tmp/npu_test/
adb push buildroot/package/auto/sdk_demo/npu_detect_face_test/face.jpg /tmp/npu_test/
```

```bash
# 在开发板端执行 ①：YOLOv3 目标检测（640×384 YUV 输入）
/usr/bin/npu_detect_test /tmp/npu_test/4.0.0_Beta.nb /tmp/npu_test/bus_640x384.yuv

# 在开发板端执行 ②：人脸检测 + 5 关键点（480×480 RGB 输入）
/usr/bin/npu_detect_face /tmp/npu_test/face_det_v4.0.0_T527.nb /tmp/npu_test/face.jpg
```

**实测典型输出摘要**：
- `npu_detect_test`：`VIPLite driver software version 1.13.0.0-AW-2023-10-19`，检出 `Num: 3`（置信度 `0.500 / 0.467 / 0.424`），5 轮端到端均值 **45.5 ms**（最小 **44.4 ms**），CPU 占用 **9.4%**。
- `npu_detect_face`：分配 `memory pool size=2075392byte`，稳定检出 3 张人脸及其 5 组关键点（置信度 `0.820 / 0.820 / 0.787`），含 JPEG 软解与缩放在内 5 轮均值 **152.8 ms**，CPU 占用 **10.3%**。
- **自定义模型部署**：使用全志 NPU 工具链（Acuity / VIP Lite SDK，见 [资料下载中心](../Resources/Downloads) 网盘 `全志公版资料/`）将 ONNX / TFLite 模型离线量化编译为 `.nb` 文件即可直接部署。

---

## 4. 4K 视频硬件解码、实屏播放与硬件编码测试

系统通过 **`/dev/cedar_dev`**（全志 CedarX Video Engine）与 **GStreamer 1.0 OpenMAX 插件**（`omxh264dec`、`omxhevcvideodec`、`omxvp9videodec`、`omxmjpegvideodec`、`omxh264videoenc`）以及原生 **`demoVencoder` / `tplayerdemo`** 提供硬件视频编解码能力。

### 第 1 步：确认 VPU 节点与 GStreamer 硬件插件

```bash
ls -l /dev/cedar_dev /dev/dma_heap/
gst-inspect-1.0 | grep -E "omx|xvimagesink"
```

### 第 2 步：4K / 1080p 硬件解码极限吞吐测试（无渲染开销）

若需自制标准测试片源，可在主机使用 `ffmpeg` 生成 4 秒 3840×2160 @ 30fps 测试视频并通过 `adb push` 传入 `/tmp/`：

```bash
# 主机端生成 4K H.264 与 4K H.265 测试视频（120 帧）
ffmpeg -y -f lavfi -i "testsrc2=size=3840x2160:rate=30:duration=4" \
  -c:v libx264 -preset ultrafast -pix_fmt yuv420p -b:v 12M test_4k_h264.mp4
ffmpeg -y -f lavfi -i "testsrc2=size=3840x2160:rate=30:duration=4" \
  -c:v libx265 -preset ultrafast -pix_fmt yuv420p -b:v 8M test_4k_h265.mp4
```

在开发板端运行纯硬件解码吞吐测试（`fakesink sync=false` 解除 30fps 限速）：

```bash
# 4K H.265 (HEVC) 硬件解码（实测 120 帧 1.956s ≈ 61.3 FPS，CPU 2.1%）
gst-launch-1.0 filesrc location=/tmp/test_4k_h265.mp4 \
  ! qtdemux ! h265parse ! omxhevcvideodec ! fakesink sync=false

# 4K H.264 硬件解码（实测 120 帧 2.472s ≈ 48.5 FPS，CPU 2.2%）
gst-launch-1.0 filesrc location=/tmp/test_4k_h264.mp4 \
  ! qtdemux ! h264parse ! omxh264dec ! fakesink sync=false
```

### 第 3 步：4K 硬件解码 + X11 桌面实屏流畅播放

接入 HDMI 2.0 或 DisplayPort 显示器后，直接将硬解输出送入 `xvimagesink` 在 Xorg 桌面实屏播放：

```bash
# 4K H.265 硬件解码实屏播放（实测锁定 29.7 FPS 流畅播完，CPU 9.6%）
DISPLAY=:0 gst-launch-1.0 filesrc location=/tmp/test_4k_h265.mp4 \
  ! qtdemux ! h265parse ! omxhevcvideodec ! xvimagesink

# 4K H.264 硬件解码实屏播放（实测 35.0 FPS 流畅播完，CPU 11.4%）
DISPLAY=:0 gst-launch-1.0 filesrc location=/tmp/test_4k_h264.mp4 \
  ! qtdemux ! h264parse ! omxh264dec ! xvimagesink

# 亦可直接使用 Tina 内置 TPlayer 工具验证本地视频硬解播放
tplayerdemo /tmp/test_4k_h264.mp4
```

### 第 4 步：1080p / 4K H.264 硬件编码测试（`demoVencoder`）

使用全志 CedarX 硬件编码工具 `demoVencoder`（`-f 0` 表示 H.264 硬编，`-f 1` 表示 JPEG 硬编）将原始 YUV420P 帧编码为标准 H.264 码流：

```bash
# 1080p H.264 硬件编码（10 帧，6 Mbps，实测 0.163s ≈ 61.2 FPS，CPU 6.2%）
/usr/bin/demoVencoder \
  -i /tmp/test_1080p_10f.yuv -o /tmp/enc_1080p.h264 \
  -f 0 -s 1920x1080 -d 1920x1080 -n 10 -b 6000

# 4K H.264 硬件编码（5 帧，12 Mbps，实测 0.286s 含 60MB 读盘 ≈ 17.5 FPS，CPU 6.2%）
/usr/bin/demoVencoder \
  -i /tmp/test_4k_5f.yuv -o /tmp/enc_4k.h264 \
  -f 0 -s 3840x2160 -d 3840x2160 -n 5 -b 12000

# 校验生成的 H.264 裸码流格式
gst-typefind-1.0 /tmp/enc_4k.h264
```

:::info 硬件规格与 CMA 内存提示
- **编码格式边界**：全志 T527 硬件视频编码器支持 **H.264（最高 4K）与 JPEG 硬件编码**；**H.265 / VP9 仅支持硬件解码**（不含 H.265 硬件编码，对应 GStreamer 仅提供 `omxh264videoenc`），实测表现与芯片手册规格一致。
- **CMA 内存配置**：默认固件内核参数为 `cma=64M`，单路 4K 硬解 / 硬编运行稳定（空闲 CMA > 60 MB）；如需**多路 4K 并发解码**或加载超大 NPU 模型，可在 `device/config/chips/t527/configs/demo_linux_aiot/buildroot/env.cfg` 中将 `cma` 调整为 `128M` 或 `256M` 后重打包。
:::

---

## 5. XuanTie E906 RISC-V 与 HiFi4 DSP 协处理器

### ① XuanTie E906 RISC-V 实时核（200 MHz）

- **固件与分区**：内核已开启 `CONFIG_AW_REMOTEPROC_E906_BOOT=y`、`CONFIG_AW_RPMSG_CTRL=y` 与 `CONFIG_AW_RPMSG_HEARTBEAT=y`；设备树节点 **`e906_rproc@7130000`** 对应 `/lib/firmware/amp_rv0.bin`。源码位于 `rtos/board/t527_e906/demo/`，在 SDK 根目录执行 `./build.sh rtos` 即可重编。
- **独立调试串口**：协处理器串口 **`PM0` (`DSP-UART-TX`) / `PM1` (`DSP-UART-RX`)** 已引出至正面 40-Pin 排针 **`H1` 的 Pin 37 与 Pin 40**（3.3V 电平）。

### ② HiFi4 DSP（600 MHz）

- **固件与核间通信**：设备树已启用 **`dsp0_rproc@0`**（600 MHz）与共享内存通道 **`rpbuf_controller0`**，对应 `/lib/firmware/amp_dsp0.bin`，源码位于 `rtos/lichee/dsp/`（`./build.sh dsp` 单独编译）。
- **Linux 侧通过 `remoteproc` 观测与启停**：

```bash
# 查看已注册的 remoteproc 协处理器状态
for r in /sys/class/remoteproc/remoteproc*; do
  echo "$(basename "$r"): name=$(cat "$r/name") state=$(cat "$r/state") fw=$(cat "$r/firmware")"
done
```

---

## 6. 公版资料与技术支持

- **公版芯片手册与 NPU / E906 / DSP 开发指南**：前往 [资料下载中心](../Resources/Downloads) 下载百度网盘中的 **`全志公版资料/`** 目录。
- **开发答疑与经验交流**：欢迎前往 [100ASK 全志技术社区](https://forums.100ask.net/c/aw/15) 发帖交流，提问时建议附上 `uname -a` 与关键 `dmesg` 日志片段以便快速定位。
