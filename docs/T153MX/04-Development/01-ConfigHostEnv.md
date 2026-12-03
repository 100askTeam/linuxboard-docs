---
sidebar_position: 1
sidebar_label: 准备编译主机环境
description: 从虚拟机或实体机准备 Ubuntu 24.04 x86_64 编译主机，完成 Tina SDK 编译依赖、ADB 与串口环境配置。
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 准备编译主机环境

本页只负责准备好 Ubuntu 编译主机，完成后再进入 [Tina SDK 编译与打包](./02-DevelopmentEnvironmentSetup.md)。

| 项目 | 最低 / 建议配置 |
| --- | --- |
| **操作系统** | Ubuntu 24.04 LTS `x86_64`（不建议首选 WSL2，USB 直通与文件系统较复杂） |
| **CPU / 内存** | 4 核及以上 · 8 GB 内存（推荐 16 GB 以上） |
| **磁盘空间** | 本地 `ext4` 分区预留 **不少于 100 GB** 可用空间 |
| **安装方式** | Windows 主机推荐 VirtualBox / VMware 虚拟机；有独立 Linux 电脑优先实体机 |

## 第 1 步：准备 Ubuntu 24.04 系统

按你的电脑情况选择一种方式完成 Ubuntu 安装与启动：

<Tabs>
  <TabItem value="vbox" label="VirtualBox 虚拟机（推荐新手）" default>

1. 下载并解压 [Ubuntu 24.04 VirtualBox 预装镜像](https://www.linuxvmimages.com/images/ubuntu-2404/)（页面选择 `REGULAR DOWNLOAD` → `VirtualBox Image`，约 2.3 GB，默认账户与密码均为 `ubuntu`）。

![Ubuntu 24.04 虚拟机镜像下载页中的 VirtualBox 和 VMware 选项](../images/ubuntu-2404-vm-download-page.png)

2. 安装 VirtualBox，双击解压目录中的 `.vbox` 文件导入虚拟机（先不要启动）。
3. 打开 **设置 → 系统**，将处理器调为 **4 核**，内存调为 **8 GB 或 16 GB**。
4. 打开 **设置 → USB**，启用 **USB 3.0 控制器**，方便后续直通串口与 ADB 设备。
5. 启动虚拟机，用 `ubuntu` / `ubuntu` 登录后立即执行 `passwd` 修改默认密码。

  </TabItem>
  <TabItem value="vmware" label="VMware 虚拟机">

1. 下载并解压 [Ubuntu 24.04 VMware 预装镜像](https://www.linuxvmimages.com/images/ubuntu-2404/)（页面选择 `REGULAR DOWNLOAD` → `VMware Image`，约 2.2 GB，默认账户与密码均为 `ubuntu`）。

![Ubuntu 24.04 虚拟机镜像下载页中的 VirtualBox 和 VMware 选项](../images/ubuntu-2404-vm-download-page.png)

2. 在 VMware Workstation 中点击 **File → Open**，打开解压后的 `.vmx` 虚拟机文件。
3. 点击 **Edit virtual machine settings**，将处理器调为 **4 核**，内存调为 **8 GB 或 16 GB**。
4. 启动虚拟机；若弹窗询问来源，选择 **I Copied It**。
5. 用 `ubuntu` / `ubuntu` 登录后立即执行 `passwd` 修改默认密码。

  </TabItem>
  <TabItem value="native" label="Ubuntu 实体机">

1. 从 [Ubuntu 24.04 官方下载页](https://releases.ubuntu.com/noble/) 获取 `64-bit PC (AMD64) desktop image` ISO 镜像。
2. 制作启动 U 盘并安装到独立磁盘分区（安装前请先备份原有数据）。
3. 为 Ubuntu 的 `ext4` 分区预留不少于 100 GB 可用空间，实体机具备最优编译速度与 USB 稳定性。

  </TabItem>
</Tabs>

:::note 镜像安全提示

上述预装虚拟机镜像来自第三方站点，下载后建议核对页面校验值并第一时间执行 `passwd` 修改默认密码；对供应链有严格要求时请使用 Ubuntu 官方 ISO 自行安装。

:::

## 第 2 步：检查系统架构、空间并建工作目录

打开 **Ubuntu 终端**，一次性确认架构为 `x86_64`、可用磁盘不少于 100 GB，并建立 SDK 工作目录：

```bash
uname -m
lsb_release -ds
df -h /
mkdir -p "$HOME/workspace" && cd "$HOME/workspace" && pwd
```

预期输出类似：

```text
x86_64
Ubuntu 24.04.4 LTS
/dev/sda2       120G   12G  102G  11% /
/home/ubuntu/workspace
```

:::danger 切勿把 SDK 放进共享目录或含中文路径

- VirtualBox / VMware 共享目录仅用于临时传文件，**不要**在共享目录、`/mnt` 或 NTFS/FAT 分区里解压和编译 SDK，否则会因符号链接和权限问题导致编译失败。
- SDK 路径不要包含空格、中文或 `@`，推荐放在 `$HOME/workspace` 下的本地 `ext4` 分区；若虚拟机磁盘可用空间不足 100 GB，请先扩容后再解压 SDK。

:::

## 第 3 步：安装 SDK 编译依赖与调试工具

在 Ubuntu 终端执行以下命令，一次性安装 Tina SDK 编译依赖、ADB 与串口终端 `picocom`：

```bash
sudo apt update
sudo apt install -y build-essential gcc-multilib g++-multilib \
  git gawk flex bison gettext texinfo libncurses-dev \
  libssl-dev python3 python-is-python3 rsync unzip zlib1g-dev file bc \
  cpio wget curl patch device-tree-compiler adb picocom
```

安装完成后逐项确认工具可用（都能正常打印版本号即通过）：

```bash
gcc --version | head -n 1
python3 --version
git --version
dtc --version
adb version | head -n 1
picocom --help 2>&1 | head -n 1
```

## 第 4 步：配置串口免 sudo 权限（可选）

如果打算直接在 Ubuntu 主机中连接开发板调试串口，将当前用户加入 `dialout` 组即可免 `sudo` 访问串口：

```bash
sudo usermod -aG dialout "$USER"
```

注销并重新登录 Ubuntu 后生效。接入 USB 转串口模块后可用以下命令确认并打开终端（波特率 `115200 8N1`，按 `Ctrl+A` 再按 `Ctrl+X` 退出）：

```bash
ls -l /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
picocom -b 115200 --flow n /dev/ttyUSB0
```

全部就绪后，继续进入下一步：[Tina SDK 编译与打包](./02-DevelopmentEnvironmentSetup.md)。
