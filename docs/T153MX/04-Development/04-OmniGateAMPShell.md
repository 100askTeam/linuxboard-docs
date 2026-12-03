---
sidebar_position: 4
sidebar_label: A7 + E907 异构 AMP Shell
description: OmniGate-T153 上 Cortex-A7 Linux 与 RISC-V E907 FreeRTOS 的 remoteproc 启停、RPMsg AMP Shell 板端使用与二次开发指南。
toc_max_heading_level: 3
---

# A7 + E907 异构 AMP Shell

OmniGate-T153 采用 **四核 Cortex-A7（Linux）+ 单核 RISC-V E907（FreeRTOS）** 异构多核架构（AMP，非对称多处理），将「Linux 网关能力」与「独立单片机实时能力」集成在同一颗芯片内，通过片上共享内存（RPMsg / RPBuf / MSGBOX）高速协同。

## 为什么使用异构（典型应用场景）

| 核间分工 | Cortex-A7（Linux） | RISC-V E907（FreeRTOS） |
| --- | --- | --- |
| **核心优势** | 生态丰富、网络与协议栈完备、算力强 | 微秒级硬实时响应、无 Linux 调度抖动、启动极快 |
| **控制台提示符** | `#`（`dmesg`、eMMC、网络与系统服务） | `msh >`（经 RPMsg 转发，RTOS 任务与实时外设） |
| **典型任务** | 4G / 双千兆网 / Wi-Fi、MQTT / HTTP 上云、数据库、Web / LVGL / Qt 界面、OTA 升级 | 高频周期采样（ADC / SPI / I2C）、精准 PWM 控制、CAN / RS485 硬实时轮询、紧急 IO 保护 |

在工业网关与控制设备中，异构架构主要解决四类实际需求：

- **消除 Linux 实时性抖动**：Linux 在磁盘写入、网络突发或界面刷新时调度延迟可能波动至数毫秒；将强时序任务放在 E907（FreeRTOS）运行，可稳定保持微秒级响应。
- **省去外置 MCU，降本提速**：替代传统「Linux 核心板 + 外置单片机 + 串口」方案，片内共享内存通信带宽远高于串口，同时节省 BOM 成本与 PCB 空间。
- **系统隔离与安全兜底**：即使 Linux 应用异常或内核重启，独立运行的 E907 仍可维持关键安全输出、状态监控与采集缓存。
- **毫秒级快启与低功耗值守**：上电瞬间可由 E907 先行接管外设，休眠场景下也可由小核低功耗值守并在条件触发时唤醒大核。

```text
串口 / ADB → A7 Linux Shell (#)
                ├── /usr/bin/omnigate-amp       E907 启停、状态与诊断入口
                ├── /usr/bin/amp_shell          Linux 侧 RPMsg 客户端
                └── /dev/rpmsg_ctrl-e907_rproc* RPMsg 控制设备
                        │
           remoteproc + VirtIO/RPMsg + MSGBOX
                        │
                        ▼
               E907 FreeRTOS multi_console (msh >)
```

默认固件已内置 E907 固件 `/lib/firmware/amp_rv0.bin`、`/usr/bin/amp_shell` 与 `/usr/bin/omnigate-amp`，烧录启动后可直接按以下步骤使用。

## 第 1 步：查看状态并启动 E907

以下命令均在开发板 Linux Shell（`#`）中执行：

```bash
omnigate-amp status
omnigate-amp start
```

- 首次上电看到 `state=offline` 属于正常现象；执行 `omnigate-amp start` 后会自动校验固件为 `amp_rv0.bin`、拉起 `e907_rproc` 并等待 RPMsg 控制设备就绪。
- 正常输出类似：

```text
E907 running: /sys/class/remoteproc/remoteproc0
/dev/rpmsg_ctrl-e907_rproc@1a00000
```

## 第 2 步：执行单条 E907 命令验收

通过 `omnigate-amp exec` 直接向 E907 发送单条 RTOS 命令并回收输出：

```bash
omnigate-amp exec "echo-3-parameters AMP SHELL OK"
omnigate-amp exec free
omnigate-amp exec ts
omnigate-amp exec console_dump
omnigate-amp exec help
```

预期关键输出：
- `echo-3-parameters AMP SHELL OK` 依次完整回传三行参数：
  ```text
  The three parameters were:
  1: AMP
  2: SHELL
  3: OK
  ```
- `free` 显示 E907 FreeRTOS 堆使用情况（总堆约 `2650 KB`），`ts` 显示 `rpmsg1-console`、`IDLE`、`ctrldev` 等实时任务表；
- 每条命令退出后自动销毁 `/dev/rpmsg1` 端点，执行 `omnigate-amp diagnose` 可同时查看状态与内核 RPMsg 日志。

> 含空格的命令必须整体加上引号作为 `exec` 的单个参数；系统存在多个控制节点时，可在末尾显式指定设备路径，例如 `omnigate-amp exec help /dev/rpmsg_ctrl-e907_rproc@1a00000`。

## 第 3 步：进入 E907 实时终端

需要连续调试多条 RTOS 命令或查看长输出时，进入 `msh >` 实时终端：

```bash
omnigate-amp shell
```

看到 `msh >` 提示符后即可直接输入 E907 命令（如 `help`、`free`、`ts`、`clk_dump`）。退出客户端请执行：

```text
amp_exit
```

:::warning 正确退出方式

请使用 `amp_exit` 正常释放 RPMsg endpoint 并恢复终端属性，不要按 `Ctrl+Z` 挂起客户端。停止 E907 协处理器可执行 `omnigate-amp stop`。

:::

## 第 4 步：新增自定义 E907 Shell 命令

在 E907 工程（`rtos/lichee/rtos/projects/t153_e907/bga_demo/src/`）中通过 `FINSH_FUNCTION_EXPORT_CMD` 注册自定义命令：

```c
#include <stdio.h>
#include <console.h>

static int cmd_board_info(int argc, char **argv)
{
    (void)argc;
    (void)argv;
    printf("board=t153mx core=e907 status=ok\r\n");
    return 0;
}

FINSH_FUNCTION_EXPORT_CMD(cmd_board_info, board_info,
                          show T153MX E907 board information);
```

随后在 SDK 根目录按第 5 步重新编译 RTOS、刷新根文件系统并打包烧录，再在板端执行：

```bash
omnigate-amp exec board_info
```

预期输出：`board=t153mx core=e907 status=ok`。

## 第 5 步：SDK 源码位置与重新编译打包

AMP Shell 涉及的核心源码路径如下：

| 模块 | SDK 相对路径 | 作用 |
| --- | --- | --- |
| 统一入口脚本 | `device/config/chips/t153/configs/omnigate/buildroot/overlay/usr/bin/omnigate-amp` | 自动发现 E907 remoteproc 与 `/dev/rpmsg_ctrl-*`，提供统一子命令 |
| RPMsg 客户端 | `platform/allwinner/system/amp_shell/files/`（`rawdev/rpmsg.c` 含 ioctl 兼容回退） | 构建 `/usr/bin/amp_shell`（由 `BR2_PACKAGE_AMP_SHELL=y` 启用） |
| E907 多控制台 | `rtos/lichee/rtos-components/aw/multi_console/shell.c` | 循环读取 `FreeRTOS_CLIProcessCommand()`，支持多段命令输出 |
| E907 工程配置 | `rtos/lichee/rtos/projects/t153_e907/bga_demo/` | 构建 `amp_rv0.bin` 固件 |

修改 RTOS 或 `amp_shell` 源码后，在 SDK 根目录按顺序执行编译与打包：

```bash
source build/envsetup.sh
./build.sh rtos     # 重新编译 E907 固件至 device/config/chips/t153/bin/amp_rv0.bin
./build.sh rootfs   # 编译 Buildroot 并同步 /lib/firmware/amp_rv0.bin 至 rootfs.ext4
./build.sh pack     # 打包最终烧录固件 out/t153_linux_omnigate_uart0.img
```

打包完成后核对根文件系统与打包目录中的 `amp_rv0.bin` 完全一致：

```bash
test -x out/t153/omnigate/buildroot/buildroot/target/usr/bin/amp_shell && echo "amp_shell OK"
test -x out/t153/omnigate/buildroot/buildroot/target/usr/bin/omnigate-amp && echo "omnigate-amp OK"
cmp device/config/chips/t153/bin/amp_rv0.bin \
  out/t153/omnigate/buildroot/buildroot/target/lib/firmware/amp_rv0.bin && echo "rootfs amp_rv0 OK"
cmp device/config/chips/t153/bin/amp_rv0.bin \
  out/t153/omnigate/pack_out/amp_rv0.fex && echo "pack_out amp_rv0 OK"
```

## 常见问题

| 现象 | 排查与处理 |
| --- | --- |
| 找不到 `/sys/class/remoteproc/remoteproc0` | 执行 `dmesg \| grep -Ei 'remoteproc\|e907\|vring'`，确认运行内核与设备树来自 `omnigate` 配置 |
| 报 `Unexpected E907 firmware` | `omnigate-amp` 强制校验固件名必须为 `amp_rv0.bin`，请核对 `/lib/firmware/amp_rv0.bin` 与设备树配置 |
| E907 已 `running` 但无 `/dev/rpmsg_ctrl-*` | 尝试 `OMNIGATE_AMP_WAIT_SECONDS=20 omnigate-amp start`，并用 `omnigate-amp diagnose` 检查内核 `CONFIG_AW_RPMSG_CTRL` 与共享内存配置 |
| `echo-3-parameters` 报 `Undown Know Error` | 确认 `rtos/lichee/rtos-components/aw/multi_console/shell.c` 含多段循环补丁，且按第 5 步执行了 `./build.sh rtos` + `./build.sh rootfs`（注意不能只跑 `buildroot_rootfs`）+ `./build.sh pack` |
| 单命令模式长输出截断 | 改用 `omnigate-amp shell` 进入 `msh >` 实时终端执行 |
