import React, { useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const LENS_OPTIONS = [
  {
    id: 'all',
    label: '全板总览',
    telemetryCode: 'som: mCore-T153MX (32.0×32.0mm)',
    telemetryText: '悬停或点击器件查看高亮 · 4×A7 + E907 · DDR4 + eMMC',
    linkLabel: '查看核心板硬件手册 →',
    linkTo: '/docs/T153MX/Hardware/CoreboardDatasheet',
  },
  {
    id: 'compute',
    label: '异构算力',
    telemetryCode: 'amp: Cortex-A7 (Linux 5.10) ↔ E907 (FreeRTOS)',
    telemetryText: 'remoteproc + MSGBOX + RPMsg 核间通信与 AMP Shell',
    linkLabel: 'E907 AMP Shell →',
    linkTo: '/docs/T153MX/Development/OmniGateAMPShell',
  },
  {
    id: 'storage',
    label: '存储供电',
    telemetryCode: 'mem: DDR4 (≤4GB) · eMMC 5.1 (≤64GB)',
    telemetryText: '片上多路 DC-DC 稳压与主时钟基准（实际容量以具体出货 SKU 为准）',
    linkLabel: '查看 SKU 与电源域 →',
    linkTo: '/docs/T153MX/Hardware/SpecsAndOrdering',
  },
  {
    id: 'io',
    label: '140P 扩展',
    telemetryCode: 'pinout: 140-Pin 0.85mm 邮票孔 · 1.8V / 3.3V IO',
    telemetryText: '四边邮票孔引出双千兆 RGMII、CAN FD、MIPI DSI/CSI、SDIO、USB0/1',
    linkLabel: '查阅 140-Pin 引脚复用表 →',
    linkTo: '/docs/T153MX/Hardware/CoreboardPinout',
  },
];

const HW_NODES = [
  {
    id: 'osc',
    lenses: ['all', 'storage'],
    accent: 'var(--node-osc)',
    tag: '24MHz + 32.768kHz',
    title: '系统与 RTC 晶振',
    card: { x: 120, y: 78, w: 420, h: 136 },
    reticle: { x1: 328, y1: 610, x2: 404, y2: 798, cornerLen: 26 },
    anchor: { x: 328, y: 704 },
    points: '234,214 234,704 328,704',
    telemetryCode: 'clk: DCXO 24MHz + OSC 32.768kHz',
    telemetryText: '提供主控高频基准时钟与 RTC 实时时钟振荡源',
    linkLabel: '核心板硬件手册 →',
    linkTo: '/docs/T153MX/Hardware/CoreboardDatasheet',
  },
  {
    id: 'soc',
    lenses: ['all', 'compute', 'io'],
    accent: 'var(--node-soc)',
    tag: '4×A7 + RISC-V E907',
    title: '全志 T153MX 主控',
    card: { x: 564, y: 78, w: 456, h: 136 },
    reticle: { x1: 432, y1: 428, x2: 862, y2: 858, cornerLen: 50 },
    anchor: { x: 647, y: 428 },
    points: '647,214 647,428',
    telemetryCode: 'soc: Allwinner T153MX-BCX',
    telemetryText: '四核 Arm Cortex-A7 运行 Linux，RISC-V E907 负责实时异构任务',
    linkLabel: '异构 AMP 开发 →',
    linkTo: '/docs/T153MX/Development/OmniGateAMPShell',
  },
  {
    id: 'ddr',
    lenses: ['all', 'compute', 'storage'],
    accent: 'var(--node-ddr)',
    tag: 'DDR4 · 最大支持 4 GB',
    title: 'DDR4 高速内存',
    card: { x: 1044, y: 78, w: 436, h: 136 },
    reticle: { x1: 964, y1: 436, x2: 1214, y2: 852, cornerLen: 42 },
    anchor: { x: 1089, y: 436 },
    points: '1089,214 1089,436',
    telemetryCode: 'dram: DDR4 1.20V (容量按 SKU 选配)',
    telemetryText: '平台最高支持 4 GB DDR4，进入 Linux 后可通过 free -h 核对实装容量',
    linkLabel: '产品规格与 SKU →',
    linkTo: '/docs/T153MX/Hardware/SpecsAndOrdering',
  },
  {
    id: 'pmu',
    lenses: ['all', 'storage'],
    accent: 'var(--node-pmu)',
    tag: '多路 DC-DC 稳压',
    title: '核心板电源管理',
    card: { x: 120, y: 1386, w: 420, h: 136 },
    reticle: { x1: 364, y1: 948, x2: 744, y2: 1274, cornerLen: 42 },
    anchor: { x: 554, y: 1274 },
    points: '440,1386 440,1348 554,1348 554,1274',
    telemetryCode: 'pwr: 5V → VDD_CPU / VDD_SYS / VCC_DRAM',
    telemetryText: '4 路核心电感与 LDO 独立供电轨，满足工业宽温稳定运行需求',
    linkLabel: '供电与 IO 电压域 →',
    linkTo: '/docs/T153MX/Hardware/CoreboardDatasheet',
  },
  {
    id: 'emmc',
    lenses: ['all', 'storage'],
    accent: 'var(--node-emmc)',
    tag: 'eMMC 5.1 · 最大 64 GB',
    title: '板载高速 eMMC 闪存',
    card: { x: 564, y: 1386, w: 456, h: 136 },
    reticle: { x1: 838, y1: 910, x2: 1260, y2: 1274, cornerLen: 46 },
    anchor: { x: 948, y: 1274 },
    points: '842,1386 842,1348 948,1348 948,1274',
    telemetryCode: 'boot: SDC2 eMMC (t153_omnigate_mmc-buildroot)',
    telemetryText: '平台最高支持 64 GB eMMC，支持 Lynx Imager 整包烧写',
    linkLabel: '更新系统固件 →',
    linkTo: '/docs/T153MX/QuickStart/FlashSystem',
  },
  {
    id: 'stamp',
    lenses: ['all', 'io'],
    accent: 'var(--node-stamp)',
    tag: '140-Pin · 0.85mm 间距',
    title: '单面邮票孔扩展引脚',
    card: { x: 1044, y: 1386, w: 436, h: 136 },
    ringReticle: {
      outer: { x1: 280, y1: 280, x2: 1320, y2: 1320, rx: 24 },
      inner: { x1: 320, y1: 320, x2: 1280, y2: 1280, rx: 10 },
    },
    anchor: { x: 1320, y: 1188 },
    points: '1358,1386 1358,1188 1320,1188',
    telemetryCode: 'pkg: 32.0×32.0mm · 四边 140-Pin 邮票孔',
    telemetryText: '四边各 35-Pin 邮票孔直接贴片焊接至 OmniGate 底板，引出全部工业总线',
    linkLabel: '查阅 140-Pin 引脚复用表 →',
    linkTo: '/docs/T153MX/Hardware/CoreboardPinout',
  },
];

function roundedRectPath(x1, y1, x2, y2, r) {
  const w = x2 - x1;
  const h = y2 - y1;
  const rr = Math.min(r, w / 2, h / 2);
  return [
    `M ${x1 + rr} ${y1}`,
    `H ${x2 - rr}`,
    `A ${rr} ${rr} 0 0 1 ${x2} ${y1 + rr}`,
    `V ${y2 - rr}`,
    `A ${rr} ${rr} 0 0 1 ${x2 - rr} ${y2}`,
    `H ${x1 + rr}`,
    `A ${rr} ${rr} 0 0 1 ${x1} ${y2 - rr}`,
    `V ${y1 + rr}`,
    `A ${rr} ${rr} 0 0 1 ${x1 + rr} ${y1}`,
    'Z',
  ].join(' ');
}

function renderComponentReticle(rect, color, isEmphasized, isFocused) {
  const { x1, y1, x2, y2, cornerLen = 40 } = rect;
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

  /* Idle overview state: keep PCB photo clean & uncluttered with invisible hit target + delicate corners */
  if (!isEmphasized) {
    return (
      <g>
        <rect
          x={x1}
          y={y1}
          width={w}
          height={h}
          rx="10"
          fill={color}
          fillOpacity="0"
        />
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

  /* Focused / filtered state: crisp high-contrast spotlight frame */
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

function renderPerimeterRing(ring, color, isEmphasized, isFocused) {
  const { outer, inner } = ring;
  const outerPath = roundedRectPath(outer.x1, outer.y1, outer.x2, outer.y2, outer.rx);
  const innerPath = roundedRectPath(inner.x1, inner.y1, inner.x2, inner.y2, inner.rx);
  const ow = outer.x2 - outer.x1;
  const oh = outer.y2 - outer.y1;
  const iw = inner.x2 - inner.x1;
  const ih = inner.y2 - inner.y1;
  const cornerLen = isEmphasized ? 68 : 34;
  const { x1, y1, x2, y2 } = outer;
  const cornerPaths = [
    `M ${x1} ${y1 + cornerLen} L ${x1} ${y1} L ${x1 + cornerLen} ${y1}`,
    `M ${x2 - cornerLen} ${y1} L ${x2} ${y1} L ${x2} ${y1 + cornerLen}`,
    `M ${x1} ${y2 - cornerLen} L ${x1} ${y2} L ${x1 + cornerLen} ${y2}`,
    `M ${x2 - cornerLen} ${y2} L ${x2} ${y2} L ${x2} ${y2 - cornerLen}`,
  ];

  /* Idle overview state: sleek outer corner registration marks only, keeping all 140 metallic pins unobstructed */
  if (!isEmphasized) {
    return (
      <g>
        <path
          d={`${outerPath} ${innerPath}`}
          fill={color}
          fillRule="evenodd"
          fillOpacity="0"
        />
        {cornerPaths.map((d, index) => (
          <path
            key={index}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth="4.2"
            strokeOpacity="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    );
  }

  /* Focused / 140P-lens state: full 4-sided hollow ring highlighting all 140 castellated pins */
  return (
    <g>
      <path
        d={`${outerPath} ${innerPath}`}
        fill={color}
        fillRule="evenodd"
        fillOpacity={isFocused ? 0.28 : 0.18}
      />
      <rect
        x={outer.x1}
        y={outer.y1}
        width={ow}
        height={oh}
        rx={outer.rx}
        fill="none"
        stroke="var(--stage-halo)"
        strokeWidth={isFocused ? 11.5 : 9}
      />
      <rect
        x={outer.x1}
        y={outer.y1}
        width={ow}
        height={oh}
        rx={outer.rx}
        fill="none"
        stroke={color}
        strokeWidth={isFocused ? 6 : 4.8}
        strokeDasharray={isFocused ? undefined : '22 12'}
      />
      <rect
        x={inner.x1}
        y={inner.y1}
        width={iw}
        height={ih}
        rx={inner.rx}
        fill="none"
        stroke="var(--stage-halo)"
        strokeWidth={isFocused ? 7 : 5.5}
        strokeOpacity="0.72"
      />
      <rect
        x={inner.x1}
        y={inner.y1}
        width={iw}
        height={ih}
        rx={inner.rx}
        fill="none"
        stroke={color}
        strokeWidth={isFocused ? 4 : 3.2}
        strokeDasharray="14 10"
        strokeOpacity={isFocused ? 0.95 : 0.8}
      />
      {cornerPaths.map((d, index) => (
        <g key={index}>
          <path
            d={d}
            fill="none"
            stroke="var(--stage-halo)"
            strokeWidth={isFocused ? 16.5 : 13.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={isFocused ? 10.5 : 8.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  );
}

export default function HeroCoreboardStage() {
  const boardImgUrl = useBaseUrl('/img/t153-coreboard.png');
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
    if (e.key === 'Enter') {
      handleTogglePin(nodeId, e);
    } else if (e.key === ' ') {
      e.preventDefault();
    }
  };

  const handleNodeKeyUp = (e, nodeId) => {
    if (e.key === ' ') {
      handleTogglePin(nodeId, e);
    }
  };

  return (
    <aside className={styles.heroStage} aria-label="mCore-T153MX 核心板硬件资源总览">
      <Head>
        <link rel="preload" as="image" href={boardImgUrl} fetchPriority="high" />
      </Head>
      <div className={styles.stageGridOverlay} aria-hidden="true" />

      <div className={styles.stageHeader}>
        <div className={styles.stageTitleGroup}>
          <span className={styles.stageBeacon} aria-hidden="true" />
          <span className={styles.stageBoardCode}>mCore-T153MX</span>
        </div>

        <div className={styles.lensTabs} role="tablist" aria-label="按硬件域筛选核心板资源">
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
          viewBox="90 56 1420 1488"
          role="img"
          aria-label="mCore-T153MX 核心板主要芯片与 140-Pin 四边邮票孔分布图"
        >
          <defs>
            <filter id="t153-board-shadow" x="-15%" y="-15%" width="130%" height="145%">
              <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#0f2942" floodOpacity="0.22" />
            </filter>
            <filter id="t153-card-shadow" x="-12%" y="-18%" width="124%" height="144%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f2942" floodOpacity="0.09" />
            </filter>
            <radialGradient id="t153-core-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--stage-aura-core)" stopOpacity="0.16" />
              <stop offset="60%" stopColor="var(--stage-aura-core)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--stage-aura-core)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="t153-pcb-warmth" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--stage-aura-warm)" stopOpacity="0.09" />
              <stop offset="65%" stopColor="var(--stage-aura-core)" stopOpacity="0.03" />
              <stop offset="100%" stopColor="var(--stage-aura-core)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Aura & Registration Rings */}
          <ellipse cx="800" cy="800" rx="580" ry="520" fill="url(#t153-pcb-warmth)" />
          <circle cx="647" cy="642" r="390" fill="url(#t153-core-aura)" />
          <g stroke="var(--stage-ring)" fill="none">
            <circle cx="800" cy="800" r="370" strokeWidth="1.6" strokeDasharray="6 10" />
            <circle cx="800" cy="800" r="560" strokeWidth="1.3" strokeDasharray="4 14" />
            <line x1="120" y1="800" x2="1480" y2="800" strokeWidth="1" strokeDasharray="5 12" />
          </g>

          {/* Outer Corner Registration Marks */}
          <g stroke="var(--stage-corner)" strokeWidth="2.2" fill="none">
            <path d="M 106 104 L 106 72 L 138 72" />
            <path d="M 1462 72 L 1494 72 L 1494 104" />
            <path d="M 106 1496 L 106 1528 L 138 1528" />
            <path d="M 1462 1528 L 1494 1528 L 1494 1496" />
          </g>

          {/* Coreboard Studio Photo (Transparent Background) */}
          <image
            href={boardImgUrl}
            x="0"
            y="0"
            width="1600"
            height="1600"
            filter="url(#t153-board-shadow)"
          />

          {/* Render 140-Pin perimeter node first so interior chip reticles sit cleanly above it */}
          {[...HW_NODES]
            .sort((a, b) => (a.id === 'stamp' ? -1 : b.id === 'stamp' ? 1 : 0))
            .map((node) => {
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
                  {/* Target Reticle or 4-Sided 140-Pin Ring */}
                  {node.ringReticle
                    ? renderPerimeterRing(node.ringReticle, node.accent, isEmphasized, isFocused)
                    : renderComponentReticle(node.reticle, node.accent, isEmphasized, isFocused)}

                  {/* Halo + Base Trace + Animated Signal Flow */}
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

                  {/* Anchor Via Pad */}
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

                  {/* Callout Card */}
                  <rect
                    x={node.card.x}
                    y={node.card.y}
                    width={node.card.w}
                    height={node.card.h}
                    rx="20"
                    fill={isFocused ? 'var(--stage-card-bg-focus)' : 'var(--stage-card-bg)'}
                    filter="url(#t153-card-shadow)"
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
                    y={node.card.y + 54}
                    fill={node.accent}
                    fontSize="26"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {node.tag}
                  </text>
                  <text
                    x={node.card.x + 44}
                    y={node.card.y + 102}
                    fill="var(--stage-card-title)"
                    fontSize="35"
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
