import React from 'react';
import Link from '@docusaurus/Link';
import T153BoardExplorer from '@site/src/components/T153BoardExplorer';
import {
  DEFAULT_FIRMWARE_URL,
  OVERLAY_REPO_URL,
} from '@site/src/components/T153BoardExplorer/boardData';
import HeroCoreboardStage from './HeroCoreboardStage';
import styles from './styles.module.css';

const TAOBAO_STORE_URL =
  'https://item.taobao.com/item.htm?id=1067547826167&skuId=6116683628079';
const TMALL_STORE_URL =
  'https://detail.tmall.com/item.htm?id=1019027440562&skuId=6192201527157';

const HERO_STATS = [
  { value: '4×A7 + E907', label: '异构双系统架构' },
  { value: '140-Pin', label: '邮票孔引脚复用定义' },
  { value: '双千兆 + 双4G', label: '工业级多网冗余' },
];

const PREP_STEPS = [
  { num: '01', label: '串口上电与 ADB 登录', to: '/docs/T153MX/QuickStart/BootAndLogin' },
  { num: '02', label: 'Lynx Imager 固件烧录', to: '/docs/T153MX/QuickStart/FlashSystem' },
  { num: '03', label: '核心板 140-Pin 引脚定义', to: '/docs/T153MX/Hardware/CoreboardPinout' },
  { num: '04', label: '固件、原理图与芯片手册', to: '/docs/T153MX/Resources/Downloads' },
];

const PHASE_TRACKS = [
  {
    themeClass: styles.trackPhase1,
    phase: '硬件设计',
    count: '5 篇手册',
    title: '核心板选型与底板硬件手册',
    description:
      '提供产品规格与选型、mCore-T153MX 电源与 IO 电压域、140-Pin 引脚复用总表、底板 3D 视图与连接器脚位。',
    tags: ['140-Pin 引脚复用', '1.8V / 3.3V 电源域', '整板 3D 与脚位'],
    primaryLabel: '核心板硬件手册 →',
    primaryTo: '/docs/T153MX/Hardware/CoreboardDatasheet',
    secondaryLabel: '140-Pin 引脚总表',
    secondaryTo: '/docs/T153MX/Hardware/CoreboardPinout',
  },
  {
    themeClass: styles.trackPhase2,
    phase: '接口验证',
    count: '7 篇 3D 实操',
    title: '板载工业接口按步验证',
    description:
      '配全套 3D 接线动画，免搭编译环境直接使用默认固件逐项验证双千兆、双 4G、Wi-Fi 6 / 蓝牙 5、双 CAN FD、RS485、USB/TF 与功放。',
    tags: ['3D 接线演示', '双千兆 / 双 4G', '双 CAN FD / RS485'],
    primaryLabel: '开始接口验证 →',
    primaryTo: '/docs/T153MX/Peripherals/Ethernet',
    secondaryLabel: '双 4G 指南',
    secondaryTo: '/docs/T153MX/Peripherals/4G',
  },
  {
    themeClass: styles.trackPhase3,
    phase: '系统开发',
    count: '4 篇实战',
    title: 'Tina SDK 与 E907 异构开发',
    description:
      '涵盖 Ubuntu 24.04 主机配置、Tina Linux 5.0 编译打包、Arm 交叉编译，以及默认固件开箱即用的 A7 + E907 AMP Shell 实战。',
    tags: ['Tina 5.0 / Buildroot', 'Arm 交叉编译', 'A7 + E907 AMP Shell'],
    primaryLabel: '进入 SDK 编译 →',
    primaryTo: '/docs/T153MX/Development/DevelopmentEnvironmentSetup',
    secondaryLabel: 'E907 AMP Shell',
    secondaryTo: '/docs/T153MX/Development/OmniGateAMPShell',
  },
];

/**
 * DshanPi OmniGate-T153MX documentation homepage portal.
 */
export default function T153Home() {
  return (
    <div className={styles.portal}>
      {/* Hero Banner + Interactive Coreboard Stage */}
      <section className={styles.hero} aria-labelledby="t153-hero-title">
        <div className={styles.heroCopy}>
          <div className={styles.eyebrowPill}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>DshanPi OmniGate-T153 · Tina Linux 5.0</span>
          </div>

          <h1 id="t153-hero-title" className={styles.heroTitle}>
            OmniGate-T153
            <br />
            <span className={styles.heroTitleAccent}>工业边缘网关开发指南</span>
          </h1>

          <p className={styles.heroLead}>
            基于 mCore-T153MX 核心板（四核 Cortex-A7 + RISC-V E907）与工业扩展底板，覆盖双千兆以太网、双 4G、双 CAN FD / RS485、Tina SDK 定制与异构 AMP 实战。
          </p>

          <div className={styles.heroActions}>
            <Link className={styles.btnPrimary} to="/docs/T153MX/QuickStart/BootAndLogin">
              10 分钟快速启动 →
            </Link>
            <Link className={styles.btnSecondary} to="/docs/T153MX/Hardware/CoreboardPinout">
              140-Pin 引脚复用表
            </Link>
            <Link
              className={styles.btnGhost}
              to="/docs/T153MX/Resources/Downloads"
            >
              资料与固件下载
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

        <HeroCoreboardStage />
      </section>

      {/* Section 1: Learning & Development Roadmap */}
      <section id="roadmap" className={styles.sectionBlock} aria-labelledby="t153-roadmap-title">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderMain}>
            <span className={styles.sectionEyebrow}>LEARNING PATH · TINA 5.0</span>
            <h2 id="t153-roadmap-title" className={styles.sectionTitle}>
              开发路线
            </h2>
          </div>
          <Link className={styles.sectionLink} to="/docs/T153MX/Hardware/ReleaseNotesAndErrata">
            版本履历与已知勘误 →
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
                  开始之前 · 认识板卡、获取固件与首次上电
                </h3>
                <p className={styles.prepSubtitle}>
                  四步打通串口启动、ADB 登录、整机固件烧录与 140-Pin 硬件选脚，完成后即可按需进入任意模块。
                </p>
              </div>
            </div>
            <Link
              className={styles.prepAction}
              to="/docs/T153MX/QuickStart/BootAndLogin"
            >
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
            <article
              key={track.phase}
              className={`${styles.trackCard} ${track.themeClass}`}
            >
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
                  <Link
                    className={styles.trackSecondaryLink}
                    to={track.secondaryTo}
                  >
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
        aria-labelledby="t153-explorer-title"
      >
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderMain}>
            <span className={styles.sectionEyebrow}>HARDWARE EXPLORER · FRONT & BACK</span>
            <h2 id="t153-explorer-title" className={styles.sectionTitle}>
              整板硬件与接口分布
            </h2>
            <p className={styles.sectionDesc}>
              基于 OmniGate-T153MX 原理图与高清实物图构建，支持正面 13 路接口与背面双 4G / Nano SIM 视图切换、局部缩放及 UART7 复用冲突提示。
            </p>
          </div>
          <Link className={styles.sectionLink} to="/docs/T153MX/Hardware/OmniGateBaseboard">
            查看全部连接器脚位表 →
          </Link>
        </div>

        <T153BoardExplorer />
      </section>

      {/* Section 3: Software Baseline & Repositories */}
      <section className={styles.sectionBlock} aria-labelledby="t153-meta-title">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionHeaderMain}>
            <h2 id="t153-meta-title" className={styles.sectionTitle}>
              软件基线与配套资源
            </h2>
          </div>
        </div>

        <div className={styles.metaStrip}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>当前软件基线</span>
            <span className={styles.metaValue}>
              Tina Linux 5.0 · Linux 5.10.198 · Buildroot 2022.05
            </span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>默认系统固件（ZIP 直链）</span>
            <a
              className={styles.metaLink}
              href={`${DEFAULT_FIRMWARE_URL}t153_linux_omnigate_DefaultSystem.zip`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.metaLinkText}>t153_linux_omnigate_DefaultSystem.zip</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>板级适配仓库（Overlay & AMP）</span>
            <a
              className={styles.metaLink}
              href={OVERLAY_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.metaLinkText}>dshanpi/T153MX-Tina5SDK_OmniGate</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>硬件资料与 T153 芯片手册</span>
            <Link className={styles.metaLink} to="/docs/T153MX/Resources/Downloads">
              <span className={styles.metaLinkText}>原理图 · 封装库 · Datasheet / User Manual</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>官方购买渠道</span>
            <div className={styles.metaLinkGroup}>
              <a
                className={styles.metaLink}
                href={TAOBAO_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.metaLinkText}>淘宝店铺</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className={styles.metaLink}
                href={TMALL_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.metaLinkText}>天猫店铺</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>批量定制与技术交流群</span>
            <span className={styles.metaValue}>请联系淘宝或天猫店铺客服</span>
          </div>
        </div>

        <p className={styles.skuNotice}>
          <strong>硬件选型与批次提示：</strong>DDR4 4 GB 与 eMMC 64 GB 为 T153MX 平台支持上限，4G 模块为选配器件；实际出货容量、无线模组及连接器脚位请以订货规格、公开底板原理图及板端 <code>free -h</code> / <code>df -h</code> / <code>cat /proc/partitions</code> 输出为准。
        </p>
      </section>
    </div>
  );
}
