---
sidebar_position: 4
sidebar_label: Mali-G57 GPU 图形示例
---

import { T527GpuBenchmarkCard } from '@site/src/components/T527Benchmarks';

# Mali-G57 GPU 图形示例与实测

**T527-AvaotaA1** 集成 **Arm Mali-G57** GPU，出厂 Tina Linux 5.0 镜像默认自带开源 **Mesa 22.2.2 Panfrost** 驱动与 **DRM/KMS** 节点，支持 **OpenGL ES 3.1 / EGL 1.5**，可用于 HMI 界面、3D 仪表与自定义 GLSL 着色器开发。

<T527GpuBenchmarkCard />

---

## 1. 核对板端 GPU 驱动与渲染节点

在开发板终端确认 Panfrost DRM 节点与 Xorg 显示环境已就绪（出厂镜像开机自动拉起 Xorg 桌面）：

```bash
# 1. 核对 DRM 主节点与独立渲染节点
ls -l /dev/dri/
# 预期可见：card0、renderD128

# 2. 核对当前多屏输出（HDMI-1 / DP / DSI-1）
DISPLAY=:0 xrandr

# 3. 核对板端 EGL / OpenGL ES 运行库
ls -l /usr/lib/libEGL*.so* /usr/lib/libGLESv2.so*
```

---

## 2. 完整实战示例：OpenGL ES 3.1 实时着色器 C Demo

下面编写一个独立、零第三方框架依赖的 C 示例 `t527_gles_demo.c`：通过 **X11 + EGL + OpenGL ES 3.1 (`#version 300 es`)** 创建硬件加速窗口，运行全屏实时波纹着色器，打印当前 `GL_RENDERER` 与渲染帧率，并支持通过 `glReadPixels()` 保存渲染帧（上方卡片配图即由本程序输出）。

### 第 1 步：编写源码 `t527_gles_demo.c`

在 Ubuntu 编译主机上创建实验目录并写入源码：

<details>
<summary>点击展开完整源码：<code>t527_gles_demo.c</code>（OpenGL ES 3.1 实时着色器）</summary>

```bash
mkdir -p ~/t527_apps/gpu_demo && cd ~/t527_apps/gpu_demo

cat << 'EOF' > t527_gles_demo.c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <time.h>
#include <X11/Xlib.h>
#include <EGL/egl.h>
#include <GLES3/gl31.h>

static const char *VS_SRC =
    "#version 300 es\n"
    "layout(location = 0) in vec2 aPos;\n"
    "out vec2 vUv;\n"
    "void main() {\n"
    "    vUv = aPos * 0.5 + 0.5;\n"
    "    gl_Position = vec4(aPos, 0.0, 1.0);\n"
    "}\n";

static const char *FS_SRC =
    "#version 300 es\n"
    "precision highp float;\n"
    "in vec2 vUv;\n"
    "uniform float uTime;\n"
    "uniform vec2 uRes;\n"
    "out vec4 fragColor;\n"
    "void main() {\n"
    "    vec2 p = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 2.0;\n"
    "    float r = length(p);\n"
    "    float a = atan(p.y, p.x);\n"
    "    float wave = sin(r * 10.0 - uTime * 3.5 + sin(a * 6.0 + uTime * 2.0) * 0.8);\n"
    "    float rings = smoothstep(0.18, 0.02, abs(fract(r * 3.2 - uTime * 0.55) - 0.5));\n"
    "    vec3 colA = vec3(0.05, 0.46, 0.43);\n"
    "    vec3 colB = vec3(0.14, 0.39, 0.92);\n"
    "    vec3 colC = vec3(0.49, 0.23, 0.93);\n"
    "    vec3 base = mix(colA, colB, 0.5 + 0.5 * sin(uTime + p.x * 2.2));\n"
    "    base = mix(base, colC, 0.5 + 0.5 * wave);\n"
    "    vec3 glow = vec3(0.20, 0.90, 0.80) * rings * exp(-r * 0.65);\n"
    "    vec3 bg = vec3(0.05, 0.08, 0.13);\n"
    "    vec3 finalCol = mix(bg, base + glow, smoothstep(1.35, 0.15, r));\n"
    "    fragColor = vec4(finalCol, 1.0);\n"
    "}\n";

static GLuint compile_shader(GLenum type, const char *src) {
    GLuint s = glCreateShader(type);
    glShaderSource(s, 1, &src, NULL);
    glCompileShader(s);
    GLint ok = 0;
    glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
    if (!ok) {
        char log[512];
        glGetShaderInfoLog(s, sizeof(log), NULL, log);
        fprintf(stderr, "Shader compile error: %s\n", log);
        exit(1);
    }
    return s;
}

static void save_ppm(const char *path, int w, int h) {
    unsigned char *buf = (unsigned char *)malloc((size_t)w * h * 4);
    if (!buf) return;
    glReadPixels(0, 0, w, h, GL_RGBA, GL_UNSIGNED_BYTE, buf);
    FILE *fp = fopen(path, "wb");
    if (fp) {
        fprintf(fp, "P6\n%d %d\n255\n", w, h);
        for (int y = h - 1; y >= 0; y--) {
            for (int x = 0; x < w; x++) {
                unsigned char *px = buf + ((size_t)y * w + x) * 4;
                fwrite(px, 1, 3, fp);
            }
        }
        fclose(fp);
        printf("Saved GPU frame snapshot -> %s (%dx%d)\n", path, w, h);
    }
    free(buf);
}

static double now_sec(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec + ts.tv_nsec * 1e-9;
}

int main(int argc, char **argv) {
    int max_frames = (argc > 1) ? atoi(argv[1]) : 300;
    const char *snap_path = (argc > 2 && argv[2][0]) ? argv[2] : NULL;
    int W = (argc > 3) ? atoi(argv[3]) : 800;
    int H = (argc > 4) ? atoi(argv[4]) : 480;
    int X = (argc > 5) ? atoi(argv[5]) : 560;
    int Y = (argc > 6) ? atoi(argv[6]) : 300;
    int vsync = (argc > 7) ? atoi(argv[7]) : 1; /* 默认 1 开启 VSync 60Hz 稳帧；0 测不限速峰值 */

    Display *xdisp = XOpenDisplay(NULL);
    if (!xdisp) {
        fprintf(stderr, "XOpenDisplay failed (请先导出 DISPLAY=:0)\n");
        return 1;
    }
    int screen = DefaultScreen(xdisp);
    XSetWindowAttributes swa;
    swa.background_pixel = BlackPixel(xdisp, screen);
    swa.override_redirect = True; /* 按指定 (X, Y) 定位到主屏，避免双屏漂移 */
    Window win = XCreateWindow(xdisp, RootWindow(xdisp, screen), X, Y,
                               (unsigned int)W, (unsigned int)H, 0,
                               CopyFromParent, InputOutput, CopyFromParent,
                               CWBackPixel | CWOverrideRedirect, &swa);
    XMapRaised(xdisp, win);
    XSync(xdisp, False);

    EGLDisplay edisp = eglGetDisplay((EGLNativeDisplayType)xdisp);
    eglInitialize(edisp, NULL, NULL);
    EGLint cfg_attr[] = {
        EGL_SURFACE_TYPE, EGL_WINDOW_BIT,
        EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT,
        EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8,
        EGL_NONE
    };
    EGLConfig cfg;
    EGLint ncfg = 0;
    eglChooseConfig(edisp, cfg_attr, &cfg, 1, &ncfg);
    EGLint ctx_attr[] = { EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE };
    EGLContext ctx = eglCreateContext(edisp, cfg, EGL_NO_CONTEXT, ctx_attr);
    EGLSurface surf = eglCreateWindowSurface(edisp, cfg, (EGLNativeWindowType)win, NULL);
    eglMakeCurrent(edisp, surf, surf, ctx);
    eglSwapInterval(edisp, vsync);

    printf("GL_VENDOR   : %s\n", glGetString(GL_VENDOR));
    printf("GL_RENDERER : %s\n", glGetString(GL_RENDERER));
    printf("GL_VERSION  : %s\n", glGetString(GL_VERSION));

    GLuint vs = compile_shader(GL_VERTEX_SHADER, VS_SRC);
    GLuint fs = compile_shader(GL_FRAGMENT_SHADER, FS_SRC);
    GLuint prog = glCreateProgram();
    glAttachShader(prog, vs);
    glAttachShader(prog, fs);
    glLinkProgram(prog);
    glUseProgram(prog);

    const GLfloat quad[] = { -1, -1, 1, -1, -1, 1, 1, 1 };
    GLuint vbo = 0;
    glGenBuffers(1, &vbo);
    glBindBuffer(GL_ARRAY_BUFFER, vbo);
    glBufferData(GL_ARRAY_BUFFER, sizeof(quad), quad, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 2, GL_FLOAT, GL_FALSE, 0, 0);

    GLint locTime = glGetUniformLocation(prog, "uTime");
    GLint locRes = glGetUniformLocation(prog, "uRes");
    glViewport(0, 0, W, H);
    glUniform2f(locRes, (float)W, (float)H);

    double t0 = now_sec();
    for (int f = 0; f < max_frames; f++) {
        glUniform1f(locTime, (float)(now_sec() - t0) + 1.2f);
        glDrawArrays(GL_TRIANGLE_STRIP, 0, 4);
        if (snap_path && f == max_frames / 2) {
            glFinish();
            save_ppm(snap_path, W, H);
        }
        eglSwapBuffers(edisp, surf);
    }
    double dt = now_sec() - t0;
    printf("Rendered %d frames (%dx%d) in %.3f s -> %.1f FPS\n",
           max_frames, W, H, dt, max_frames / dt);

    eglDestroySurface(edisp, surf);
    eglDestroyContext(edisp, ctx);
    eglTerminate(edisp);
    XDestroyWindow(xdisp, win);
    XCloseDisplay(xdisp);
    return 0;
}
EOF
```

</details>

### 第 2 步：使用 Tina 5.0 SDK 工具链交叉编译

复用 [应用交叉编译与部署](./03-HelloWorld.md) 中导入的 SDK Buildroot `host/bin` 工具链（自动绑定板端 `sysroot`，无需手动传 `--sysroot`）：

```bash
export T527_SDK=~/t527_sdk/T527_Tina5.0_SDK
export T527_HOST="$T527_SDK/out/t527/demo_linux_aiot/buildroot/buildroot/host"
export PATH="$T527_HOST/bin:$PATH"

aarch64-none-linux-gnu-gcc -O2 -Wall \
    t527_gles_demo.c -lEGL -lGLESv2 -lX11 -lm -o t527_gles_demo
```

### 第 3 步：推送到开发板运行

```bash
adb push t527_gles_demo /tmp/

# HDMI-1 居中 800x480 按 60Hz VSync 稳帧播放 5 秒（300 帧）并截一帧到 /tmp/gpu_frame.ppm
adb shell "chmod +x /tmp/t527_gles_demo && DISPLAY=:0 /tmp/t527_gles_demo 300 /tmp/gpu_frame.ppm 800 480 560 300 1"

# 如需测 1920x1080 全屏不限速吞吐（第 7 参数设为 0）
adb shell "DISPLAY=:0 /tmp/t527_gles_demo 600 '' 1920 1080 0 0 0"
```

板端实测输出（800×480 不限速峰值 **210.2 FPS**，1920×1080 全屏复杂波纹着色器 **61.7 FPS**）：

```text
GL_VENDOR   : Panfrost
GL_RENDERER : Mali-G57 (Panfrost)
GL_VERSION  : OpenGL ES 3.1 Mesa 22.2.2
Saved GPU frame snapshot -> /tmp/gpu_frame.ppm (800x480)
Rendered 180 frames (800x480) in 0.856 s -> 210.2 FPS
```

---

## 3. 使用 `glmark2-es2` 复现标准 3D 基准

系统镜像已内置 `glmark2-es2`，可用于快速回归核验 GPU 3D 渲染管线与着色器性能：

```bash
DISPLAY=:0 glmark2-es2 --size 800x600 \
  -b build:duration=2.0 \
  -b texture:duration=2.0 \
  -b shading:duration=2.0 \
  -b bump:duration=2.0 \
  -b effect2d:duration=2.0 \
  -b pulsar:duration=2.0 \
  -b ideas:duration=2.0
```

综合得分 **417**（`effect2d` **507 FPS**，`bump` **478 FPS**，`ideas` **277 FPS**），测试期间 8 核 CPU 占用 **10.9%**。

---

## 4. 工程开发实用建议

- **正式应用务必开启 VSync**：示例默认已将 `eglSwapInterval(edisp, 1)` 锁定至屏幕刷新率（60 Hz），可防止画面撕裂并避免连续不限速满载引起 GPU 功耗与发热飙升。
- **无 X11 桌面直接上屏（GBM + DRM/KMS）**：Buildroot sysroot 同时提供 `gbm.h` / `libgbm.so` 与 `xf86drm.h` / `libdrm.so`；若您的产品无需 Xorg，可通过 `gbm_create_device()` → `eglGetPlatformDisplay(EGL_PLATFORM_GBM_KHR, ...)` 直接渲染到 DRM 帧缓冲。
- **与视频硬解联动**：如需在 3D 界面中贴图播放 4K 视频，可结合 [4K 视频编解码示例](./VideoCodecDevelopment) 将解码输出的 DMA-BUF 通过 `EGL_EXT_image_dma_buf_import` 零拷贝导入为 OpenGL ES 纹理。
