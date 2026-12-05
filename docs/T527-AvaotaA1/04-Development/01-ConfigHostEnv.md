---
sidebar_position: 1
sidebar_label: 编译环境搭建
---

# 配置编译主机环境

编译 **全志 T527 Tina Linux 5.0 AIoT SDK** 或为 T527-AvaotaA1 交叉编译 64 位 Linux 应用，需要在 x86_64 的 Ubuntu Linux 环境中进行。本页说明主机配置建议、虚拟机准备与依赖包一键安装。

---

## 1. 推荐主机硬件配置

| 项目 | 最低要求 | 推荐配置（流畅全量编译） |
| --- | --- | --- |
| **操作系统** | Ubuntu 20.04 / 22.04 LTS (64-bit) | **Ubuntu 22.04 LTS 或 Ubuntu 24.04 LTS (64-bit)** |
| **CPU 核心** | 4 核 | 8 核及以上 |
| **运行内存 (RAM)** | 8 GB（需配 8 GB Swap） | **16 GB 及以上** |
| **可用磁盘空间** | 80 GB（ext4 分区） | **120 GB 以上**（SDK 压缩包 + 解压 + 编译产物） |

:::tip Windows 用户推荐使用百问网预置 Ubuntu 虚拟机
若电脑当前为 Windows 系统且尚未安装 Linux 虚拟机，可直接下载百问网提供的预置 Ubuntu 镜像（已预装基础编译环境与常用工具），下载后通过 VMware Workstation 直接导入即可使用：

- 镜像说明与获取页面：[100ASK Ubuntu 虚拟机镜像下载](https://forums.100ask.net/)

![百问网 Ubuntu 24.04 虚拟机镜像参考](./images/ubuntu-2404-vm-download-page.png)
:::

:::caution 避免在 Windows 共享目录（`/mnt/hgfs` / NTFS）中解压 SDK
Linux 内核与 Tina SDK 源码树包含大量符号链接与大小写敏感文件名，**必须将源码放在 Linux 原生 `ext4` 分区**（如 `~/t527_work/`）下解压和编译，严禁放在 VMware 共享文件夹或 WSL 的 `/mnt/c/` 目录中。
:::

---

## 2. 安装编译基础依赖与 64 位交叉工具链

在 Ubuntu 终端中执行以下命令安装 Tina 5.0 SDK 编译、内核构建与 `aarch64` 应用开发所需的依赖软件包：

```bash
sudo apt update
sudo apt install -y \
  build-essential git git-lfs repo curl wget unzip zip tar xz-utils \
  bison flex gawk gettext texinfo patch diffstat chrpath \
  libncurses5-dev libncursesw5-dev libssl-dev zlib1g-dev libelf-dev \
  bc cpio rsync kmod u-boot-tools device-tree-compiler \
  python3 python3-pip python3-dev python-is-python3 \
  dosfstools mtools parted e2fsprogs squashfs-tools \
  gcc-aarch64-linux-gnu g++-aarch64-linux-gnu gdb-multiarch \
  adb picocom
```

### 检查安装结果

```bash
gcc --version
aarch64-linux-gnu-gcc --version
python3 --version
git --version
```

若 `aarch64-linux-gnu-gcc --version` 正常打印出 GNU ARM 64-bit 工具链版本号，说明编译主机已就绪，可以继续进入 [Tina 5.0 SDK 源码配置与编译](./DevelopmentEnvironmentSetup) 或 [aarch64 应用交叉编译入门](./HelloWorld)。
