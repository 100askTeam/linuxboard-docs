import React, { useId, useRef, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const UART_WIRES = [
  {
    id: 'urx',
    num: '1',
    roleLabel: '交叉接法',
    signal: '工具 TXD ━━▶ 板端 RX',
    color: '#0284c7',
    softBg: 'rgba(2, 132, 199, 0.08)',
    leftShort: 'TXD1',
    leftLabel: 'P3 · TXD1',
    splitterShort: '• RX',
    splitterPinLabel: '• RX（第 1 脚）',
    splitterHole: '白座第 1 脚 (• RX)',
    gpioShort: 'Pin 10 RX0',
    gpioPin: 'H1 Pin 10 (RX0)',
    ux: 545,
    uy: 210,
    badgeX: 618,
    badgeY: 46,
    padName: 'RX',
    dot: true,
    guideSplitter:
      '第 1 根（交叉）：左侧串口工具 P3 (TXD1) ━━▶ 右侧分线器白座第 1 脚（圆点 • 标 RX）。',
    guideGpio:
      '第 1 根（交叉）：左侧 3.3V USB-TTL 的 TXD ━━▶ 主板 40-Pin 排针外侧第 10 脚（PB10 · CPUX-RX）。',
  },
  {
    id: 'utx',
    num: '2',
    roleLabel: '交叉接法',
    signal: '工具 RXD ━━▶ 板端 TX',
    color: '#059669',
    softBg: 'rgba(5, 150, 105, 0.08)',
    leftShort: 'RXD1',
    leftLabel: 'P2 · RXD1',
    splitterShort: 'TX',
    splitterPinLabel: 'TX（第 2 脚）',
    splitterHole: '白座第 2 脚 (TX)',
    gpioShort: 'Pin 8 TX0',
    gpioPin: 'H1 Pin 8 (TX0)',
    ux: 512,
    uy: 217,
    badgeX: 374,
    badgeY: 46,
    padName: 'TX',
    dot: false,
    guideSplitter:
      '第 2 根（交叉）：左侧串口工具 P2 (RXD1) ━━▶ 右侧分线器白座第 2 脚（中间标 TX）。',
    guideGpio:
      '第 2 根（交叉）：左侧 3.3V USB-TTL 的 RXD ━━▶ 主板 40-Pin 排针外侧第 8 脚（PB9 · CPUX-TX）。',
  },
  {
    id: 'ugnd',
    num: '3',
    roleLabel: '共地',
    signal: '工具 GND ━━▶ 板端 GND',
    color: '#475569',
    softBg: 'rgba(71, 85, 105, 0.1)',
    leftShort: 'GND',
    leftLabel: 'P7 · GND',
    splitterShort: 'GND',
    splitterPinLabel: 'GND（第 3 脚）',
    splitterHole: '白座第 3 脚 (GND)',
    gpioShort: 'Pin 6 GND',
    gpioPin: 'H1 Pin 6 (GND)',
    ux: 678,
    uy: 182,
    badgeX: 856,
    badgeY: 46,
    padName: 'GND',
    dot: false,
    guideSplitter:
      '第 3 根（共地）：左侧串口工具 P7 (GND) ━━▶ 右侧分线器白座第 3 脚（最下标 GND；电源针 3V3 / 5V 不接）。',
    guideGpio:
      '第 3 根（共地）：左侧 3.3V USB-TTL 的 GND ━━▶ 主板 40-Pin 排针外侧第 6 脚（GND；Pin 2/4 5V 不接）。',
  },
];

/**
 * Clean studio front-edge port locator for Avaota-A1 T527.
 * Coordinates match static/img/t527-front-edge.jpg (1320x540, ortho X in [-54..+54] mm).
 */
export function AvaotaPortLocator({ focus = 'eth' }) {
  const frontEdgeUrl = useBaseUrl('/img/t527-front-edge.jpg');
  const clipId = useId();
  const isEth = focus === 'eth';

  return (
    <figure className={styles.locatorFrame}>
      <svg
        viewBox="0 0 1320 710"
        className={styles.locatorSvg}
        role="img"
        aria-label={
          isEth
            ? 'Avaota-A1 T527 前侧双千兆以太网口（RJ1 ETH0 / RJ2 ETH1）实物定位图'
            : 'Avaota-A1 T527 前侧 DC 12V、双层 USB 3.0、HDMI 2.0 与 DisplayPort 实物定位图'
        }
      >
        <clipPath id={clipId}>
          <rect x="20" y="96" width="1280" height="524" rx="14" />
        </clipPath>
        <image
          href={frontEdgeUrl}
          x="20"
          y="96"
          width="1280"
          height="524"
          clipPath={`url(#${clipId})`}
          preserveAspectRatio="xMidYMid slice"
        />
        <rect
          x="20"
          y="96"
          width="1280"
          height="524"
          rx="14"
          fill="none"
          stroke="rgba(148,163,184,0.35)"
          strokeWidth="2"
        />

        {isEth ? (
          <>
            {/* RJ1 ETH0 (x center ~863) */}
            <rect x="760" y="256" width="210" height="298" rx="14" fill="rgba(5, 150, 105, 0.14)" stroke="#059669" strokeWidth="4.5" />
            <line x1="865" y1="256" x2="865" y2="68" stroke="#059669" strokeWidth="3.5" />
            <circle cx="865" cy="256" r="7" fill="#059669" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="688" y="16" width="354" height="52" rx="12" fill="#059669" />
            <text x="865" y="43" textAnchor="middle" dominantBaseline="central" fontSize="20" fontWeight="800" fill="#ffffff">
              ETH0（RJ1 · GMAC0 · 左）
            </text>

            {/* RJ2 ETH1 (x center ~1080) */}
            <rect x="980" y="256" width="210" height="298" rx="14" fill="rgba(2, 132, 199, 0.14)" stroke="#0284c7" strokeWidth="4.5" />
            <line x1="1085" y1="554" x2="1085" y2="638" stroke="#0284c7" strokeWidth="3.5" />
            <circle cx="1085" cy="554" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="908" y="638" width="354" height="52" rx="12" fill="#0284c7" />
            <text x="1085" y="665" textAnchor="middle" dominantBaseline="central" fontSize="20" fontWeight="800" fill="#ffffff">
              ETH1（RJ2 · GMAC1 · 右）
            </text>

            <rect x="26" y="638" width="858" height="52" rx="12" className={styles.locatorHintBox} />
            <text x="455" y="665" textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="700" className={styles.locatorHintText}>
              双口均搭载 RTL8211F-CG 千兆 PHY，建议单口逐一插线后用 ip -br link 确认 eth0 / eth1
            </text>
          </>
        ) : (
          <>
            {/* DC1 12V (x ~216) */}
            <rect x="150" y="330" width="132" height="196" rx="12" fill="rgba(220, 38, 38, 0.14)" stroke="#dc2626" strokeWidth="4" />
            <line x1="216" y1="526" x2="216" y2="636" stroke="#dc2626" strokeWidth="3.5" />
            <circle cx="216" cy="526" r="7" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="30" y="636" width="332" height="54" rx="12" fill="#dc2626" />
            <text x="196" y="664" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="800" fill="#ffffff">
              DC1 · 12V@2A 主供电
            </text>

            {/* USB2 Dual Type-A (x ~411) */}
            <rect x="322" y="310" width="176" height="244" rx="12" fill="rgba(15, 118, 110, 0.14)" stroke="#0f766e" strokeWidth="4" />
            <line x1="410" y1="310" x2="410" y2="68" stroke="#0f766e" strokeWidth="3.5" />
            <circle cx="410" cy="310" r="7" fill="#0f766e" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="210" y="16" width="380" height="52" rx="12" fill="#0f766e" />
            <text x="400" y="43" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="800" fill="#ffffff">
              USB2 · USB 3.0 + USB 2.0 Host
            </text>

            {/* USB1 HDMI 2.0 (x ~577) */}
            <rect x="526" y="250" width="96" height="304" rx="12" fill="rgba(2, 132, 199, 0.16)" stroke="#0284c7" strokeWidth="4.5" />
            <line x1="574" y1="554" x2="574" y2="636" stroke="#0284c7" strokeWidth="3.5" />
            <circle cx="574" cy="554" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="394" y="636" width="356" height="54" rx="12" fill="#0284c7" />
            <text x="572" y="664" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="800" fill="#ffffff">
              USB1 · HDMI 2.0（左 · 4K@60）
            </text>

            {/* U15 DP (x ~697) */}
            <rect x="646" y="236" width="96" height="318" rx="12" fill="rgba(124, 58, 237, 0.16)" stroke="#7c3aed" strokeWidth="4.5" />
            <line x1="694" y1="236" x2="694" y2="68" stroke="#7c3aed" strokeWidth="3.5" />
            <circle cx="694" cy="236" r="7" fill="#7c3aed" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="614" y="16" width="380" height="52" rx="12" fill="#7c3aed" />
            <text x="804" y="43" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="800" fill="#ffffff">
              U15 · DisplayPort（右 · 2.5K@60）
            </text>

            <rect x="780" y="636" width="510" height="54" rx="12" className={styles.locatorHintBox} />
            <text x="1035" y="664" textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="700" className={styles.locatorHintText}>
              核对丝印顺序：左 HDMI 2.0 · 右 DisplayPort · 最右双千兆网口
            </text>
          </>
        )}
      </svg>
      <figcaption className={styles.locatorCaption}>
        {isEth
          ? 'Avaota-A1 T527 前侧双千兆以太网口实物定位（左：RJ1 ETH0 / 右：RJ2 ETH1）'
          : 'Avaota-A1 T527 前侧供电、USB 3.0、HDMI 2.0（左）与 DisplayPort（右）物理顺序核对图'}
      </figcaption>
    </figure>
  );
}

/**
 * Interactive UART0 3-Wire Guide with prominent 2-Method Tab Bar:
 * Method A: USB-C Splitter (USB3 OTG) with front/back flip
 * Method B: 40-Pin GPIO Header Direct (H1 Pin 6 / 8 / 10)
 */
const WIRING_METHODS = [
  {
    id: 'splitter',
    badge: '方式 A',
    title: 'Type-C 串口分线器（推荐）',
  },
  {
    id: 'gpio40',
    badge: '方式 B',
    title: '40-Pin 排针直连（免分线器）',
  },
];

export function T527UartWiringGuide() {
  const shadowFilterId = useId();
  const baseId = useId();
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [wiringMethod, setWiringMethod] = useState('splitter'); // 'splitter' | 'gpio40'
  const [splitterFace, setSplitterFace] = useState('uart'); // 'uart' | 'usbc'
  const methodTabRefs = useRef([]);

  const uartImgUrl = useBaseUrl('/img/wiring/usbtoolbox-uart-3d.png');
  const splitterUartImgUrl = useBaseUrl('/img/wiring/t527-splitter-uart-3d.webp');
  const splitterUsbcImgUrl = useBaseUrl('/img/wiring/t527-splitter-usbc-3d.webp');

  const activeId = hoveredId || selectedId;
  const activeWire = UART_WIRES.find((w) => w.id === activeId) || null;
  const selectedIndex = UART_WIRES.findIndex((w) => w.id === selectedId);
  const isGpioMode = wiringMethod === 'gpio40';

  const handleToggleWire = (id) => setSelectedId((prev) => (prev === id ? null : id));
  const handleStep = (delta) => {
    if (selectedIndex < 0) {
      setSelectedId(delta > 0 ? UART_WIRES[0].id : UART_WIRES[UART_WIRES.length - 1].id);
      return;
    }
    setSelectedId(UART_WIRES[(selectedIndex + delta + UART_WIRES.length) % UART_WIRES.length].id);
  };

  const handleMethodKeyDown = (e, idx) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx + 1) % WIRING_METHODS.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = WIRING_METHODS.length - 1;
    } else {
      return;
    }
    setWiringMethod(WIRING_METHODS[nextIdx].id);
    methodTabRefs.current[nextIdx]?.focus();
  };

  const activeTabId = `${baseId}-tab-${wiringMethod}`;

  return (
    <section className={styles.root} aria-label="Avaota-A1 T527 UART0 调试串口双入口三线接法示意图">
      <div className={styles.header}>
        <div className={styles.headerTitleGroup}>
          <span className={styles.modePill}>UART0 · 115200 8N1</span>
          <span className={styles.headerTitle}>调试串口接线图</span>
        </div>
      </div>

      {/* Clean Single-Line 2-Method Tab Bar */}
      <div
        className={styles.methodTabs}
        role="tablist"
        aria-label="选择 UART0 调试串口接线方式"
      >
        {WIRING_METHODS.map((m, idx) => {
          const isSelected = wiringMethod === m.id;
          return (
            <button
              key={m.id}
              ref={(el) => {
                methodTabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${m.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className={styles.methodTab}
              onClick={() => setWiringMethod(m.id)}
              onKeyDown={(e) => handleMethodKeyDown(e, idx)}
            >
              <div className={styles.methodTabTop}>
                <span className={styles.methodBadge}>{m.badge}</span>
                <span className={styles.methodTabTitle}>{m.title}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div
        className={styles.stage}
        role="tabpanel"
        aria-labelledby={activeTabId}
      >
        {/* Left Panel: 3.3V USB-TTL Tool */}
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <span className={styles.panelTitle}>串口工具（3.3V USB-TTL）</span>
          </div>

          <div className={styles.svgWrap}>
            <svg className={styles.stageSvg} viewBox="0 0 974 565" role="img" aria-label="USBToolBox 串口排针定位图">
              <image href={uartImgUrl} x="0" y="90" width="974" height="475" />

              <g style={{ opacity: activeId ? 0.25 : 0.9 }}>
                <path d="M 122 73 C 122 195, 479 195, 479 314" fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="7 5" />
                <circle cx="479" cy="314" r="17" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3.5" />
                <text x="479" y="315" textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="900" fill="#64748b">×</text>
                <rect x="18" y="20" width="208" height="54" rx="13" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.6" strokeDasharray="6 4" />
                <text x="122" y="48" textAnchor="middle" dominantBaseline="central" fontSize="24" fontWeight="800" fill="#64748b">
                  P1 3V3 不接
                </text>
              </g>

              {UART_WIRES.map((w) => {
                const isFocused = !activeId || activeId === w.id;
                const py = w.uy + 90;
                const pillW = 216;
                const pillH = 54;
                const anchorY = w.badgeY + pillH / 2;
                return (
                  <g
                    key={w.id}
                    className={styles.pinTarget}
                    style={{ opacity: isFocused ? 1 : 0.16 }}
                    onMouseEnter={() => setHoveredId(w.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleToggleWire(w.id)}
                  >
                    <path d={`M ${w.badgeX} ${anchorY} C ${w.badgeX} ${(anchorY + py) / 2}, ${w.ux} ${(anchorY + py) / 2}, ${w.ux} ${py}`} fill="none" stroke="#ffffff" strokeWidth="7.5" strokeLinecap="round" strokeOpacity="0.92" />
                    <path d={`M ${w.badgeX} ${anchorY} C ${w.badgeX} ${(anchorY + py) / 2}, ${w.ux} ${(anchorY + py) / 2}, ${w.ux} ${py}`} fill="none" stroke={w.color} strokeWidth="4" strokeLinecap="round" />
                    <circle cx={w.ux} cy={py} r={activeId === w.id ? 24 : 20} fill={w.color} stroke="#ffffff" strokeWidth="4" />
                    <text x={w.ux} y={py + 1} textAnchor="middle" dominantBaseline="central" fontSize="24" fontWeight="900" fill="#ffffff">{w.num}</text>
                    <rect x={w.badgeX - pillW / 2} y={w.badgeY - pillH / 2} width={pillW} height={pillH} rx="13" fill={activeId === w.id ? w.color : '#ffffff'} stroke={w.color} strokeWidth="3" />
                    <circle cx={w.badgeX - pillW / 2 + 28} cy={w.badgeY} r="16" fill={activeId === w.id ? '#ffffff' : w.color} />
                    <text x={w.badgeX - pillW / 2 + 28} y={w.badgeY + 1} textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="900" fill={activeId === w.id ? w.color : '#ffffff'}>{w.num}</text>
                    <text x={w.badgeX + 18} y={w.badgeY + 1} textAnchor="middle" dominantBaseline="central" fontSize="24" fontWeight="800" fill={activeId === w.id ? '#ffffff' : w.color}>{w.leftLabel}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Center Bridge: Explicit Left (Tool) -> Right (Board) 3-Wire Correspondence */}
        <div className={styles.bridgeColumn} aria-label="左右对应接线速览">
          <div className={styles.bridgeHeading}>3 根对应连线</div>
          {UART_WIRES.map((w) => {
            const isActive = activeId === w.id;
            const isDim = Boolean(activeId && activeId !== w.id);
            return (
              <button
                key={`bridge-${w.id}`}
                type="button"
                aria-pressed={selectedId === w.id}
                className={`${styles.bridgeChip} ${isActive ? styles.bridgeChipActive : ''} ${isDim ? styles.bridgeChipDim : ''}`}
                style={{ '--wire-color': w.color, '--wire-bg': w.softBg }}
                onMouseEnter={() => setHoveredId(w.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleToggleWire(w.id)}
              >
                <div className={styles.bridgeTop}>
                  <span className={styles.numBadge}>{w.num}</span>
                  <span>{w.roleLabel}</span>
                </div>
                <div className={styles.bridgeLine}>
                  <span>{w.leftShort}</span>
                  <span className={styles.bridgeArrow}>→</span>
                  <span>{isGpioMode ? w.gpioShort : w.splitterShort}</span>
                </div>
              </button>
            );
          })}
          <div className={styles.bridgeNote}>按编号 ① ② ③<br />左连右即可</div>
        </div>

        {/* Right Panel: Avaota-A1 Board Side */}
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <span className={styles.panelTitle}>
              {isGpioMode ? '主板 40-Pin 排针（H1）' : 'AvaotaUART 分线器'}
            </span>
            {!isGpioMode && (
              <div className={styles.flipSwitch} role="group" aria-label="翻转查看分线器正面与底面">
                <button
                  type="button"
                  aria-pressed={splitterFace === 'uart'}
                  className={`${styles.flipBtn} ${splitterFace === 'uart' ? styles.flipBtnActive : ''}`}
                  onClick={() => setSplitterFace('uart')}
                >
                  3-Pin 串口面
                </button>
                <button
                  type="button"
                  aria-pressed={splitterFace === 'usbc'}
                  className={`${styles.flipBtn} ${splitterFace === 'usbc' ? styles.flipBtnActive : ''}`}
                  onClick={() => setSplitterFace('usbc')}
                >
                  USB-C 母口
                </button>
              </div>
            )}
          </div>

          <div className={styles.svgWrap}>
            <svg className={styles.stageSvg} viewBox="0 0 974 565" role="img" aria-label="Avaota-A1 T527 开发板端串口接线图">
              <defs>
                <filter id={shadowFilterId} x="-8%" y="-14%" width="116%" height="136%">
                  <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0f2942" floodOpacity="0.18" />
                </filter>
              </defs>

              {!isGpioMode && splitterFace === 'uart' && (
                <>
                  <image href={splitterUartImgUrl} x="328" y="138" width="480" height="221" filter={`url(#${shadowFilterId})`} />
                  <g style={{ opacity: activeId ? 0.35 : 0.96 }}>
                    <path d="M 808 248 H 826 V 96" fill="none" stroke="#059669" strokeWidth="3.2" strokeDasharray="6 4" />
                    <circle cx="808" cy="248" r="6" fill="#059669" />
                    <rect x="692" y="34" width="264" height="62" rx="13" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
                    <text x="824" y="56" textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="900" fill="#047857">插入顶部 USB3 口</text>
                    <text x="824" y="81" textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="700" fill="#059669">（丝印标 OTG）</text>
                  </g>

                  {UART_WIRES.map((w, idx) => {
                    const isFocused = !activeId || activeId === w.id;
                    const rowActive = activeId === w.id;
                    const pillY = [110, 212, 314][idx];
                    const pillCy = pillY + 28;
                    const pinY = [211, 248, 286][idx];
                    return (
                      <g key={w.id} className={styles.pinTarget} style={{ opacity: isFocused ? 1 : 0.2 }} onMouseEnter={() => setHoveredId(w.id)} onMouseLeave={() => setHoveredId(null)} onClick={() => handleToggleWire(w.id)}>
                        <path d={`M 278 ${pillCy} C 306 ${pillCy}, 306 ${pinY}, 338 ${pinY}`} fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeOpacity="0.92" />
                        <path d={`M 278 ${pillCy} C 306 ${pillCy}, 306 ${pinY}, 338 ${pinY}`} fill="none" stroke={w.color} strokeWidth={rowActive ? 5 : 3.8} strokeLinecap="round" />
                        <circle cx="338" cy={pinY} r={rowActive ? 11.5 : 9} fill={w.color} stroke="#ffffff" strokeWidth="3" />
                        <rect x="20" y={pillY} width="258" height="56" rx="12" fill={rowActive ? w.color : '#ffffff'} stroke={w.color} strokeWidth="3.2" />
                        <circle cx="50" cy={pillCy} r="16" fill={rowActive ? '#ffffff' : w.color} />
                        <text x="50" y={pillCy + 1} textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="900" fill={rowActive ? w.color : '#ffffff'}>{w.num}</text>
                        <text x="168" y={pillCy + 1} textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="900" fill={rowActive ? '#ffffff' : '#0f2942'}>{w.splitterPinLabel}</text>
                      </g>
                    );
                  })}

                  <text x="487" y="486" textAnchor="middle" fontSize="21" fontWeight="800" fill="#dc2626">
                    白色 3-Pin 串口座必须朝上插入 USB3 (OTG) 口，插反无串口输出
                  </text>
                </>
              )}

              {!isGpioMode && splitterFace === 'usbc' && (
                <>
                  <image href={splitterUsbcImgUrl} x="227" y="148" width="520" height="222" filter={`url(#${shadowFilterId})`} />
                  <rect x="20" y="34" width="444" height="72" rx="13" fill="#eff6ff" stroke="#0284c7" strokeWidth="3" />
                  <text x="242" y="58" textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="900" fill="#0369a1">左侧 USB-C 母口（标 USB）</text>
                  <text x="242" y="86" textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="700" fill="#0284c7">接数据线连电脑（FEL 刷机 / ADB 调试）</text>
                  <path d="M 218 106 V 258 H 242" fill="none" stroke="#0284c7" strokeWidth="3.5" />
                  <circle cx="242" cy="258" r="7" fill="#0284c7" />

                  <rect x="510" y="34" width="444" height="72" rx="13" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
                  <text x="732" y="58" textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="900" fill="#047857">右侧 USB-C 公头（标 BOARD）</text>
                  <text x="732" y="86" textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="700" fill="#059669">直插顶部 USB3 (OTG) 接口</text>
                  <path d="M 756 106 V 258 H 732" fill="none" stroke="#059669" strokeWidth="3.5" />
                  <circle cx="732" cy="258" r="7" fill="#059669" />

                  <text x="487" y="456" textAnchor="middle" fontSize="21" fontWeight="800" className={styles.svgNotePrimary}>
                    单根分线器同时拆出 UART0 串口与 USB0 (FEL / ADB) 通道，互不干扰
                  </text>
                  <text x="487" y="502" textAnchor="middle" fontSize="20" fontWeight="700" className={styles.svgNoteWarn}>
                    开发板满载工作请接入前侧 DC1 12V@2A 电源适配器
                  </text>
                </>
              )}

              {isGpioMode && (
                <>
                  {/* Stylized 40-Pin Header Top-Left Closeup (Pins 1..14) */}
                  <rect x="76" y="156" width="822" height="196" rx="18" fill="#0c4d35" stroke="#083323" strokeWidth="4" />
                  <text x="487" y="192" textAnchor="middle" fontSize="20" fontWeight="800" fill="#a7f3d0">
                    Avaota-A1 正面左上角 · H1 40-Pin 排针（第 1–14 脚局部俯视图）
                  </text>
                  <rect x="112" y="216" width="750" height="114" rx="12" fill="#1e293b" stroke="#475569" strokeWidth="3" />

                  {[
                    { even: 2, odd: 1, el: '5V', ol: '3V3', ec: '#ef4444', oc: '#f59e0b' },
                    { even: 4, odd: 3, el: '5V', ol: 'PE15', ec: '#ef4444', oc: '#10b981' },
                    { even: 6, odd: 5, el: 'GND', ol: 'PE14', ec: '#475569', oc: '#10b981', wid: 'ugnd' },
                    { even: 8, odd: 7, el: 'TX0', ol: 'PE11', ec: '#059669', oc: '#10b981', wid: 'utx' },
                    { even: 10, odd: 9, el: 'RX0', ol: 'GND', ec: '#0284c7', oc: '#475569', wid: 'urx' },
                    { even: 12, odd: 11, el: 'PE0', ol: 'PE13', ec: '#64748b', oc: '#64748b' },
                    { even: 14, odd: 13, el: 'GND', ol: 'PE2', ec: '#475569', oc: '#64748b' },
                  ].map((col, idx) => {
                    const cx = 172 + idx * 105;
                    const isWireCol = Boolean(col.wid);
                    const isFocused = !activeId || activeId === col.wid;
                    return (
                      <g key={col.even}>
                        {/* Top row (even pins, closest to board top edge) */}
                        <g
                          className={isWireCol ? styles.pinTarget : undefined}
                          style={{ opacity: isWireCol ? (isFocused ? 1 : 0.25) : 0.45 }}
                          onMouseEnter={isWireCol ? () => setHoveredId(col.wid) : undefined}
                          onMouseLeave={isWireCol ? () => setHoveredId(null) : undefined}
                          onClick={isWireCol ? () => handleToggleWire(col.wid) : undefined}
                        >
                          <circle cx={cx} cy="248" r={isWireCol ? 20 : 14} fill={col.ec} stroke="#ffffff" strokeWidth={isWireCol ? 3.5 : 2} />
                          <text x={cx} y="249" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="900" fill="#ffffff">{col.even}</text>
                        </g>
                        {/* Bottom row (odd pins) */}
                        <g style={{ opacity: 0.35 }}>
                          <circle cx={cx} cy="298" r="14" fill={col.oc} stroke="#cbd5e1" strokeWidth="2" />
                          <text x={cx} y="299" textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#ffffff">{col.odd}</text>
                        </g>
                      </g>
                    );
                  })}

                  {/* Callout pills for Pin 6 (GND), Pin 8 (TX0), Pin 10 (RX0) */}
                  {[
                    { id: 'ugnd', cx: 382, pillX: 210, title: '③ Pin 6 · GND', sub: '← 接左端 P7 GND', color: '#475569' },
                    { id: 'utx', cx: 487, pillX: 487, title: '② Pin 8 · TX0', sub: '← 接左端 P2 RXD1', color: '#059669' },
                    { id: 'urx', cx: 592, pillX: 764, title: '① Pin 10 · RX0', sub: '← 接左端 P3 TXD1', color: '#0284c7' },
                  ].map((b) => {
                    const isFocused = !activeId || activeId === b.id;
                    const isAct = activeId === b.id;
                    return (
                      <g key={b.id} className={styles.pinTarget} style={{ opacity: isFocused ? 1 : 0.2 }} onMouseEnter={() => setHoveredId(b.id)} onMouseLeave={() => setHoveredId(null)} onClick={() => handleToggleWire(b.id)}>
                        <path d={`M ${b.cx} 226 V 126 H ${b.pillX} V 104`} fill="none" stroke={b.color} strokeWidth={isAct ? 4.5 : 3.2} />
                        <rect x={b.pillX - 126} y="32" width="252" height="72" rx="13" fill={isAct ? b.color : '#ffffff'} stroke={b.color} strokeWidth="3" />
                        <text x={b.pillX} y="56" textAnchor="middle" dominantBaseline="central" fontSize="20" fontWeight="900" fill={isAct ? '#ffffff' : b.color}>{b.title}</text>
                        <text x={b.pillX} y="84" textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="700" fill={isAct ? '#ffffff' : '#334155'}>{b.sub}</text>
                      </g>
                    );
                  })}

                  <text x="487" y="428" textAnchor="middle" fontSize="20" fontWeight="800" className={styles.svgNotePrimary}>
                    偶数排（靠近板顶边）自左向右第 3 / 4 / 5 根针依次为 Pin 6 (GND) · Pin 8 (TX0) · Pin 10 (RX0)
                  </text>
                  <text x="487" y="474" textAnchor="middle" fontSize="19" fontWeight="800" fill="#dc2626">
                    切勿误接最左侧红圈 Pin 2 / Pin 4 (5V)，且不要与分线器同时接入两台串口工具
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Compact Mobile-Only Wire Cards (desktop already uses center 3-wire bridge) */}
      <div className={styles.wireStrip}>
        <div className={styles.wireGridUart}>
          {UART_WIRES.map((w) => {
            const isActive = activeId === w.id;
            const isDim = Boolean(activeId && activeId !== w.id);
            return (
              <button
                key={w.id}
                type="button"
                aria-pressed={selectedId === w.id}
                className={`${styles.wireCard} ${isActive ? styles.wireCardActive : ''} ${isDim ? styles.wireCardDim : ''}`}
                style={{ '--wire-color': w.color, '--wire-bg': w.softBg }}
                onMouseEnter={() => setHoveredId(w.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleToggleWire(w.id)}
              >
                <div className={styles.wireCardTop}>
                  <span className={styles.numBadge}>{w.num}</span>
                  <span className={styles.wireSignal}>{w.signal}</span>
                </div>
                <div className={styles.wireMap}>
                  <span>
                    <span className={styles.wireEndTag}>工具</span>
                    {w.leftLabel}
                  </span>
                  <span className={styles.wireArrow}>→</span>
                  <span>
                    <span className={styles.wireEndTag}>{isGpioMode ? '主板' : '分线器'}</span>
                    {isGpioMode ? w.gpioPin : w.splitterHole}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.guideBar}>
        <div className={styles.guideCopy}>
          {activeWire ? (
            <>
              <span className={styles.guideStepBadge} style={{ background: activeWire.color }}>
                {activeWire.num}
              </span>
              <span className={styles.guideText}>
                {isGpioMode ? activeWire.guideGpio : activeWire.guideSplitter}
              </span>
            </>
          ) : (
            <span className={styles.guideText}>
              按编号 ① ② ③ 左连右（点击任意连线或「下一步」逐根高亮，电源针 3V3 / 5V 不接）。
            </span>
          )}
        </div>
        <div className={styles.guideControls}>
          <button type="button" className={styles.ctrlBtn} onClick={() => handleStep(-1)}>上一步</button>
          <button type="button" className={`${styles.ctrlBtn} ${styles.ctrlBtnPrimary}`} onClick={() => handleStep(1)}>下一步</button>
          {selectedId && (
            <button type="button" className={styles.ctrlBtn} onClick={() => setSelectedId(null)}>查看全部</button>
          )}
        </div>
      </div>
    </section>
  );
}
