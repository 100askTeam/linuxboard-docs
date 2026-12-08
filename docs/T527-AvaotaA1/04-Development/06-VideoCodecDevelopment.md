---
sidebar_position: 6
sidebar_label: 4K 视频编解码示例
---

import {
  T527VideoDemoCard,
  T527VpuBenchmarkCard,
} from '@site/src/components/T527Benchmarks';

# 4K 视频硬件编解码示例与实测

**T527-AvaotaA1** 内置全志 **CedarX Video Engine (`/dev/cedar_dev`)** 硬件编解码引擎。命令行快速验证可使用 **GStreamer OpenMAX (`gst-omx`)**，正式 C/C++ 应用推荐直接调用 **CedarX C 接口（`libvdecoder` / `libvencoder`）** 并结合 **DMA-BUF 零拷贝** 渲染，以获得低 CPU 占用与流畅的 4K 画面输出。

| 能力方向 | 硬件支持格式与实测吞吐 | 推荐开发接口 |
| --- | --- | --- |
| **硬件解码** | **H.265 / HEVC**（4K 纯硬解 **71.8 FPS**，零拷贝上屏 **42.9 FPS / CPU 2.5%**）、**H.264 / AVC**、**VP9**、MPEG2/4、MJPEG | `libvdecoder` + Mali-G57 EGL (`EGL_EXT_image_dma_buf_import`) |
| **硬件编码** | **H.264 / AVC**（720p **200.9 FPS** / 1080p **61.2 FPS**）、**JPEG** | `libvencoder` (`vencoder.h`) 或 `demoVencoder` |

:::info 硬件编码格式说明
经板端 `gst-inspect-1.0` 与 CedarX 驱动实测，T527 的 **H.265 (HEVC) 为纯硬件解码**，硬件编码引擎支持 **H.264** 与 **JPEG**（无 H.265 硬件编码器）。
:::

---

## 1. 视频编解码效果演示

下方卡片展示两组样片：第一标签页为本文 `t527_vencoder_demo.c` 在板端调用 `libvencoder` 生成的 720p H.264 硬件编码流（经 `ffmpeg -c:v copy` 封装为 MP4）；第二标签页为 **Jellyfish 4K H.265** 硬件解码样片：

<T527VideoDemoCard />

<T527VpuBenchmarkCard />

---

## 2. 核对板端 VPU 节点与 GStreamer 快速验证

先在开发板终端确认 CedarX 设备节点、DMA-Heap 以及 OpenMAX 插件正常加载：

```bash
# 1. 核对 CedarX 硬件编解码设备节点与 DMA-Heap 缓冲池
ls -l /dev/cedar_dev /dev/dma_heap/

# 2. 核对全志 OpenMAX 硬件解码插件（需看到 omxh264dec 与 omxhevcvideodec）
gst-inspect-1.0 | grep -iE "omx|cedar|xvimage"
```

如需在命令行快速验证某段 `.mp4` 码流能否正常硬解，可使用 `gst-launch-1.0`：

```bash
# 1080p H.264 / H.265 命令行快速预览
DISPLAY=:0 gst-launch-1.0 filesrc location=/root/video_1080p.mp4 \
  ! qtdemux ! h264parse ! omxh264dec ! xvimagesink sync=true

# 4K H.265 纯硬解吞吐测速（不经过 X11 显示拷贝，CPU 约 2%）
gst-launch-1.0 filesrc location=/root/video_4k_h265.mp4 \
  ! qtdemux ! h265parse ! omxhevcvideodec ! fakesink sync=false
```

:::tip 为什么 4K 播放不推荐直接用 `xvimagesink`
X11 桌面下 `xvimagesink` 每帧需要通过 SHM 把 12.5 MB 的 4K YUV 数据拷贝到 Xorg Glamor 纹理，4K 实屏帧率上限被压在约 **29.7 FPS** 且 CPU 占用升至 **9.6%**，容易掉帧。4K 正式播放请直接采用下一节的 **`libvdecoder` DMA-BUF → Mali-G57 EGL 零拷贝**方案。
:::

---

## 3. 实战示例 A：4K 硬件解码与 DMA-BUF 零拷贝上屏 (`t527_hwdec_dmabuf.c`)

下面给出 T527 X11 桌面下推荐的 4K 硬解播放写法：由 **`libvdecoder`** 硬解输出 NV12 DMA-BUF（`pic->nBufFd`），通过 **`EGL_EXT_image_dma_buf_import`** 零拷贝绑定为 OpenGL ES `samplerExternalOES` 纹理交由 Mali-G57 缩放上屏，全程不经过 CPU 拷贝像素。

开发时的三个关键点已直接写在代码中：
- **必须先调用 `AddVDPlugin()`** 注册 `/usr/lib/libawh265.so` / `libawh264.so` 插件，否则 `InitializeVideoDecoder()` 会报不支持该格式；
- **必须延迟归还帧缓存（`hold[3]` 队列）**：`eglSwapBuffers()` 为异步提交，若立即调用 `ReturnPicture()`，Mali-G57 尚未读完就会被 CedarX 覆写，导致画面抖动；
- **不要直接将 `libcedarc` 分配的 DMA-BUF 传给 `sunxi-drm` 图层**：当前内核 `sunxi-drm` 使用 `drm_gem_cma_helper`（要求物理连续 CMA），而 `libcedarc` 默认分配的是 IOMMU 离散内存，经 Mali-G57 EGL 导入是目前最稳定的零拷贝路径（1080p 全屏吞吐 **42.9 FPS**，CPU 仅 **2.5%**，可稳帧播放 4K@30fps）。

### 第 1 步：编写源码 `t527_hwdec_dmabuf.c`

<details>
<summary>点击展开完整源码：<code>t527_hwdec_dmabuf.c</code>（CedarX 4K 硬解 + DMA-BUF 零拷贝上屏）</summary>

```bash
mkdir -p ~/t527_apps/codec_demo && cd ~/t527_apps/codec_demo

cat << 'EOF' > t527_hwdec_dmabuf.c
#define _GNU_SOURCE
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <unistd.h>
#include <pthread.h>
#include <time.h>
#include <X11/Xlib.h>
#include <EGL/egl.h>
#include <EGL/eglext.h>
#include <GLES3/gl31.h>
#include <GLES2/gl2ext.h>
#include <libdrm/drm_fourcc.h>
#include <libcedarc/vdecoder.h>
#include <libcedarc/memoryAdapter.h>

static double now_sec(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec + ts.tv_nsec * 1e-9;
}

static const char *VS_SRC =
    "#version 300 es\n"
    "layout(location = 0) in vec2 aPos;\n"
    "out vec2 vUv;\n"
    "uniform vec2 uUvScale;\n"
    "void main() {\n"
    "    vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5) * uUvScale;\n"
    "    gl_Position = vec4(aPos, 0.0, 1.0);\n"
    "}\n";

static const char *FS_SRC =
    "#version 300 es\n"
    "#extension GL_OES_EGL_image_external_essl3 : require\n"
    "precision mediump float;\n"
    "in vec2 vUv;\n"
    "uniform samplerExternalOES uTex;\n"
    "out vec4 fragColor;\n"
    "void main() { fragColor = texture(uTex, vUv); }\n";

typedef struct {
    VideoDecoder *vdec;
    unsigned char *buf;
    size_t size;
    int is_hevc;
    volatile int feed_done;
    volatile int dec_done;
} DecCtx;

static size_t find_sc(const unsigned char *b, size_t n, size_t p, int *sc_len) {
    for (size_t i = p; i + 3 < n; i++) {
        if (b[i] == 0 && b[i + 1] == 0) {
            if (b[i + 2] == 1) { *sc_len = 3; return i; }
            if (b[i + 2] == 0 && b[i + 3] == 1) { *sc_len = 4; return i; }
        }
    }
    *sc_len = 0;
    return n;
}

static void submit_au(VideoDecoder *vdec, const unsigned char *data, size_t len, int64_t pts) {
    while ((size_t)(VideoStreamBufferSize(vdec, 0) - VideoStreamDataSize(vdec, 0)) < len + 1024 ||
           VideoStreamFrameNum(vdec, 0) >= 24) {
        usleep(500);
    }
    char *pBuf = NULL, *pRing = NULL;
    int bufLen = 0, ringLen = 0;
    if (RequestVideoStreamBuffer(vdec, (int)len, &pBuf, &bufLen, &pRing, &ringLen, 0) != 0)
        return;
    if ((size_t)bufLen >= len) {
        memcpy(pBuf, data, len);
    } else {
        memcpy(pBuf, data, (size_t)bufLen);
        memcpy(pRing, data + bufLen, len - (size_t)bufLen);
    }
    VideoStreamDataInfo info;
    memset(&info, 0, sizeof(info));
    info.pData = pBuf;
    info.nLength = (int)len;
    info.nPts = pts;
    info.bIsFirstPart = 1;
    info.bIsLastPart = 1;
    info.bValid = 1;
    SubmitVideoStreamData(vdec, &info, 0);
}

static void *feed_thread(void *arg) {
    DecCtx *c = (DecCtx *)arg;
    int sc = 0;
    size_t au_start = find_sc(c->buf, c->size, 0, &sc);
    size_t pos = au_start + (size_t)sc;
    int have_vcl = 0;
    int64_t pts = 0;

    while (pos < c->size) {
        int nsc = 0;
        size_t next = find_sc(c->buf, c->size, pos, &nsc);
        int nal = c->is_hevc ? ((c->buf[pos] >> 1) & 0x3f) : (c->buf[pos] & 0x1f);
        if (c->is_hevc ? (nal < 32) : (nal >= 1 && nal <= 5)) have_vcl = 1;
        if (next < c->size) {
            int nnal = c->is_hevc ? ((c->buf[next + nsc] >> 1) & 0x3f) : (c->buf[next + nsc] & 0x1f);
            int boundary = c->is_hevc
                ? (nnal == 32 || nnal == 33 || nnal == 34 || nnal == 35 || nnal < 32)
                : (nnal == 7 || nnal == 8 || nnal == 9 || (nnal >= 1 && nnal <= 5));
            if (have_vcl && boundary) {
                submit_au(c->vdec, c->buf + au_start, next - au_start, pts++);
                au_start = next;
                have_vcl = 0;
            }
        }
        pos = next + (size_t)nsc;
    }
    if (au_start < c->size) submit_au(c->vdec, c->buf + au_start, c->size - au_start, pts);
    c->feed_done = 1;
    return NULL;
}

static void *decode_thread(void *arg) {
    DecCtx *c = (DecCtx *)arg;
    while (1) {
        int eos = c->feed_done ? 1 : 0;
        int ret = DecodeVideoStream(c->vdec, eos, 0, 0, 0);
        if (ret == VDECODE_RESULT_NO_BITSTREAM) {
            if (eos) break;
            usleep(500);
        } else if (ret == VDECODE_RESULT_NO_FRAME_BUFFER) {
            usleep(500);
        } else if (ret < 0) {
            break;
        }
    }
    c->dec_done = 1;
    return NULL;
}

static GLuint make_shader(GLenum type, const char *src) {
    GLuint s = glCreateShader(type);
    glShaderSource(s, 1, &src, NULL);
    glCompileShader(s);
    return s;
}

int main(int argc, char **argv) {
    if (argc < 3) {
        fprintf(stderr, "Usage: %s <video.h265|h264> <h265|h264> [target_fps] [w] [h] [x] [y]\n", argv[0]);
        return 1;
    }
    const char *path = argv[1];
    int is_hevc      = (strcmp(argv[2], "h265") == 0);
    int target_fps   = (argc > 3) ? atoi(argv[3]) : 30; /* 0 = 不限速压测 */
    int win_w        = (argc > 4) ? atoi(argv[4]) : 1920;
    int win_h        = (argc > 5) ? atoi(argv[5]) : 1080;
    int win_x        = (argc > 6) ? atoi(argv[6]) : 0;
    int win_y        = (argc > 7) ? atoi(argv[7]) : 0;

    FILE *fp = fopen(path, "rb");
    if (!fp) { perror("fopen"); return 1; }
    fseek(fp, 0, SEEK_END);
    size_t fsz = (size_t)ftell(fp);
    fseek(fp, 0, SEEK_SET);
    unsigned char *fbuf = (unsigned char *)malloc(fsz);
    if (!fbuf || fread(fbuf, 1, fsz, fp) != fsz) { fprintf(stderr, "read failed\n"); return 1; }
    fclose(fp);

    /* 1. 在指定屏幕坐标 (win_x, win_y) 创建无边框 X11 窗口并初始化 Mali-G57 EGL / GLES 3.0 */
    Display *xdisp = XOpenDisplay(NULL);
    if (!xdisp) { fprintf(stderr, "XOpenDisplay failed (请先导出 DISPLAY=:0)\n"); return 1; }
    int screen = DefaultScreen(xdisp);
    XSetWindowAttributes swa;
    swa.background_pixel = BlackPixel(xdisp, screen);
    swa.override_redirect = True;
    Window win = XCreateWindow(xdisp, RootWindow(xdisp, screen), win_x, win_y,
                               (unsigned int)win_w, (unsigned int)win_h, 0,
                               CopyFromParent, InputOutput, CopyFromParent,
                               CWBackPixel | CWOverrideRedirect, &swa);
    XMapRaised(xdisp, win);
    XSync(xdisp, False);

    EGLDisplay edpy = eglGetDisplay((EGLNativeDisplayType)xdisp);
    eglInitialize(edpy, NULL, NULL);
    EGLint cfg_attr[] = {
        EGL_SURFACE_TYPE, EGL_WINDOW_BIT, EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT,
        EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8, EGL_NONE
    };
    EGLConfig cfg; EGLint ncfg = 0;
    eglChooseConfig(edpy, cfg_attr, &cfg, 1, &ncfg);
    EGLint ctx_attr[] = { EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE };
    EGLContext ctx = eglCreateContext(edpy, cfg, EGL_NO_CONTEXT, ctx_attr);
    EGLSurface surf = eglCreateWindowSurface(edpy, cfg, (EGLNativeWindowType)win, NULL);
    eglMakeCurrent(edpy, surf, surf, ctx);
    eglSwapInterval(edpy, target_fps > 0 ? 1 : 0);

    PFNEGLCREATEIMAGEKHRPROC pCreateImage =
        (PFNEGLCREATEIMAGEKHRPROC)eglGetProcAddress("eglCreateImageKHR");
    PFNEGLDESTROYIMAGEKHRPROC pDestroyImage =
        (PFNEGLDESTROYIMAGEKHRPROC)eglGetProcAddress("eglDestroyImageKHR");
    PFNGLEGLIMAGETARGETTEXTURE2DOESPROC pTexImage2D =
        (PFNGLEGLIMAGETARGETTEXTURE2DOESPROC)eglGetProcAddress("glEGLImageTargetTexture2DOES");

    GLuint prog = glCreateProgram();
    glAttachShader(prog, make_shader(GL_VERTEX_SHADER, VS_SRC));
    glAttachShader(prog, make_shader(GL_FRAGMENT_SHADER, FS_SRC));
    glLinkProgram(prog);
    glUseProgram(prog);

    const GLfloat quad[] = { -1, -1, 1, -1, -1, 1, 1, 1 };
    GLuint vbo = 0, tex = 0;
    glGenBuffers(1, &vbo);
    glBindBuffer(GL_ARRAY_BUFFER, vbo);
    glBufferData(GL_ARRAY_BUFFER, sizeof(quad), quad, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 2, GL_FLOAT, GL_FALSE, 0, 0);

    glGenTextures(1, &tex);
    glActiveTexture(GL_TEXTURE0);
    glBindTexture(GL_TEXTURE_EXTERNAL_OES, tex);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_MAG_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    GLint locUv = glGetUniformLocation(prog, "uUvScale");
    glUniform1i(glGetUniformLocation(prog, "uTex"), 0);
    glViewport(0, 0, win_w, win_h);

    /* 2. 初始化 CedarX VPU 硬件解码器，输出 NV12 DMA-BUF */
    AddVDPlugin();
    struct ScMemOpsS *memops = MemAdapterGetOpsS();
    CdcMemOpen(memops);
    VideoDecoder *vdec = CreateVideoDecoder();
    VideoStreamInfo vinfo;
    VConfig vcfg;
    memset(&vinfo, 0, sizeof(vinfo));
    memset(&vcfg, 0, sizeof(vcfg));
    vinfo.eCodecFormat = is_hevc ? VIDEO_CODEC_FORMAT_H265 : VIDEO_CODEC_FORMAT_H264;
    vcfg.eOutputPixelFormat = PIXEL_FORMAT_NV12;
    vcfg.eCtlAfbcMode = DISABLE_AFBC_ALL_SIZE;
    vcfg.nVeFreq = 600;
    vcfg.nDisplayHoldingFrameBufferNum = 6;
    vcfg.nDecodeSmoothFrameBufferNum = 4;
    vcfg.memops = memops;
    if (InitializeVideoDecoder(vdec, &vinfo, &vcfg) != 0) {
        fprintf(stderr, "InitializeVideoDecoder failed\n");
        return 1;
    }

    DecCtx dc = { vdec, fbuf, fsz, is_hevc, 0, 0 };
    pthread_t th_feed, th_dec;
    pthread_create(&th_feed, NULL, feed_thread, &dc);
    pthread_create(&th_dec, NULL, decode_thread, &dc);

    /* 3. 零拷贝导入 DMA-BUF 纹理渲染，并通过 3 帧延迟队列归还缓存防抖动 */
    struct { int fd; EGLImageKHR img; } cache[32];
    int cache_cnt = 0, rendered = 0;
    VideoPicture *hold[3] = { NULL, NULL, NULL };
    double t0 = 0.0;

    while (1) {
        VideoPicture *pic = RequestPicture(vdec, 0);
        if (!pic) {
            if (dc.dec_done) break;
            usleep(500);
            continue;
        }
        int fd = (pic->nBufFd > 0) ? pic->nBufFd : memops->get_fd_by_vir(pic->pData0);
        int uv_off = (int)((uintptr_t)pic->pData1 - (uintptr_t)pic->pData0);
        int disp_w = (pic->nRightOffset > pic->nLeftOffset) ? (pic->nRightOffset - pic->nLeftOffset) : pic->nWidth;
        int disp_h = (pic->nBottomOffset > pic->nTopOffset) ? (pic->nBottomOffset - pic->nTopOffset) : pic->nHeight;

        if (rendered == 0) {
            glUniform2f(locUv, (float)disp_w / (float)pic->nWidth, (float)disp_h / (float)pic->nHeight);
            t0 = now_sec();
        }

        EGLImageKHR img = EGL_NO_IMAGE_KHR;
        for (int i = 0; i < cache_cnt; i++) {
            if (cache[i].fd == fd) { img = cache[i].img; break; }
        }
        if (img == EGL_NO_IMAGE_KHR && fd >= 0) {
            EGLint attrs[] = {
                EGL_WIDTH, pic->nWidth, EGL_HEIGHT, pic->nHeight,
                EGL_LINUX_DRM_FOURCC_EXT, DRM_FORMAT_NV12,
                EGL_DMA_BUF_PLANE0_FD_EXT, fd, EGL_DMA_BUF_PLANE0_OFFSET_EXT, 0,
                EGL_DMA_BUF_PLANE0_PITCH_EXT, pic->nLineStride,
                EGL_DMA_BUF_PLANE1_FD_EXT, fd, EGL_DMA_BUF_PLANE1_OFFSET_EXT, uv_off,
                EGL_DMA_BUF_PLANE1_PITCH_EXT, pic->nLineStride,
                EGL_NONE
            };
            img = pCreateImage(edpy, EGL_NO_CONTEXT, EGL_LINUX_DMA_BUF_EXT, NULL, attrs);
            if (img != EGL_NO_IMAGE_KHR && cache_cnt < 32) {
                cache[cache_cnt].fd = fd;
                cache[cache_cnt].img = img;
                cache_cnt++;
            }
        }

        if (img != EGL_NO_IMAGE_KHR) {
            if (target_fps > 0 && rendered > 0) {
                double target_t = t0 + (double)rendered / (double)target_fps;
                double wait_s = target_t - now_sec();
                if (wait_s > 0.001) usleep((useconds_t)(wait_s * 1e6));
            }
            glBindTexture(GL_TEXTURE_EXTERNAL_OES, tex);
            pTexImage2D(GL_TEXTURE_EXTERNAL_OES, img);
            glDrawArrays(GL_TRIANGLE_STRIP, 0, 4);
            eglSwapBuffers(edpy, surf);
            rendered++;
        }

        if (hold[2]) ReturnPicture(vdec, hold[2]);
        hold[2] = hold[1];
        hold[1] = hold[0];
        hold[0] = pic;
    }

    glFinish();
    for (int i = 2; i >= 0; i--) if (hold[i]) ReturnPicture(vdec, hold[i]);

    double dt = now_sec() - t0;
    printf("CedarX DMA-BUF -> Mali-G57 EGL: %d frames in %.3f s -> %.2f FPS (cached %d DMA-BUFs)\n",
           rendered, dt, (dt > 0) ? (rendered / dt) : 0.0, cache_cnt);

    pthread_join(th_feed, NULL);
    pthread_join(th_dec, NULL);
    for (int i = 0; i < cache_cnt; i++) pDestroyImage(edpy, cache[i].img);
    DestroyVideoDecoder(vdec);
    CdcMemClose(memops);
    eglDestroySurface(edpy, surf);
    eglDestroyContext(edpy, ctx);
    eglTerminate(edpy);
    XDestroyWindow(xdisp, win);
    XCloseDisplay(xdisp);
    free(fbuf);
    return 0;
}
EOF
```

</details>

### 第 2 步：交叉编译与板端实跑

复用 [应用交叉编译与部署](./03-HelloWorld.md) 中的 SDK `host/bin` 工具链（`libcedarc/vdecoder.h` 内部直接引用同目录头文件，因此额外传入 `-I"$SYSROOT/usr/include/libcedarc"`）：

```bash
export T527_SDK=~/t527_sdk/T527_Tina5.0_SDK
export T527_HOST="$T527_SDK/out/t527/demo_linux_aiot/buildroot/buildroot/host"
export SYSROOT="$T527_HOST/aarch64-buildroot-linux-gnu/sysroot"
export PATH="$T527_HOST/bin:$PATH"

aarch64-none-linux-gnu-gcc -O2 -Wall \
    -I"$SYSROOT/usr/include/libcedarc" \
    t527_hwdec_dmabuf.c \
    -lvdecoder -lMemAdapter -lVE -lcdc_base -lfbm -lsbm -laftertreatment -lscaledown -lvideoengine \
    -lEGL -lGLESv2 -lX11 -lpthread -lm -ldl -lrt \
    -o t527_hwdec_dmabuf

# 从 MP4 无损提取 Annex-B 裸码流（可在主机用 ffmpeg，也可在板端用 gst-launch-1.0）
ffmpeg -i jellyfish_4k_h265_6s.mp4 -c:v copy -bsf:v hevc_mp4toannexb jellyfish_4k_h265_6s.h265

adb push t527_hwdec_dmabuf jellyfish_4k_h265_6s.h265 /root/

# 先查看当前屏幕分辨率与扩展坐标（例如 HDMI-1 为 1920x1080+0+0，DSI-1 为 1024x768+1920+0）
adb shell "DISPLAY=:0 xrandr --listmonitors"

# HDMI-1 主屏 1920x1080 按 30fps 稳帧播放 4K H.265（将第 3 参数设为 0 可测不限速吞吐）
adb shell "chmod +x /root/t527_hwdec_dmabuf && DISPLAY=:0 /root/t527_hwdec_dmabuf /root/jellyfish_4k_h265_6s.h265 h265 30 1920 1080 0 0"

# MIPI 屏（DSI-1）满屏播放：双屏扩展时起点为 1920 0，单接 MIPI 屏时改为 0 0
adb shell "DISPLAY=:0 /root/t527_hwdec_dmabuf /root/jellyfish_4k_h265_6s.h265 h265 30 1024 768 1920 0"
```

实测输出（HDMI-1 4K@30fps 稳帧 30.14 FPS / CPU **2.7%**，不限速 42.89 FPS / CPU **2.5%**；MIPI DSI-1 按面板刷新率约 29.00 FPS 满屏播完）：

```text
CedarX DMA-BUF -> Mali-G57 EGL: 180 frames in 5.972 s -> 30.14 FPS (cached 17 DMA-BUFs)
```

---

## 4. 实战示例 B：CedarX `libvencoder` H.264 硬件编码 (`t527_vencoder_demo.c`)

下面演示如何直接调用全志 **`libvencoder`** C 接口，将原始 YUV420P 图像（可来自 MIPI CSI 摄像头、USB 摄像头或视频解码输出）硬件编码为标准 **H.264 High@4.1** 码流。上文视频卡片第 1 页的 `t527-cedarx-hwenc-720p.mp4` 即由本程序在板端编码产出。

### 第 1 步：编写源码 `t527_vencoder_demo.c`

<details>
<summary>点击展开完整源码：<code>t527_vencoder_demo.c</code>（CedarX H.264 High@4.1 硬件编码）</summary>

```bash
cd ~/t527_apps/codec_demo

cat << 'EOF' > t527_vencoder_demo.c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <libcedarc/vencoder.h>
#include <libcedarc/memoryAdapter.h>

static double now_sec(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec + ts.tv_nsec * 1e-9;
}

int main(int argc, char **argv) {
    if (argc < 6) {
        fprintf(stderr, "Usage: %s <in.yuv> <out.h264> <width> <height> <frames> [bitrate_bps]\n", argv[0]);
        return 1;
    }
    const char *in_path  = argv[1];
    const char *out_path = argv[2];
    int width   = atoi(argv[3]);
    int height  = atoi(argv[4]);
    int frames  = atoi(argv[5]);
    int bitrate = (argc > 6) ? atoi(argv[6]) : 3500000;
    int fps     = 30;

    FILE *fin  = fopen(in_path, "rb");
    FILE *fout = fopen(out_path, "wb");
    if (!fin || !fout) {
        fprintf(stderr, "Failed to open input/output file\n");
        return 1;
    }

    /* 1. 初始化 CedarX DMA 内存适配器与基础编码参数 */
    VencBaseConfig baseCfg;
    memset(&baseCfg, 0, sizeof(baseCfg));
    baseCfg.memops = MemAdapterGetOpsS();
    if (!baseCfg.memops || CdcMemOpen(baseCfg.memops) < 0) {
        fprintf(stderr, "CdcMemOpen failed\n");
        return 1;
    }
    baseCfg.nInputWidth  = width;
    baseCfg.nInputHeight = height;
    baseCfg.nDstWidth    = width;
    baseCfg.nDstHeight   = height;
    baseCfg.nStride      = (width + 15) & ~15;
    baseCfg.eInputFormat = VENC_PIXEL_YUV420P;

    /* 2. 创建 H.264 硬件编码器实例并配置 High@4.1 码率控制 */
    VideoEncoder *enc = VideoEncCreate(VENC_CODEC_H264);
    if (!enc) {
        fprintf(stderr, "VideoEncCreate failed\n");
        return 1;
    }

    VencH264Param h264;
    memset(&h264, 0, sizeof(h264));
    h264.sProfileLevel.nProfile  = VENC_H264ProfileHigh;
    h264.sProfileLevel.nLevel    = VENC_H264Level41;
    h264.bEntropyCodingCABAC     = 1;
    h264.sQPRange.nMinqp         = 18;
    h264.sQPRange.nMaxqp         = 40;
    h264.nFramerate              = fps;
    h264.nSrcFramerate           = fps;
    h264.nBitrate                = bitrate;
    h264.nMaxKeyInterval         = fps;
    h264.nCodingMode             = VENC_FRAME_CODING;
    h264.sGopParam.bUseGopCtrlEn = 1;
    h264.sGopParam.eGopMode      = AW_NORMALP;
    VideoEncSetParameter(enc, VENC_IndexParamH264Param, &h264);

    if (VideoEncInit(enc, &baseCfg) != 0) {
        fprintf(stderr, "VideoEncInit failed\n");
        return 1;
    }

    /* 3. 提取并写入 H.264 SPS / PPS 参数集头 */
    VencHeaderData sps_pps;
    memset(&sps_pps, 0, sizeof(sps_pps));
    VideoEncGetParameter(enc, VENC_IndexParamH264SPSPPS, &sps_pps);
    if (sps_pps.pBuffer && sps_pps.nLength > 0)
        fwrite(sps_pps.pBuffer, 1, sps_pps.nLength, fout);

    /* 4. 分配 16 字节对齐的连续物理输入帧缓冲 */
    int alignW = (width + 15) & ~15;
    int alignH = (height + 15) & ~15;
    VencAllocateBufferParam bufParam = {
        .nBufferNum = 2,
        .nSizeY = (unsigned int)(alignW * alignH),
        .nSizeC = (unsigned int)(alignW * alignH / 2),
    };
    AllocInputBuffer(enc, &bufParam);

    size_t y_size = (size_t)width * height;
    size_t c_size = y_size / 2;
    size_t total_bytes = sps_pps.nLength;
    int encoded = 0;
    double t0 = now_sec();

    /* 5. 逐帧送入 VPU 硬件编码并取出 NALU 码流 */
    for (int f = 0; f < frames; f++) {
        VencInputBuffer inBuf;
        memset(&inBuf, 0, sizeof(inBuf));
        if (GetOneAllocInputBuffer(enc, &inBuf) != 0) break;

        if (fread(inBuf.pAddrVirY, 1, y_size, fin) != y_size ||
            fread(inBuf.pAddrVirC, 1, c_size, fin) != c_size) {
            ReturnOneAllocInputBuffer(enc, &inBuf);
            break;
        }
        inBuf.nPts = (long long)f * (1000000LL / fps);
        FlushCacheAllocInputBuffer(enc, &inBuf);
        AddOneInputBuffer(enc, &inBuf);

        if (VideoEncodeOneFrame(enc) == 0) {
            VencOutputBuffer outBuf;
            memset(&outBuf, 0, sizeof(outBuf));
            if (GetOneBitstreamFrame(enc, &outBuf) == 0) {
                if (outBuf.pData0 && outBuf.nSize0 > 0) {
                    fwrite(outBuf.pData0, 1, outBuf.nSize0, fout);
                    total_bytes += outBuf.nSize0;
                }
                if (outBuf.pData1 && outBuf.nSize1 > 0) {
                    fwrite(outBuf.pData1, 1, outBuf.nSize1, fout);
                    total_bytes += outBuf.nSize1;
                }
                FreeOneBitStreamFrame(enc, &outBuf);
                encoded++;
            }
        }
        AlreadyUsedInputBuffer(enc, &inBuf);
        ReturnOneAllocInputBuffer(enc, &inBuf);
    }

    double dt = now_sec() - t0;
    printf("CedarX H.264 HW Encode: %d frames (%dx%d) in %.3f s -> %.1f FPS | %.1f KB\n",
           encoded, width, height, dt, encoded / dt, total_bytes / 1024.0);

    ReleaseAllocInputBuffer(enc);
    VideoEncUnInit(enc);
    VideoEncDestroy(enc);
    CdcMemClose(baseCfg.memops);
    fclose(fin);
    fclose(fout);
    return 0;
}
EOF
```

</details>

### 第 2 步：交叉编译、实板编码与无损 MP4 封装

沿用上节导入的 SDK `host/bin` 工具链环境（参考 [应用交叉编译与部署](./03-HelloWorld.md)），执行编译：

```bash
aarch64-none-linux-gnu-gcc -O2 -Wall \
    t527_vencoder_demo.c \
    -lvencoder -lMemAdapter -lVE -lcdc_base -lvenc_base -lvenc_common -lvenc_h264 -lpthread -lm \
    -o t527_vencoder_demo

# 在主机上从任意 MP4 抽取 6 秒 720p YUV420P 用于测试
ffmpeg -i input.mp4 -t 6 -vf "scale=1280:720,fps=30" -pix_fmt yuv420p sample_720p.yuv

# 推送至开发板并运行硬件编码
adb push t527_vencoder_demo sample_720p.yuv /tmp/
adb shell "chmod +x /tmp/t527_vencoder_demo && /tmp/t527_vencoder_demo /tmp/sample_720p.yuv /tmp/out_hwenc.h264 1280 720 180 3500000"
```

运行输出（180 帧 720p 耗时 **0.896 秒**，约 **200.9 FPS**）：

```text
CedarX H.264 HW Encode: 180 frames (1280x720) in 0.896 s -> 200.9 FPS | 2564.9 KB
```

将板端产出的裸 `.h264` 拉回主机并无损封装为浏览器/播放器可直接播放的 `.mp4`（`-c:v copy` 零重编码）：

```bash
adb pull /tmp/out_hwenc.h264 ./
ffmpeg -fflags +genpts -r 30 -f h264 -i out_hwenc.h264 \
  -c:v copy -bsf:v h264_metadata=tick_rate=60 -video_track_timescale 30000 -movflags +faststart \
  out_hwenc_720p.mp4
```

### 附：使用系统预置 `demoVencoder` 快速压测

系统镜像也自带全志官方测试工具 `demoVencoder`（`-f 0` 表示 H.264，`-f 1` 表示 JPEG）：

```bash
# 1080p H.264 硬件编码（6 Mbps，实测 61.2 FPS，CPU 6.2%）
demoVencoder -i /tmp/test_1080p.yuv -o /tmp/out_1080p.h264 -s 1920 1080 -d 1920 1080 -f 0 -n 30 -b 6000000
```
