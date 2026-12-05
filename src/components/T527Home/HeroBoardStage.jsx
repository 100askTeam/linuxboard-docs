import React, { useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const LENS_OPTIONS = [
  {
    id: 'all',
    label: '全板总览',
    telemetryCode: 'sbc: Avaota-A1 T527 (100.0×75.0mm · 8-Layer)',
    telemetryText: '悬停或点击器件查看高亮 · 8×A55 + E906 + DSP + 2 TOPS NPU',
    linkLabel: '查看整板硬件架构 →',
    linkTo: '/docs/T527-AvaotaA1/Hardware/HardwareArchitecture',
  },
  {
    id: 'compute',
    label: '算力与 AI',
    telemetryCode: 'soc: 8×Cortex-A55 + Mali-G57 + E906 + HiFi4 DSP + 2 TOPS NPU',
    telemetryText: '双 PMIC (AXP717B + AXP323) 独立大核与 NPU 供电轨，支持 Tina 5.0 异构计算与 AI 推理',
    linkLabel: 'Tina 5.0 异构算力 →',
    linkTo: '/docs/T527-AvaotaA1/Development/HeterogeneousComputing',
  },
  {
    id: 'media',
    label: '多屏显示',
    telemetryCode: 'display: HDMI 2.0 (4K@60) + DP (2.5K@60) + 1.14" IPS + 50P FPC',
    telemetryText: '正面内置 1.14" SPI 彩屏，前侧配齐 HDMI/DP，背面引出 50-Pin 显示与 30-Pin MIPI CSI',
    linkLabel: '多屏与摄像头指南 →',
    linkTo: '/docs/T527-AvaotaA1/Peripherals/DisplayAndCamera',
  },
  {
    id: 'io',
    label: '网络与扩展',
    telemetryCode: 'io: 双千兆 RJ45 · Wi-Fi 6/BT 5.4 · USB 3.0 · CAN · 40-Pin GPIO',
    telemetryText: '板载 120 路可扩展引脚（正面 40P + 背面 50P + 背面 30P CSI）全功能复用',
    linkLabel: '查阅 120-Pin 引脚总表 →',
    linkTo: '/docs/T527-AvaotaA1/Hardware/ExpansionPinout',
  },
];

const HW_NODES = [
  {
    id: 'gpio',
    lenses: ['all', 'io'],
    accent: 'var(--node-gpio)',
    tag: '40-Pin 3.3V · UART / I2C / SPI',
    title: '标准扩展排针与 Wi-Fi 6',
    card: { x: 84, y: 58, w: 450, h: 132 },
    reticle: { x1: 240, y1: 272, x2: 906, y2: 354, cornerLen: 34 },
    anchor: { x: 380, y: 272 },
    points: '380,190 380,272',
    telemetryCode: 'gpio: H1 40-Pin (PE / PB / PL / PM) + U9 AW869C Wi-Fi 6 / BT 5.4',
    telemetryText: '引出 UART0、DSP-UART、I2C、SPI2、I2S2 与 PWM；左侧集成双频 Wi-Fi 6 与 IPEX 天线座',
    linkLabel: '120-Pin 扩展引脚表 →',
    linkTo: '/docs/T527-AvaotaA1/Hardware/ExpansionPinout',
  },
  {
    id: 'soc',
    lenses: ['all', 'compute'],
    accent: 'var(--node-soc)',
    tag: '8×A55 · E906 · DSP · 2 TOPS',
    title: '全志 T527 八核 AIoT 主控',
    card: { x: 556, y: 58, w: 472, h: 132 },
    reticle: { x1: 834, y1: 510, x2: 1066, y2: 742, cornerLen: 44 },
    anchor: { x: 950, y: 510 },
    points: '950,190 950,510',
    telemetryCode: 'soc: Allwinner T527 (22 nm · BGA664 · LPDDR4X + eMMC 5.1)',
    telemetryText: '八核 Cortex-A55 @ 1.8 GHz 搭配 Mali-G57、2 TOPS NPU、E906 RISC-V 与 HiFi4 DSP',
    linkLabel: '整板硬件架构手册 →',
    linkTo: '/docs/T527-AvaotaA1/Hardware/HardwareArchitecture',
  },
  {
    id: 'tft',
    lenses: ['all', 'media'],
    accent: 'var(--node-tft)',
    tag: '240×135 IPS · Type-C OTG+UART',
    title: '1.14" 彩屏与调试口',
    card: { x: 1050, y: 58, w: 466, h: 132 },
    reticle: { x1: 1204, y1: 456, x2: 1442, y2: 882, cornerLen: 42 },
    anchor: { x: 1368, y: 456 },
    points: '1368,190 1368,456',
    telemetryCode: 'tft: TFT1 1.14" ST7789V (PL8–13) · USB3 Type-C (OTG + UART0)',
    telemetryText: '板载 1.14" IPS 状态屏直连 S-SPI0；顶部 Type-C 单口复用 FEL 烧录、ADB 与 UART0 调试串口',
    linkLabel: '串口启动与分线器接线 →',
    linkTo: '/docs/T527-AvaotaA1/QuickStart/BootAndLogin',
  },
  {
    id: 'power',
    lenses: ['all', 'compute', 'io'],
    accent: 'var(--node-power)',
    tag: '12V DC · 双 PMIC · USB 3.0',
    title: '电源系统与双层 USB',
    card: { x: 84, y: 1418, w: 450, h: 132 },
    reticle: { x1: 240, y1: 1078, x2: 642, y2: 1358, cornerLen: 38 },
    anchor: { x: 350, y: 1358 },
    points: '350,1418 350,1358',
    telemetryCode: 'pwr: DC1 12V→TPS54531→AXP717B+AXP323 · USB2 (USB 3.0 + 2.0)',
    telemetryText: '12V@2A 主供电经双 PMIC 为八核与 NPU 独立稳压；双层 Type-A 提供 5 Gbps USB 3.0 Host',
    linkLabel: '电源树与规格说明 →',
    linkTo: '/docs/T527-AvaotaA1/Hardware/SpecsAndOrdering',
  },
  {
    id: 'video',
    lenses: ['all', 'media'],
    accent: 'var(--node-video)',
    tag: 'HDMI 2.0 (4K) + DP (2.5K)',
    title: '双路超高清视频输出',
    card: { x: 556, y: 1418, w: 472, h: 132 },
    reticle: { x1: 658, y1: 986, x2: 906, y2: 1360, cornerLen: 38 },
    anchor: { x: 782, y: 1360 },
    points: '782,1418 782,1360',
    telemetryCode: 'video: USB1 HDMI 2.0 (3840×2160@60) · U15 DisplayPort (2560×1600@60)',
    telemetryText: '左 HDMI 2.0、右 DisplayPort，配合背面 50-Pin FPC 可实现多屏异显与 4K 硬解码输出',
    linkLabel: '显示与摄像头指南 →',
    linkTo: '/docs/T527-AvaotaA1/Peripherals/DisplayAndCamera',
  },
  {
    id: 'eth',
    lenses: ['all', 'io'],
    accent: 'var(--node-eth)',
    tag: '2× GbE RJ45 · CAN · IR',
    title: '双千兆网口与工业总线',
    card: { x: 1050, y: 1418, w: 466, h: 132 },
    reticle: { x1: 916, y1: 926, x2: 1398, y2: 1348, cornerLen: 44 },
    anchor: { x: 1200, y: 1348 },
    points: '1200,1418 1200,1348',
    telemetryCode: 'net: RJ1/RJ2 (双 RTL8211F 千兆) · CN3 CAN (TJA1051T) · CGQ1 IR',
    telemetryText: '原生双千兆以太网适配 Tina 5.0 工业网关与边缘视觉推流，右侧板载高速 CAN 与 38 kHz 红外接收',
    linkLabel: '双千兆以太网测试 →',
    linkTo: '/docs/T527-AvaotaA1/Peripherals/Ethernet',
  },
];

function renderComponentReticle(rect, color, isEmphasized, isFocused) {
  const { x1, y1, x2, y2, cornerLen = 38 } = rect;
  const w = x2 - x1;
  const h = y2 - y1;
  const len = isEmphasized
    ? Math.min(cornerLen, w * 0.36, h * 0.36)
    : Math.min(20, w * 0.24, h * 0.24);
  const cornerPaths = [
    `M ${x1} ${y1 + len} L ${x1} ${y1} L ${x1 + len} ${y1}`,
    `M ${x2 - len} ${y1} L ${x2} ${y1} L ${x2} ${y1 + len}`,
    `M ${x1} ${y2 - len} L ${x1} ${y2} L ${x1 + len} ${y2}`,
    `M ${x2 - len} ${y2} L ${x2} ${y2} L ${x2} ${y2 - len}`,
  ];

  if (!isEmphasized) {
    return (
      <g>
        <rect x={x1} y={y1} width={w} height={h} rx="10" fill={color} fillOpacity="0" />
        {cornerPaths.map((d, index) => (
          <path
            key={index}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth="3.5"
            strokeOpacity="0.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    );
  }

  const bracketStroke = isFocused ? 10.5 : 8.5;
  const haloStroke = bracketStroke + 5.5;

  return (
    <g>
      <rect
        x={x1}
        y={y1}
        width={w}
        height={h}
        rx="12"
        fill={color}
        fillOpacity={isFocused ? 0.2 : 0.13}
        stroke="var(--stage-halo)"
        strokeWidth={isFocused ? 9.5 : 7.5}
        strokeOpacity="0.82"
      />
      <rect
        x={x1}
        y={y1}
        width={w}
        height={h}
        rx="12"
        fill="none"
        stroke={color}
        strokeWidth={isFocused ? 5.2 : 4}
        strokeDasharray={isFocused ? undefined : '16 10'}
        strokeOpacity="0.96"
      />
      {cornerPaths.map((d, index) => (
        <g key={index}>
          <path
            d={d}
            fill="none"
            stroke="var(--stage-halo)"
            strokeWidth={haloStroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={bracketStroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  );
}

export default function HeroBoardStage() {
  const boardImgUrl = useBaseUrl('/img/t527-board-front-alpha.png');
  const [lens, setLens] = useState('all');
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);
  const tabRefs = useRef([]);

  const activeInspectId = hoveredId || pinnedId;
  const activeLens = LENS_OPTIONS.find((opt) => opt.id === lens) || LENS_OPTIONS[0];
  const inspectedNode = HW_NODES.find((node) => node.id === activeInspectId) || null;
  const telemetry = inspectedNode || activeLens;

  const handleSelectLens = (nextLens) => {
    setLens(nextLens);
    setPinnedId(null);
    setHoveredId(null);
  };

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextIdx = (idx + 1) % LENS_OPTIONS.length;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx - 1 + LENS_OPTIONS.length) % LENS_OPTIONS.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = LENS_OPTIONS.length - 1;
    } else {
      return;
    }
    handleSelectLens(LENS_OPTIONS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleTogglePin = (nodeId, event) => {
    setPinnedId((prev) => {
      if (prev === nodeId) {
        setHoveredId(null);
        event?.currentTarget?.blur?.();
        return null;
      }
      return nodeId;
    });
  };

  const handleNodeKeyDown = (e, nodeId) => {
    if (e.key === 'Enter') handleTogglePin(nodeId, e);
    else if (e.key === ' ') e.preventDefault();
  };

  const handleNodeKeyUp = (e, nodeId) => {
    if (e.key === ' ') handleTogglePin(nodeId, e);
  };

  return (
    <aside className={styles.heroStage} aria-label="Avaota-A1 T527 开发板硬件资源总览">
      <Head>
        <link rel="preload" as="image" href={boardImgUrl} fetchPriority="high" />
      </Head>
      <div className={styles.stageGridOverlay} aria-hidden="true" />

      <div className={styles.stageHeader}>
        <div className={styles.stageTitleGroup}>
          <span className={styles.stageBeacon} aria-hidden="true" />
          <span className={styles.stageBoardCode}>Avaota-A1 · T527 SBC</span>
        </div>

        <div className={styles.lensTabs} role="tablist" aria-label="按硬件域筛选开发板资源">
          {LENS_OPTIONS.map((opt, idx) => {
            const isSelected = lens === opt.id;
            const isActive = isSelected && !pinnedId;
            return (
              <button
                key={opt.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                className={`${styles.lensBtn} ${isActive ? styles.lensBtnActive : ''}`}
                onClick={() => handleSelectLens(opt.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.stageSvgWrap}>
        <svg
          className={styles.stageSvg}
          viewBox="60 40 1480 1530"
          role="img"
          aria-label="Avaota-A1 T527 单板计算机主要芯片与板载高速接口分布图"
        >
          <defs>
            <filter id="t527-board-shadow" x="-12%" y="-12%" width="124%" height="135%">
              <feDropShadow dx="0" dy="20" stdDeviation="16" floodColor="#092c24" floodOpacity="0.22" />
            </filter>
            <filter id="t527-card-shadow" x="-12%" y="-18%" width="124%" height="144%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f2942" floodOpacity="0.09" />
            </filter>
            <radialGradient id="t527-core-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--stage-aura-core)" stopOpacity="0.16" />
              <stop offset="60%" stopColor="var(--stage-aura-core)" stopOpacity="0.05" />
              <stop offset="100%" stopColor="var(--stage-aura-core)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="t527-pcb-warmth" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--stage-aura-warm)" stopOpacity="0.1" />
              <stop offset="65%" stopColor="var(--stage-aura-core)" stopOpacity="0.03" />
              <stop offset="100%" stopColor="var(--stage-aura-core)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="800" cy="800" rx="640" ry="510" fill="url(#t527-pcb-warmth)" />
          <circle cx="950" cy="626" r="340" fill="url(#t527-core-aura)" />
          <g stroke="var(--stage-ring)" fill="none">
            <circle cx="800" cy="800" r="380" strokeWidth="1.6" strokeDasharray="6 10" />
            <circle cx="800" cy="800" r="590" strokeWidth="1.3" strokeDasharray="4 14" />
            <line x1="86" y1="800" x2="1514" y2="800" strokeWidth="1" strokeDasharray="5 12" />
          </g>

          <g stroke="var(--stage-corner)" strokeWidth="2.2" fill="none">
            <path d="M 76 88 L 76 54 L 110 54" />
            <path d="M 1490 54 L 1524 54 L 1524 88" />
            <path d="M 76 1522 L 76 1556 L 110 1556" />
            <path d="M 1490 1556 L 1524 1556 L 1524 1522" />
          </g>

          {/* Studio Orthographic Transparent SBC Image */}
          <image
            href={boardImgUrl}
            x="0"
            y="0"
            width="1600"
            height="1600"
            filter="url(#t527-board-shadow)"
          />

          {HW_NODES.map((node) => {
            const isHighlighted = activeInspectId
              ? activeInspectId === node.id
              : node.lenses.includes(lens);
            const isFocused = activeInspectId === node.id;
            const isEmphasized = isFocused || (lens !== 'all' && isHighlighted);
            const nodeOpacity = isHighlighted ? 1 : 0.22;

            return (
              <g
                key={node.id}
                className={styles.hudNode}
                style={{ opacity: nodeOpacity }}
                role="button"
                tabIndex={0}
                aria-label={`${node.title}：${node.telemetryText}`}
                aria-pressed={pinnedId === node.id}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                onClick={(e) => handleTogglePin(node.id, e)}
                onKeyDown={(e) => handleNodeKeyDown(e, node.id)}
                onKeyUp={(e) => handleNodeKeyUp(e, node.id)}
              >
                {renderComponentReticle(node.reticle, node.accent, isEmphasized, isFocused)}

                <polyline
                  points={node.points}
                  fill="none"
                  stroke="var(--stage-halo)"
                  strokeWidth={isEmphasized ? 10.5 : 6}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <polyline
                  points={node.points}
                  fill="none"
                  stroke={node.accent}
                  strokeWidth={isEmphasized ? 4.8 : 2.6}
                  strokeOpacity={isEmphasized ? 0.92 : 0.44}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {isHighlighted && (
                  <polyline
                    points={node.points}
                    className={styles.traceFlow}
                    fill="none"
                    stroke={node.accent}
                    strokeWidth={isEmphasized ? 5.6 : 3.2}
                    strokeDasharray="20 68"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

                <circle
                  cx={node.anchor.x}
                  cy={node.anchor.y}
                  r={isEmphasized ? 18 : 12}
                  fill={node.accent}
                  fillOpacity={isEmphasized ? 0.24 : 0.16}
                  stroke={isEmphasized ? 'var(--stage-halo)' : node.accent}
                  strokeWidth={isEmphasized ? 3.5 : 2}
                />
                <circle
                  cx={node.anchor.x}
                  cy={node.anchor.y}
                  r={isEmphasized ? 7.5 : 5.5}
                  fill="#ffffff"
                  stroke={node.accent}
                  strokeWidth={isEmphasized ? 3.8 : 2.5}
                />

                <rect
                  x={node.card.x}
                  y={node.card.y}
                  width={node.card.w}
                  height={node.card.h}
                  rx="20"
                  fill={isFocused ? 'var(--stage-card-bg-focus)' : 'var(--stage-card-bg)'}
                  filter="url(#t527-card-shadow)"
                  stroke={node.accent}
                  strokeWidth={isFocused ? 3.5 : 1.7}
                  strokeOpacity={isFocused ? 0.98 : 'var(--stage-card-stroke-opacity)'}
                />
                <rect
                  x={node.card.x + 22}
                  y={node.card.y + 20}
                  width="8"
                  height={node.card.h - 40}
                  rx="4"
                  fill={node.accent}
                />
                <text
                  x={node.card.x + 44}
                  y={node.card.y + 50}
                  fill={node.accent}
                  fontSize="20"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {node.tag}
                </text>
                <text
                  x={node.card.x + 44}
                  y={node.card.y + 96}
                  fill="var(--stage-card-title)"
                  fontSize="31"
                  fontWeight="800"
                  fontFamily="Inter, 'Noto Sans SC', 'Microsoft YaHei', sans-serif"
                >
                  {node.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className={styles.stageFooter}>
        <div className={styles.telemetryInfo}>
          <span className={styles.telemetryCode}>{telemetry.telemetryCode}</span>
          <span className={styles.telemetryText}>{telemetry.telemetryText}</span>
        </div>
        <Link className={styles.telemetryLink} to={telemetry.linkTo}>
          {telemetry.linkLabel}
        </Link>
      </div>
    </aside>
  );
}
