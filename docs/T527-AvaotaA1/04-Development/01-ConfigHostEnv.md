---
sidebar_position: 1
sidebar_label: 编译环境搭建
---

# 配置编译主机环境

本页说明如何准备 **Ubuntu 24.04 LTS (`x86_64`)** 编译主机并安装 **T527 Tina 5.0 SDK** 所需的编译依赖。

| 项目 | 建议配置 |
| --- | --- |
| **操作系统** | Ubuntu 24.04 LTS (`x86_64`) |
| **CPU / 内存** | 4 核及以上 · 8 GB 内存（推荐 8 核 / 16 GB 及以上） |
| **磁盘空间** | 本地 `ext4` 分区不少于 150 GB 可用空间 |

## 第 1 步：准备 Ubuntu 24.04 系统

按电脑环境任选一种方式安装并启动 Ubuntu 24.04：

| 安装方式 | 镜像获取 | 配置要点 |
| --- | --- | --- |
| **VirtualBox 虚拟机** | [Ubuntu 24.04 VirtualBox 预装镜像](https://www.linuxvmimages.com/images/ubuntu-2404/)（选 `REGULAR DOWNLOAD` → `VirtualBox Image`，约 2.3 GB） | 解压后双击 `.vbox` 导入；调为 4 核+ / 8–16 GB 内存、磁盘扩容至 ≥ 150 GB，并在 **USB** 中启用 **USB 3.0** |
| **VMware 虚拟机** | [Ubuntu 24.04 VMware 预装镜像](https://www.linuxvmimages.com/images/ubuntu-2404/)（选 `REGULAR DOWNLOAD` → `VMware Image`，约 2.2 GB） | 解压后在 VMware 中 **File → Open** 打开 `.vmx`；调为 4 核+ / 8–16 GB 内存、磁盘扩容至 ≥ 150 GB；首次启动弹窗选 **I Copied It** |
| **Ubuntu 实体机** | [Ubuntu 24.04 LTS 官方 ISO](https://releases.ubuntu.com/noble/)（`64-bit PC (AMD64) desktop image`） | 制作启动 U 盘安装，为本地 `ext4` 分区预留不少于 150 GB 空间 |

![Ubuntu 24.04 虚拟机镜像下载页（VirtualBox 与 VMware 选项）](./images/ubuntu-2404-vm-download-page.png)

- 上述预装虚拟机镜像来自第三方站点 `linuxvmimages.com`，默认账户与密码均为 `ubuntu`，首次登录后请立即执行 `passwd` 修改密码。
- SDK 必须在 Linux 原生 `ext4` 分区（如 `~/t527_sdk`）解压和编译，不要放在虚拟机共享目录或 NTFS 分区，路径不要包含中文或空格。

## 第 2 步：安装 SDK 编译依赖

在 Ubuntu 24.04 终端中执行以下命令安装 SDK 编译与调试所需软件包（目标板 `aarch64` 交叉编译器与 `sysroot` 由 Tina 5.0 SDK 自带，无需安装 Ubuntu 自带的 `gcc-aarch64-linux-gnu`，避免 `glibc` 版本不兼容）：

```bash
sudo apt update
sudo apt install -y \
  build-essential gcc-multilib g++-multilib git git-lfs repo curl wget unzip zip tar xz-utils \
  bison flex gawk gettext texinfo patch diffstat chrpath \
  libncurses-dev libssl-dev zlib1g-dev libelf-dev \
  bc cpio rsync kmod u-boot-tools device-tree-compiler \
  python3 python3-pip python3-dev python-is-python3 \
  dosfstools mtools parted e2fsprogs squashfs-tools \
  gdb-multiarch adb picocom
```

安装完成后检查关键工具是否可用：

```bash
gcc --version | head -n 1
python3 --version
git --version
adb version | head -n 1
```

全部正常输出版本号后，即可继续进入 [Tina 5.0 SDK 编译与打包](./02-DevelopmentEnvironmentSetup.md)；完成一次 SDK 编译后，即可直接使用 SDK 内置工具链进行 [应用交叉编译与部署](./03-HelloWorld.md)。
