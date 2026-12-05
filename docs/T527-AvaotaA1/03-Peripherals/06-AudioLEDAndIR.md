---
sidebar_position: 6
sidebar_label: 音频、彩灯与红外
---

import { T527Step3DScene } from '@site/src/components/T527QuickStart3DGuide';

# 3.5mm 音频、WS2812B 彩灯与红外接收

T527-AvaotaA1 面向人机交互与多媒体应用，板载了 **3.5mm 耳机与麦克风接口 (`CN2`)**、**4 颗 WS2812B 可编程全彩 RGB LED (`LED2–LED5`)** 以及 **38 kHz 红外遥控接收头 (`CGQ1`)**。出厂默认固件已全部完成驱动适配与开箱自启验证。

<T527Step3DScene step="periph-audio-led" />

---

## 1. 3.5mm 立体声耳机、麦克风 (`CN2`) 与 HDMI 音频

顶部丝印标注 **`AUDIO`** 的 `CN2`（`PJ-327A0-SMT`）连接全志 T527 内置 Audio Codec（`card 0: audiocodec`），HDMI 2.0 数字音频对应 `card 1: sndhdmi`。出厂默认固件的 **`/etc/asound.conf`** 已预设 `default`、`PlaybackHP`、`PlaybackHDMI` 与 `CaptureMIC` 路由，并完成了两项内核驱动修复（`snd_sun55iw3_codec.c`）：
- **自动供电偏置**：录音开启 `MIC3` 时自动使能 `HMIC_BIAS_EN`（`HBIAS` 2.55V 偏置），并在 `/etc/asound.conf` 中自动打开 `ADC HPF1 Mode` 去直流偏移；
- **采样率原生直出**：修复 `SNDRV_PCM_RATE_KNOT` 导致 `44.1 kHz` 音乐经 ALSA `plug` 被误倍频慢放的驱动 Bug，实测 `44100 Hz` / `48000 Hz` 均可 1.0× 原生直出。

### 查看声卡与播放 / 录音测试

```bash
# 1. 列出播放与录音设备（card 0: audiocodec，card 1: sndhdmi）
aplay -l
arecord -l

# 2. 使用默认路由播放 WAV 音乐（自动打开 HPOUT Switch，原生 44.1kHz/48kHz 直出）
aplay -D default /path/to/music.wav

# 3. 通过 HDMI 2.0 输出数字音频（需接带扬声器的 HDMI 显示器）
aplay -D PlaybackHDMI /path/to/music.wav

# 4. 播放正弦测试音（左右声道交替发声，Ctrl+C 结束）
speaker-test -D default -c 2 -t sine -f 800

# 5. 录音 5 秒（16kHz 单声道 WAV，自动开启 MIC3 Switch + HBIAS）并回放验证
arecord -D default -f S16_LE -r 16000 -c 1 -d 5 /tmp/mic_test.wav
aplay -D default /tmp/mic_test.wav
```

:::warning v1.7 硬件 `CN2` 引脚接线勘误提示
经实测与嘉立创EDA工程核对，**Avaota-A1 v1.7 样板**上 `CN2`（星坤 `PJ-327A0-SMT` / `C381135`）存在 **Pin 3（耳机公共地线）与 Pin 6（常闭检测开关）接反**、以及 **Pin 2 / Pin 5 左右声道互反**的硬件勘误：
- 未经硬件飞线修改的 v1.7 板子插入耳机时，因插头地线悬空会出现**立体声播放消人声（伴奏清楚但居中歌词发虚）**及**耳机麦克风无法形成回路**的现象（HDMI 音频 `PlaybackHDMI` 与单声道测试不受影响）；
- 完整引脚对照图与手工飞线 / 下版改板修复方案请参阅 [版本履历与已知勘误 · 勘误 6](../Hardware/ReleaseNotesAndErrata#errata-cn2-audio)。
:::

---

## 2. 4 颗可编程 WS2812B 全彩 RGB LED (`LED2`–`LED5`)

左侧左下角纵向排列 4 颗 `WS2812B-2020` 灯珠（丝印 **`RGB LED`**，5V `VBUS` 供电），数据线级联至全志 T527 专用硬件 **`LEDC` 外设（`PH19`）**。

出厂默认固件已启用 `&ledc` 并将复位锁存时间修正为 **`reset_ns = <300000>`（300 µs ≥ WS2812B 280 µs 规格）**，避免 4 颗灯珠颜色级联串扰；开机由 **`/etc/init.d/S96led_demo`** 自动运行 **`/usr/bin/avaota-led-demo`**，以柔和低眩光亮度（峰值 `12/255`）展示 4 颗灯珠独立变色追逐呼吸灯效。

### 停用默认灯效并手动控制彩灯

```bash
# 1. 如需手动接管彩灯，先停止开机演示服务
/etc/init.d/S96led_demo stop

# 2. 方式 A：通过 /sys/class/led/light 原子写入 12 字节（4 颗灯珠 × R/G/B，单帧无闪烁）
# 示例：依次点亮 红 / 绿 / 蓝 / 暖白（柔和低亮度）
printf '\x14\x00\x00\x00\x14\x00\x00\x00\x14\x0c\x0a\x06' > /sys/class/led/light

# 3. 方式 B：通过标准 LED sysfs 控制单颗灯珠的 R/G/B 通道（sunxi_led0r..3b）
echo 0  > /sys/class/leds/sunxi_led0r/brightness
echo 20 > /sys/class/leds/sunxi_led0g/brightness
echo 18 > /sys/class/leds/sunxi_led0b/brightness

# 4. 关闭全部 4 颗彩灯
printf '\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00' > /sys/class/led/light

# 5. 重新恢复柔和彩虹循环灯效
/etc/init.d/S96led_demo start
```

:::tip 自行移植 `board.dts` 时的关键参数
在 `device/config/chips/t527/configs/demo_linux_aiot/linux-5.15/board.dts` 中，除将引脚设为 **`PH19`** 与 `led_count = <4>` 外，**务必将 `reset_ns` 设为 `<300000>`**（公版默认 `<84>` ns 远低于 WS2812B-2020 280 µs 锁存门限，会导致多灯珠色彩失控与高亮刺眼）：

```dts
&ledc {
    led_count = <4>;
    output_mode = "GRB";
    reset_ns = <300000>;
    status = "okay";
};
```
:::

---

## 3. 38 kHz 红外遥控接收头 (`CGQ1`)

右下角（`ETH1` 右侧，丝印 **`IR`**）板载一体化红外接收头 **`IRM-H638T/TR2`**，信号直连 **`PI8 (IR-RX)`**（对应设备树 **`&irrx`**），适配 NEC 等主流红外遥控器协议。

:::tip Tina 5.0 `board.dts` 启用提示
- 内核 `bsp_defconfig` 已启用 **`CONFIG_AW_IR_RX=y`**。
- 全志公版 `s_irrx` 使用 `PL11`，而 Avaota-A1 上 `PL11` 已分配给板载 `TFT1` 屏幕时钟（`SCLK`），因此 `board.dts` 中已刻意将 `&s_irrx` 保持 `disabled`。
- 如需启用板载 `CGQ1` 红外接收头，在 `demo_linux_aiot/linux-5.15/board.dts` 中将挂载在 **`PI8`** 的 **`&irrx`** 节点设为 `status = "okay"` 并重编设备树（`./build.sh dtb && ./build.sh pack`）：

```dts
&irrx {
    pinctrl-names = "default", "sleep";
    pinctrl-0 = <&irrx_pins_default>; /* PI8: function = "cir" */
    pinctrl-1 = <&irrx_pins_sleep>;
    status = "okay";
};
```
:::

```bash
# 1. 查找红外对应的 input 事件设备编号
cat /proc/bus/input/devices | grep -E "Name=|Handlers=" | grep -B0 -A1 -iE "ir|cir|rc"

# 2. 使用 ir-keytable 或 evtest 实时监听遥控按键（将 eventX 替换为实际编号）
ir-keytable -t 2>/dev/null || evtest /dev/input/eventX
```

将普通 NEC 红外遥控器对准开发板右侧边缘按下任意键，终端即会打印解码出的扫描码（scancode）与按键事件。
