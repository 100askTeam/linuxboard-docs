import React from 'react';
import Link from '@docusaurus/Link';
import T527BoardExplorer from '@site/src/components/T527BoardExplorer';
import {
  HARDWARE_GITEE_URL,
  HARDWARE_GITHUB_URL,
  OVERLAY_REPO_URL,
  STORE_URL,
  TINA_SDK_NETDISK_CODE,
  TINA_SDK_NETDISK_URL,
} from '@site/src/components/T527BoardExplorer/boardData';
import HeroBoardStage from './HeroBoardStage';
import styles from './styles.module.css';

const HERO_STATS = [
  { value: '8×A55 + E906 + DSP', label: '八核异构计算架构' },
  { value: '2 TOPS NPU', label: '端侧 AI 与 4K 视频解码' },
  { value: '双千兆 + HDMI/DP', label: '全功能单板计算机' },
];

const PREP_STEPS = [
  { num: '01', label: '串口上电与登录指南', to: '/docs/T527-AvaotaA1/QuickStart/BootAndLogin' },
  { num: '02', label: 'Tina 5.0 系统烧录', to: '/docs/T527-AvaotaA1/QuickStart/FlashSystem' },
  { num: '03', label: '120-Pin 扩展引脚总表', to: '/docs/T527-AvaotaA1/Hardware/ExpansionPinout' },
  { num: '04', label: '固件、SDK 与开源硬件下载', to: '/docs/T527-AvaotaA1/Resources/Downloads' },
];

const PHASE_TRACKS = [
  {
    themeClass: styles.trackPhase1,
    phase: '硬件手册',
    count: '5 篇手册',
    title: '整板硬件架构与扩展引脚',
    description:
      '涵盖 Avaota-A1 v1.7 硬件规格、双 PMIC 电源与 IO 电压域、正面 40P + 背面 50P/30P 共 120 路交互引脚表、整板 3D 视图与结构尺寸。',
    tags: ['120-Pin 引脚复用', '双 PMIC 电源树', '整板 3D 与结构尺寸'],
    primaryLabel: '查看硬件架构 →',
    primaryTo: '/docs/T527-AvaotaA1/Hardware/HardwareArchitecture',
    secondaryLabel: '120-Pin 引脚总表',
    secondaryTo: '/docs/T527-AvaotaA1/Hardware/ExpansionPinout',
  },
  {
    themeClass: styles.trackPhase2,
    phase: '外设验证',
    count: '6 篇 3D 实操',
    title: '板载接口按步验证',
    description:
      '配全套 3D 接线演示动画，开箱即测双千兆以太网、Wi-Fi 6 / 蓝牙 5.4、板载 CAN、HDMI 2.0 / DP / 1.14" 屏 / MIPI CSI、USB 3.0 与 4× WS2812B。',
    tags: ['3D 接线演示', '双千兆 / Wi-Fi 6 / CAN', '多屏与 HDMI IN'],
    primaryLabel: '开始外设验证 →',
    primaryTo: '/docs/T527-AvaotaA1/Peripherals/Ethernet',
    secondaryLabel: '多屏显示与 HDMI IN',
    secondaryTo: '/docs/T527-AvaotaA1/Peripherals/DisplayAndCamera',
  },
  {
    themeClass: styles.trackPhase3,
    phase: '系统与开发',
    count: '7 篇实战',
    title: 'Tina 5.0 SDK 与功能示例',
    description:
      '涵盖编译主机配置、Tina 5.0 SDK 编译、应用交叉编译与部署，以及 Mali-G57 GPU 图形、VIP9000 NPU 推理、4K 视频编解码与 A55 + E906 异构示例。',
    tags: ['Mali-G57 GPU', 'VIP9000 NPU', '4K 编解码'],
    primaryLabel: '进入 SDK 编译 →',
    primaryTo: '/docs/T527-AvaotaA1/Development/DevelopmentEnvironmentSetup',
    secondaryLabel: 'VIP9000 NPU 推理示例',
    secondaryTo: '/docs/T527-AvaotaA1/Development/NpuDevelopment',
  },
];

export default function T527Home() {
  return (
    <div className={styles.portal}>
      {/* Hero Banner + Interactive SBC Hardware Stage */}
      <section className={styles.hero} aria-labelledby="t527-hero-title">
        <div className={styles.heroCopy}>
          <div className={styles.eyebrowPill}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Avaota-A1 · Allwinner T527 · CERN-OHL-S 开源硬件</span>
          </div>

          <h1 id="t527-hero-title" className={styles.heroTitle}>
            T527-AvaotaA1
            <br />
            <span className={styles.heroTitleAccent}>八核 AIoT 开发板指南</span>
          </h1>

          <p className={styles.heroLead}>
            基于全志 T527（八核 Cortex-A55 + Mali-G57 + XuanTie E906 RISC-V + HiFi4 DSP + 2 TOPS NPU）打造的一体化单板计算机，板载双千兆以太网、HDMI 2.0 + DP、1.14" IPS 彩屏、Wi-Fi 6 / 蓝牙 5.4、USB 3.0 与 CAN 总线，运行全志 Tina Linux 5.0 AIoT 系统。
          </p>

          <div className={styles.heroActions}>
            <Link className={styles.btnPrimary} to="/docs/T527-AvaotaA1/QuickStart/BootAndLogin">
              10 分钟快速启动 →
            </Link>
            <Link className={styles.btnSecondary} to="/docs/T527-AvaotaA1/Hardware/ExpansionPinout">
              120-Pin 引脚复用表
            </Link>
            <Link className={styles.btnGhost} to="/docs/T527-AvaotaA1/Resources/Downloads">
              固件、SDK 与开源资料
            </Link>
          </div>

          <div className={styles.heroStats} aria-label="平台文档概览数据">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className={styles.heroStatItem}>
                <strong className={styles.heroStatValue}>{stat.value}</strong>
                <span className={styles.heroStatLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <HeroBoardStage />
      </section>

      {/* Section 1: Learning & Development Roadmap */}
      <section id="roadmap" className={styles.sectionBlock} aria-labelledby="t527-roadmap-title">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderMain}>
            <span className={styles.sectionEyebrow}>LEARNING PATH · TINA LINUX 5.0</span>
            <h2 id="t527-roadmap-title" className={styles.sectionTitle}>
              开发路线
            </h2>
          </div>
          <Link className={styles.sectionLink} to="/docs/T527-AvaotaA1/Hardware/ReleaseNotesAndErrata">
            版本履历与勘误说明 →
          </Link>
        </div>

        <div className={styles.prepCard}>
          <div className={styles.prepTop}>
            <div className={styles.prepIntro}>
              <span className={styles.prepBadge} aria-hidden="true">
                00
              </span>
              <div className={styles.prepText}>
                <h3 className={styles.prepTitle}>
                  开始之前 · 认识板卡、烧录系统与首次上电
                </h3>
                <p className={styles.prepSubtitle}>
                  四步完成调试串口接线、eMMC / TF 卡系统烧录、120-Pin 扩展选脚与 Tina 5.0 SDK 获取，随后即可按需进入任意专题。
                </p>
              </div>
            </div>
            <Link className={styles.prepAction} to="/docs/T527-AvaotaA1/QuickStart/BootAndLogin">
              从第 1 步开始 →
            </Link>
          </div>

          <div className={styles.prepSteps}>
            {PREP_STEPS.map((step) => (
              <Link key={step.num} className={styles.prepStepChip} to={step.to}>
                <span className={styles.prepStepNum}>{step.num}</span>
                <span className={styles.prepStepName}>{step.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.trackGrid}>
          {PHASE_TRACKS.map((track) => (
            <article key={track.phase} className={`${styles.trackCard} ${track.themeClass}`}>
              <div className={styles.trackMeta}>
                <span className={styles.trackPhaseBadge}>{track.phase}</span>
                <span className={styles.trackCountBadge}>{track.count}</span>
              </div>
              <h3 className={styles.trackTitle}>{track.title}</h3>
              <p className={styles.trackDesc}>{track.description}</p>
              <div className={styles.trackTags}>
                {track.tags.map((tag) => (
                  <span key={tag} className={styles.trackTag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className={styles.trackFooter}>
                <Link className={styles.trackPrimaryLink} to={track.primaryTo}>
                  {track.primaryLabel}
                </Link>
                {track.secondaryTo && (
                  <Link className={styles.trackSecondaryLink} to={track.secondaryTo}>
                    {track.secondaryLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Full-Board Hardware Explorer */}
      <section
        id="board-explorer"
        className={styles.sectionBlock}
        aria-labelledby="t527-explorer-title"
      >
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderMain}>
            <span className={styles.sectionEyebrow}>HARDWARE EXPLORER · FRONT & BACK</span>
            <h2 id="t527-explorer-title" className={styles.sectionTitle}>
              整板硬件与接口分布
            </h2>
            <p className={styles.sectionDesc}>
              基于 Avaota-A1 v1.7 (100ASK) 正面实拍原图与原理图构建，覆盖正面 14 组核心接口与背面 4 组扩展座，内置局部缩放、PL8–PL13 与板载屏共用冲突提示以及 UART0 双口并联说明。
            </p>
          </div>
          <Link className={styles.sectionLink} to="/docs/T527-AvaotaA1/Hardware/BoardInterfacesAndMechanical">
            查看 3D 视图与机械尺寸 →
          </Link>
        </div>

        <T527BoardExplorer />
      </section>

      {/* Section 3: Software Baseline & Repositories */}
      <section className={styles.sectionBlock} aria-labelledby="t527-meta-title">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderMain}>
            <h2 id="t527-meta-title" className={styles.sectionTitle}>
              软件基线与开源资源
            </h2>
          </div>
        </div>

        <div className={styles.metaStrip}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>操作系统与开源许可</span>
            <span className={styles.metaValue}>
              Tina Linux 5.0 AIoT (Linux 5.15 · Buildroot) · CERN-OHL-S 开源硬件
            </span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>
              Tina 5.0 SDK 百度网盘（提取码：{TINA_SDK_NETDISK_CODE}）
            </span>
            <a
              className={styles.metaLink}
              href={TINA_SDK_NETDISK_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.metaLinkText}>
                T527_Tina5.0_AIOT_V1.0.tar.gz + 全志公版资料
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>板级 Overlay 仓库（Tina 5.0 适配补丁）</span>
            <a
              className={styles.metaLink}
              href={OVERLAY_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.metaLinkText}>DongshanPI/T527-AvaotaA1_Tina5SDK</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>v1.7 开源硬件工程（原理图 / PCB / 3D / BOM）</span>
            <div className={styles.metaLinkGroup}>
              <a
                className={styles.metaLink}
                href={HARDWARE_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.metaLinkText}>GitHub 仓库</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className={styles.metaLink}
                href={HARDWARE_GITEE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.metaLinkText}>Gitee 镜像</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>购买开发板与技术交流群</span>
            <a
              className={styles.metaLink}
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.metaLinkText}>联系淘宝客服（购买 / 加入技术交流群）</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>出厂默认系统镜像（高速直链）</span>
            <a
              className={styles.metaLink}
              href="https://dl.100ask.net/Hardware/MPU/T527-AvaotaA1/images/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.metaLinkText}>
                Tina 5.0 默认固件下载 (dl.100ask.net)
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <p className={styles.skuNotice}>
          <strong>版本与硬件说明：</strong>Avaota-A1 为一体化单板计算机（无独立核心板售卖），采用 CERN-OHL-S 强互惠开源硬件许可发布。LPDDR4X（1/2/4 GB）与 eMMC 5.1（16/32/64/128 GB）实际容量以出货规格为准，开机后可通过 <code>free -h</code> 与 <code>df -h</code> 核对。
        </p>
      </section>
    </div>
  );
}
