---
sidebar_position: 5
sidebar_label: VIP9000 NPU 推理示例
---

import { T527NpuBenchmarkCard } from '@site/src/components/T527Benchmarks';

# VIP9000 NPU AI 推理示例与实测

**T527-AvaotaA1** 搭载全志 **2 TOPS (INT8) VeriSilicon VIP9000 NPU**，出厂固件开机自动加载 `vipcore.ko`（`/dev/vipcore`，工作频率 **696 MHz / VF3**），用户空间同时预置两套 C 开发接口：

- **VIPLite 原生接口 (`vip_lite.h` / `libVIPlite.so`)**：直接对接 Acuity Toolkit 导出的任意 `.nb` 量化模型，**推荐用于自定义模型开发**（MobileNet、YOLOv5/v8、语义分割、语音关键词等均通用）；
- **AWNN 封装库 (`awnn_lib.h` / `libsdk_awnn.so`)**：全志基于 VIPLite 做的轻量封装，适合直接复用 SDK 里的 YOLOv3 与人脸 5 关键点检测示例。

<T527NpuBenchmarkCard />

---

## 1. 核对板端 NPU 驱动与频率

```bash
# 1. 确认 vipcore 驱动模块与设备节点就绪
lsmod | grep vipcore
ls -l /dev/vipcore

# 2. 查看 NPU 实时运行频率（实测 696000000 Hz = 696 MHz / VF3）
cat /sys/kernel/debug/clk/npu/clk_rate 2>/dev/null || dmesg | grep -i vipcore | tail -n 10

# 3. 确认用户态 VIPLite 与 AWNN 运行库
ls -l /usr/lib/libVIPlite.so /usr/lib/libVIPuser.so /usr/lib/libsdk_awnn.so
```

---

## 2. 将自有模型转换为 T527 `.nb` 量化模型

VIP9000 NPU 硬件不直接解析 `.onnx` / `.pt`，需在 Ubuntu PC 上通过 **全志 NPU 转换工具链（Acuity Toolkit / Pegasus）** 完成“导入 → 量化校准 → 导出 `.nb`”三步（典型流程参考）：

```bash
# 1. 导入 ONNX（或 TFLite / Caffe）模型为中间表示
pegasus import onnx \
  --model my_model.onnx \
  --output-model my_model.json \
  --output-data my_model.data

# 2. 准备 20~100 张代表性校准图片列表 dataset.txt，执行 INT8 非对称量化
pegasus quantize \
  --model my_model.json \
  --model-data my_model.data \
  --quantizer asymmetric_affine \
  --qtype uint8 \
  --source-file dataset.txt \
  --model-quantize my_model_uint8.quantize

# 3. 导出面向 T527 (VIP9000) 的 NBG 二进制模型文件 (.nb)
pegasus export ovxlib \
  --model my_model.json \
  --model-data my_model.data \
  --model-quantize my_model_uint8.quantize \
  --pack-nbg-unify \
  --optimize VIP9000NANOSI_PLUS_PID0X10000016 \
  --viv-sdk "$ACUITY_PATH/vcmdtools" \
  --output-path ./export_nbg/
# 产出文件：./export_nbg/network_binary.nb
```

> **提示**：SDK 源码目录 `platform/allwinner/vision/ai-sdk/tests/` 与 `buildroot/package/auto/sdk_demo/` 中已预置 `MobileNet_V2`、`yolov5s-sim-640`、`4.0.0_Beta.nb`（YOLOv3）、`face_det_v4.0.0_T527.nb` 等现成 `.nb` 模型，可直接用于下方 C Demo 实板验证。

---

## 3. 方案 A（推荐）：通用 VIPLite C 推理模板 (`t527_viplite_demo.c`)

以下 C 程序直接调用 `vip_lite.h` 与 `libVIPlite.so`，**无需针对特定模型硬编码张量尺寸**——可加载任意 `.nb` 文件，自动查询输入/输出张量维度与量化参数、分配 NPU DMA 缓冲、预热并循环执行 `vip_run_network()` 统计纯 NPU 硬件推理帧率。

### 第 1 步：编写源码 `t527_viplite_demo.c`

<details>
<summary>点击展开完整源码：<code>t527_viplite_demo.c</code>（VIPLite 通用 .nb 推理模板）</summary>

```bash
mkdir -p ~/t527_apps/npu_demo && cd ~/t527_apps/npu_demo

cat << 'EOF' > t527_viplite_demo.c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include "vip_lite.h"

static double now_ms(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec * 1000.0 + ts.tv_nsec * 1e-6;
}

static size_t fmt_bytes(vip_enum fmt) {
    switch (fmt) {
        case VIP_BUFFER_FORMAT_UINT8:
        case VIP_BUFFER_FORMAT_INT8:
        case VIP_BUFFER_FORMAT_CHAR:   return 1;
        case VIP_BUFFER_FORMAT_FP16:
        case VIP_BUFFER_FORMAT_BFP16:
        case VIP_BUFFER_FORMAT_UINT16:
        case VIP_BUFFER_FORMAT_INT16:  return 2;
        case VIP_BUFFER_FORMAT_FP32:
        case VIP_BUFFER_FORMAT_INT32:
        case VIP_BUFFER_FORMAT_UINT32: return 4;
        default: return 1;
    }
}

static void fill_param(vip_network net, int is_input, vip_uint32_t idx,
                       vip_buffer_create_params_t *p, size_t *out_bytes) {
    memset(p, 0, sizeof(*p));
    p->memory_type = VIP_BUFFER_MEMORY_TYPE_DEFAULT;
    if (is_input) {
        vip_query_input(net, idx, VIP_BUFFER_PROP_DATA_FORMAT, &p->data_format);
        vip_query_input(net, idx, VIP_BUFFER_PROP_NUM_OF_DIMENSION, &p->num_of_dims);
        vip_query_input(net, idx, VIP_BUFFER_PROP_SIZES_OF_DIMENSION, p->sizes);
        vip_query_input(net, idx, VIP_BUFFER_PROP_QUANT_FORMAT, &p->quant_format);
        if (p->quant_format == VIP_BUFFER_QUANTIZE_DYNAMIC_FIXED_POINT)
            vip_query_input(net, idx, VIP_BUFFER_PROP_FIXED_POINT_POS, &p->quant_data.dfp.fixed_point_pos);
        else if (p->quant_format == VIP_BUFFER_QUANTIZE_TF_ASYMM) {
            vip_query_input(net, idx, VIP_BUFFER_PROP_TF_SCALE, &p->quant_data.affine.scale);
            vip_query_input(net, idx, VIP_BUFFER_PROP_TF_ZERO_POINT, &p->quant_data.affine.zeroPoint);
        }
    } else {
        vip_query_output(net, idx, VIP_BUFFER_PROP_DATA_FORMAT, &p->data_format);
        vip_query_output(net, idx, VIP_BUFFER_PROP_NUM_OF_DIMENSION, &p->num_of_dims);
        vip_query_output(net, idx, VIP_BUFFER_PROP_SIZES_OF_DIMENSION, p->sizes);
        vip_query_output(net, idx, VIP_BUFFER_PROP_QUANT_FORMAT, &p->quant_format);
        if (p->quant_format == VIP_BUFFER_QUANTIZE_DYNAMIC_FIXED_POINT)
            vip_query_output(net, idx, VIP_BUFFER_PROP_FIXED_POINT_POS, &p->quant_data.dfp.fixed_point_pos);
        else if (p->quant_format == VIP_BUFFER_QUANTIZE_TF_ASYMM) {
            vip_query_output(net, idx, VIP_BUFFER_PROP_TF_SCALE, &p->quant_data.affine.scale);
            vip_query_output(net, idx, VIP_BUFFER_PROP_TF_ZERO_POINT, &p->quant_data.affine.zeroPoint);
        }
    }
    size_t elems = 1;
    for (vip_uint32_t d = 0; d < p->num_of_dims; d++) elems *= p->sizes[d];
    *out_bytes = elems * fmt_bytes(p->data_format);
}

int main(int argc, char **argv) {
    if (argc < 2) {
        fprintf(stderr, "Usage: %s <model.nb> [input.bin] [loops]\n", argv[0]);
        return 1;
    }
    const char *nbg_path = argv[1];
    const char *in_path  = (argc > 2 && argv[2][0]) ? argv[2] : NULL;
    int loops            = (argc > 3) ? atoi(argv[3]) : 20;

    if (vip_init() != VIP_SUCCESS) {
        fprintf(stderr, "vip_init failed (请确认 vipcore.ko 已加载)\n");
        return 1;
    }

    vip_uint32_t ver = vip_get_version(), cid = 0, dev_cnt = 0;
    vip_query_hardware(VIP_QUERY_HW_PROP_CID, sizeof(cid), &cid);
    vip_query_hardware(VIP_QUERY_HW_PROP_DEVICE_COUNT, sizeof(dev_cnt), &dev_cnt);
    printf("VIPLite v0x%08x | HW CID=0x%x | Devices=%u\n", ver, cid, dev_cnt);

    vip_network net = NULL;
    if (vip_create_network(nbg_path, 0, VIP_CREATE_NETWORK_FROM_FILE, &net) != VIP_SUCCESS) {
        fprintf(stderr, "vip_create_network(%s) failed\n", nbg_path);
        vip_destroy();
        return 1;
    }

    vip_uint32_t n_in = 0, n_out = 0, mem_pool = 0;
    vip_query_network(net, VIP_NETWORK_PROP_INPUT_COUNT, &n_in);
    vip_query_network(net, VIP_NETWORK_PROP_OUTPUT_COUNT, &n_out);
    vip_query_network(net, VIP_NETWORK_PROP_MEMORY_POOL_SIZE, &mem_pool);
    printf("Model: %s | Inputs=%u, Outputs=%u, Pool=%.2f MB\n",
           nbg_path, n_in, n_out, mem_pool / (1024.0 * 1024.0));

    vip_buffer *in_bufs  = calloc(n_in, sizeof(vip_buffer));
    vip_buffer *out_bufs = calloc(n_out, sizeof(vip_buffer));
    size_t *in_bytes  = calloc(n_in, sizeof(size_t));
    size_t *out_bytes = calloc(n_out, sizeof(size_t));

    FILE *fin = in_path ? fopen(in_path, "rb") : NULL;
    for (vip_uint32_t i = 0; i < n_in; i++) {
        vip_buffer_create_params_t p;
        fill_param(net, 1, i, &p, &in_bytes[i]);
        printf("  Input[%u]: dims=[", i);
        for (vip_uint32_t d = 0; d < p.num_of_dims; d++)
            printf("%u%s", p.sizes[d], d + 1 < p.num_of_dims ? "x" : "");
        printf("] fmt=%d bytes=%zu\n", p.data_format, in_bytes[i]);
        vip_create_buffer(&p, sizeof(p), &in_bufs[i]);
        void *ptr = vip_map_buffer(in_bufs[i]);
        if (ptr) {
            if (fin) {
                size_t got = fread(ptr, 1, in_bytes[i], fin);
                if (got < in_bytes[i]) memset((char *)ptr + got, 0, in_bytes[i] - got);
            } else {
                memset(ptr, 0x80, in_bytes[i]);
            }
            vip_unmap_buffer(in_bufs[i]);
        }
    }
    if (fin) fclose(fin);

    for (vip_uint32_t i = 0; i < n_out; i++) {
        vip_buffer_create_params_t p;
        fill_param(net, 0, i, &p, &out_bytes[i]);
        printf("  Output[%u]: dims=[", i);
        for (vip_uint32_t d = 0; d < p.num_of_dims; d++)
            printf("%u%s", p.sizes[d], d + 1 < p.num_of_dims ? "x" : "");
        printf("] fmt=%d bytes=%zu\n", p.data_format, out_bytes[i]);
        vip_create_buffer(&p, sizeof(p), &out_bufs[i]);
    }

    vip_prepare_network(net);
    for (vip_uint32_t i = 0; i < n_in; i++)  vip_set_input(net, i, in_bufs[i]);
    for (vip_uint32_t i = 0; i < n_out; i++) vip_set_output(net, i, out_bufs[i]);

    /* 预热 1 轮，消除首次指令缓冲映射抖动 */
    vip_run_network(net);

    double t_min = 1e9, t_sum = 0.0;
    for (int k = 0; k < loops; k++) {
        double t0 = now_ms();
        if (vip_run_network(net) != VIP_SUCCESS) {
            fprintf(stderr, "vip_run_network failed at iter %d\n", k);
            break;
        }
        double dt = now_ms() - t0;
        if (dt < t_min) t_min = dt;
        t_sum += dt;
    }
    printf("Pure NPU Inference (%d runs): avg=%.2f ms (%.1f FPS), min=%.2f ms\n",
           loops, t_sum / loops, 1000.0 / (t_sum / loops), t_min);

    /* 在此处通过 vip_map_buffer(out_bufs[i]) 读取输出张量并做反量化/后处理 */
    unsigned char *out0 = (unsigned char *)vip_map_buffer(out_bufs[0]);
    if (out0) {
        printf("Output[0] first 8 bytes:");
        for (int b = 0; b < 8 && (size_t)b < out_bytes[0]; b++) printf(" %02x", out0[b]);
        printf("\n");
        vip_unmap_buffer(out_bufs[0]);
    }

    vip_finish_network(net);
    for (vip_uint32_t i = 0; i < n_in; i++)  vip_destroy_buffer(in_bufs[i]);
    for (vip_uint32_t i = 0; i < n_out; i++) vip_destroy_buffer(out_bufs[i]);
    free(in_bufs); free(out_bufs); free(in_bytes); free(out_bytes);
    vip_destroy_network(net);
    vip_destroy();
    return 0;
}
EOF
```

</details>

### 第 2 步：交叉编译并推送实板运行

复用 [应用交叉编译与部署](./03-HelloWorld.md) 中的 SDK `host/bin` 工具链；由于全志 `ai-sdk` 将 `libVIPlite.so` / `libVIPuser.so` 安装在 `target/usr/lib`（未放入 `sysroot`），编译时额外通过 `-I` 与 `-L"$TGT_LIB"` 指定头文件和库路径：

```bash
export T527_SDK=~/t527_sdk/T527_Tina5.0_SDK
export T527_HOST="$T527_SDK/out/t527/demo_linux_aiot/buildroot/buildroot/host"
export TGT_LIB="$T527_SDK/out/t527/demo_linux_aiot/buildroot/buildroot/target/usr/lib"
export PATH="$T527_HOST/bin:$PATH"

aarch64-none-linux-gnu-gcc -O2 -Wall \
    -I"$T527_SDK/platform/allwinner/vision/ai-sdk/viplite-tina/inc" \
    -L"$TGT_LIB" \
    t527_viplite_demo.c -lVIPlite -lVIPuser -lm -lpthread -o t527_viplite_demo

# 推送可执行文件与 SDK 内置模型到板端
adb push t527_viplite_demo /root/
adb push "$T527_SDK/buildroot/package/auto/sdk_demo/npu_detect_test/4.0.0_Beta.nb" /root/
adb push "$T527_SDK/buildroot/package/auto/sdk_demo/npu_detect_test/bus_640x384.yuv" /root/
adb push "$T527_SDK/platform/allwinner/vision/ai-sdk/tests/MobileNet_V2/network_binary.nb" /root/mobilenet_v2.nb
adb push "$T527_SDK/platform/allwinner/vision/ai-sdk/tests/yolov5s-sim-640/yolov5s-sim-640.nb" /root/

adb shell "chmod +x /root/t527_viplite_demo && /root/t527_viplite_demo /root/4.0.0_Beta.nb /root/bus_640x384.yuv 20"
```

### 第 3 步：板端三模型实测输出

```text
# 1) MobileNetV2 (224x224 RGB, 1.15 MB Pool)
VIPLite v0x00010d00 | HW CID=0x10000016 | Devices=1
Model: mobilenet_v2.nb | Inputs=1, Outputs=1, Pool=1.15 MB
  Input[0]: dims=[3x224x224x1] fmt=2 bytes=150528
  Output[0]: dims=[1001x1] fmt=1 bytes=2002
Pure NPU Inference (30 runs): avg=2.89 ms (345.8 FPS), min=2.75 ms

# 2) YOLOv3 (640x384 YUV, 2.80 MB Pool)
Model: 4.0.0_Beta.nb | Inputs=2, Outputs=2, Pool=2.80 MB
  Input[0]: dims=[640x384x1x1] fmt=2 bytes=245760
  Input[1]: dims=[640x192x1x1] fmt=2 bytes=122880
Pure NPU Inference (20 runs): avg=11.45 ms (87.4 FPS), min=11.34 ms

# 3) YOLOv5s (640x640 RGB, 6.75 MB Pool)
Model: yolov5s-sim-640.nb | Inputs=1, Outputs=4, Pool=6.75 MB
  Input[0]: dims=[640x640x3x1] fmt=2 bytes=1228800
Pure NPU Inference (10 runs): avg=59.56 ms (16.8 FPS), min=59.37 ms
```

:::tip 避免在循环里重复加载模型
实际部署视频流 AI 检测时，在程序初始化阶段调用一次 `vip_create_network()` + `vip_prepare_network()` 即可，逐帧循环中只需更新输入缓冲并调用 `vip_run_network()`。如上实测，常驻加载后 YOLOv3 单帧推理为 **11.45 ms（87.4 FPS）**，比每次重新启动进程的 45.5 ms 快 4 倍。
:::

---

## 4. 方案 B：AWNN 封装库与预置检测 Demo

如果只需要快速集成 YOLOv3 或人脸检测，可直接参考 SDK 源码 `buildroot/package/auto/sdk_demo/npu_detect_test/npu_detect_test.c` 的调用流程：

```c
awnn_init();                                  // 1. 初始化 NPU 运行时
Awnn_Context_t *ctx = awnn_create(nbg_path);  // 2. 加载 .nb 模型
awnn_set_input_buffers(ctx, input_buffers);   // 3. 写入 NV12 / RGB 输入缓冲
awnn_run(ctx);                                // 4. 执行硬件推理
float **outputs = awnn_get_output_buffers(ctx); // 5. 获取已反量化为 float32 的输出
awnn_destroy(ctx); awnn_uninit();             // 6. 释放资源
```

板端已预置编译好的 `npu_detect_test` 与 `npu_detect_face`，推送模型与测试图后可直接运行：

```bash
# YOLOv3 目标检测（640x384 YUV）
npu_detect_test /root/4.0.0_Beta.nb /root/bus_640x384.yuv

# 人脸检测 + 5 关键点（480x480 RGB）
npu_detect_face /root/face_det_v4.0.0_T527.nb /root/face_test.jpg
```
