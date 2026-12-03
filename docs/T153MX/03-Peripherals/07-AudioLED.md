---
sidebar_position: 7
sidebar_label: 音频功放与状态灯
description: OmniGate-T153 J5 扬声器功放测试与右侧三颗可编程状态灯控制步骤。
---

import { T153Step3DScene } from '@site/src/components/T153QuickStart3DGuide';

# 音频功放与状态灯

## 1. 扬声器功放测试（`J5`）

:::danger 首次播放先调低音量
请将喇叭远离耳朵测试，切勿直接将耳机接入功放输出口。
:::

### 第 1 步：接入 2-Pin 扬声器并确认声卡

断电将 2-Pin 扬声器插头接入 `J5`（`Speaker` 左 `+` / 右 `-`）。

<T153Step3DScene step="periph-spk" />

在开发板终端确认识别到 `audiocodec`（未打开通路时可执行 `/etc/init.d/S35audio restart`）：

```bash
aplay -l
```

### 第 2 步：低音量播放测试音

在主机生成 3 秒 600 Hz 安全测试音并推送到开发板：

```bash
python3 -c "import math,struct,wave; w=wave.open('/tmp/t153-tone.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000); w.writeframes(b''.join(struct.pack('<hh',int(3900*math.sin(2*math.pi*600*n/48000)),int(3900*math.sin(2*math.pi*600*n/48000))) for n in range(144000))); w.close()"
adb push /tmp/t153-tone.wav /tmp/
```

开发板终端先设低音量播放，确认正常后恢复默认配置：

```bash
amixer -q -c 0 set 'DAC' 35
amixer -q -c 0 set 'LINEOUT Gain' 2
aplay -D default /tmp/t153-tone.wav

# 恢复默认音量配置
/etc/init.d/S35audio restart
```

## 2. 状态灯控制（`LED1`～`LED3`）

开机后**左列顶红灯常亮**，**右列红 → 黄 → 绿循环亮灭**（对应 `t153:led1`、`t153:led2`、`t153:led3`）。

<T153Step3DScene step="boot-ready" />

### 第 1 步：手动控制亮灭

```bash
ledctl on 1        # 点亮 LED1
ledctl off 1       # 关闭 LED1
ledctl only 2      # 仅亮 LED2
ledctl on all      # 全亮
ledctl off all     # 全灭
```

### 第 2 步：切换内置灯效

| 模式 | 效果 | 命令示例 |
| --- | --- | --- |
| `flow` | 红 → 黄 → 绿循环（默认） | `ledctl mode flow 250` |
| `bounce` | 往返流水 | `ledctl mode bounce 180` |
| `alternate` | 两侧与中间交替 | `ledctl mode alternate 300` |
| `blink` | 三灯同闪 | `ledctl mode blink 500` |
| `heartbeat` | 心跳双闪 | `ledctl mode heartbeat 500` |
| `dance` | 多组合循环 | `ledctl mode dance 150` |

停止灯效：`ledctl stop`；查看状态：`ledctl status`。

### 第 3 步：修改开机默认灯效

编辑 `/etc/default/ledctl`（例如改为 400 ms 心跳）后重启服务即可生效：

```bash
cat <<'EOF' > /etc/default/ledctl
LEDCTL_MODE="heartbeat"
LEDCTL_INTERVAL_MS="400"
EOF
/etc/init.d/S47ledctl restart
```
