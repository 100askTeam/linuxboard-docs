import React, { useId, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const UART_WIRES = [
  {
    id: 'urx',
    num: '1',
    signal: 'RX ↔ TXD',
    color: '#0284c7',
    softBg: 'rgba(2, 132, 199, 0.08)',
    leftPin: 'P3 (TXD1)',
    leftLabel: 'P3 · TXD1',
    rightHole: '第 1 脚 RX',
    ux: 545,
    uy: 210,
    badgeX: 618,
    badgeY: 46,
    padName: 'RX',
    dot: true,
    guide:
      '第 1 根（RX → TXD）：分线器白色 3-Pin 座第 1 脚（圆点 • 标 RX）接串口工具 TXD（以 USBToolBox 为例接 P3 · TXD1，交叉连接）。',
  },
  {
    id: 'utx',
    num: '2',
    signal: 'TX ↔ RXD',
    color: '#059669',
    softBg: 'rgba(5, 150, 105, 0.08)',
    leftPin: 'P2 (RXD1)',
    leftLabel: 'P2 · RXD1',
    rightHole: '第 2 脚 TX',
    ux: 512,
    uy: 217,
    badgeX: 374,
    badgeY: 46,
    padName: 'TX',
    dot: false,
    guide:
      '第 2 根（TX → RXD）：分线器白色 3-Pin 座第 2 脚（中间标 TX）接串口工具 RXD（以 USBToolBox 为例接 P2 · RXD1，交叉连接）。',
  },
  {
    id: 'ugnd',
    num: '3',
    signal: 'GND ↔ GND',
    color: '#475569',
    softBg: 'rgba(71, 85, 105, 0.1)',
    leftPin: 'P7 (GND)',
    leftLabel: 'P7 · GND',
    rightHole: '第 3 脚 GND',
    ux: 678,
    uy: 182,
    badgeX: 856,
    badgeY: 46,
    padName: 'GND',
    dot: false,
    guide:
      '第 3 根（GND → GND）：分线器白色 3-Pin 座第 3 脚（最下标 GND）接串口工具 GND（以 USBToolBox 为例接 P7 · GND；P1 3V3 不接）。',
  },
];

/**
 * Clean studio front-edge port locator (replaces promotional posters in QuickStart & Ethernet docs).
 * Coordinates are relative to static/img/t153-front-edge.jpg (1320x540 cropped from x=140, y=820).
 */
export function OmniGatePortLocator({ focus = 'boot' }) {
  const frontEdgeUrl = useBaseUrl('/img/t153-front-edge.jpg');
  const isEth = focus === 'eth';

  return (
    <figure className={styles.locatorFrame}>
      <svg
        viewBox="0 0 1320 710"
        className={styles.locatorSvg}
        role="img"
        aria-label={
          isEth
            ? 'OmniGate-T153 前侧双千兆以太网口（Ethernet 1 / Ethernet 0）位置图'
            : 'OmniGate-T153 前侧 DC 12V 电源、USB OTG+UART0 分线器接口及 RESET/FEL 按键位置图'
        }>
        {/* Clean studio PCB front-edge photo positioned vertically centered */}
        <clipPath id={`front-clip-${focus}`}>
          <rect x="20" y="96" width="1280" height="524" rx="14" />
        </clipPath>
        <image
          href={frontEdgeUrl}
          x="20"
          y="96"
          width="1280"
          height="524"
          clipPath={`url(#front-clip-${focus})`}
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
            {/* Ethernet 1 (Left RJ45, orig x=900..1116 -> svg x=755..969, y=288..558) */}
            <rect
              x="755"
              y="288"
              width="214"
              height="270"
              rx="14"
              fill="rgba(2, 132, 199, 0.14)"
              stroke="#0284c7"
              strokeWidth="4.5"
            />
            <line x1="862" y1="288" x2="862" y2="68" stroke="#0284c7" strokeWidth="3.5" />
            <circle cx="862" cy="288" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="676" y="16" width="372" height="52" rx="12" fill="#0284c7" />
            <text
              x="862"
              y="43"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="20"
              fontWeight="800"
              fill="#ffffff">
              Ethernet 1（J12 · GMAC1）
            </text>

            {/* Ethernet 0 (Right RJ45, orig x=1146..1376 -> svg x=994..1220, y=288..558) */}
            <rect
              x="994"
              y="288"
              width="226"
              height="270"
              rx="14"
              fill="rgba(5, 150, 105, 0.14)"
              stroke="#059669"
              strokeWidth="4.5"
            />
            <line x1="1107" y1="558" x2="1107" y2="638" stroke="#059669" strokeWidth="3.5" />
            <circle cx="1107" cy="558" r="7" fill="#059669" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="920" y="638" width="374" height="52" rx="12" fill="#059669" />
            <text
              x="1107"
              y="665"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="20"
              fontWeight="800"
              fill="#ffffff">
              Ethernet 0（J11 · GMAC0）
            </text>

            {/* Subtle guidance callout on left side */}
            <rect x="26" y="638" width="868" height="52" rx="12" className={styles.locatorHintBox} />
            <text
              x="460"
              y="665"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="18"
              fontWeight="700"
              className={styles.locatorHintText}>
              建议单口逐一插线测试，通过 ip -br link 与 carrier 确认物理网口与 eth0 / eth1 对应关系
            </text>
          </>
        ) : (
          <>
            {/* DC IN (original x=248..386 -> scaled 1280/1320=0.9697: x=125..258, y=389..538) */}
            <rect
              x="122"
              y="386"
              width="140"
              height="156"
              rx="12"
              fill="rgba(220, 38, 38, 0.14)"
              stroke="#dc2626"
              strokeWidth="4"
            />
            <line x1="192" y1="542" x2="192" y2="636" stroke="#dc2626" strokeWidth="3.5" />
            <circle cx="192" cy="542" r="7" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="20" y="636" width="340" height="54" rx="12" fill="#dc2626" />
            <text
              x="190"
              y="664"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="19"
              fontWeight="800"
              fill="#ffffff">
              1. DC IN（12V 主电源）
            </text>

            {/* USB OTG+UART0 (x=305..358, y=368..558) */}
            <rect
              x="302"
              y="366"
              width="58"
              height="194"
              rx="10"
              fill="rgba(2, 132, 199, 0.16)"
              stroke="#0284c7"
              strokeWidth="4.5"
            />
            <path d="M 331 560 V 608 H 615 V 636" fill="none" stroke="#0284c7" strokeWidth="3.5" />
            <circle cx="331" cy="560" r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="380" y="636" width="470" height="54" rx="12" fill="#0284c7" />
            <text
              x="615"
              y="664"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="19"
              fontWeight="800"
              fill="#ffffff">
              2. USB OTG+UART0（插串口分线器）
            </text>

            {/* RESET button (x=378..444, y=220..268) */}
            <rect
              x="376"
              y="218"
              width="70"
              height="52"
              rx="10"
              fill="rgba(217, 119, 6, 0.18)"
              stroke="#d97706"
              strokeWidth="4"
            />
            <line x1="411" y1="218" x2="411" y2="68" stroke="#d97706" strokeWidth="3.5" />
            <circle cx="411" cy="218" r="6.5" fill="#d97706" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="206" y="16" width="330" height="52" rx="12" fill="#d97706" />
            <text
              x="371"
              y="43"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="19"
              fontWeight="800"
              fill="#ffffff">
              RESET 键（复位重看日志）
            </text>

            {/* FEL button (x=502..568, y=218..270) */}
            <rect
              x="502"
              y="218"
              width="70"
              height="52"
              rx="10"
              fill="rgba(124, 58, 237, 0.18)"
              stroke="#7c3aed"
              strokeWidth="4"
            />
            <path d="M 537 218 V 68 H 596" fill="none" stroke="#7c3aed" strokeWidth="3.5" />
            <circle cx="537" cy="218" r="6.5" fill="#7c3aed" stroke="#ffffff" strokeWidth="2.5" />
            <rect x="572" y="16" width="388" height="52" rx="12" fill="#7c3aed" />
            <text
              x="766"
              y="43"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="19"
              fontWeight="800"
              fill="#ffffff">
              FEL 键（按住上电进入刷机模式）
            </text>

            {/* USB HOST note */}
            <rect x="870" y="636" width="430" height="54" rx="12" className={styles.locatorHintBox} />
            <text
              x="1085"
              y="664"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="18"
              fontWeight="700"
              className={styles.locatorHintText}>
              分线器尾端母口同步支持 ADB / FEL
            </text>
          </>
        )}
      </svg>
      <figcaption className={styles.locatorCaption}>
        {isEth
          ? 'OmniGate-T153 前侧双千兆以太网口实物定位（左：Ethernet 1 / 右：Ethernet 0）'
          : 'OmniGate-T153 前侧供电、UART0 调试口（USB2）与 RESET / FEL 按键实物定位'}
      </figcaption>
    </figure>
  );
}

/**
 * OmniGate-T153 USB-C UART0 Splitter & 3-Wire Connection Guide (modeled on HPM6E70 HardwareWiringGuide).
 */
export function T153UartWiringGuide() {
  const shadowFilterId = useId();
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [splitterSide, setSplitterSide] = useState('uart');

  const uartImgUrl = useBaseUrl('/img/wiring/usbtoolbox-uart-3d.png');
  const splitterUartImgUrl = useBaseUrl('/img/wiring/avaota-splitter-uart-3d.webp');
  const splitterUsbcImgUrl = useBaseUrl('/img/wiring/avaota-splitter-usbc-3d.webp');

  const activeId = hoveredId || selectedId;
  const activeWire = UART_WIRES.find((w) => w.id === activeId) || null;
  const selectedIndex = UART_WIRES.findIndex((w) => w.id === selectedId);

  const handleToggleWire = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleStep = (delta) => {
    if (selectedIndex < 0) {
      setSelectedId(delta > 0 ? UART_WIRES[0].id : UART_WIRES[UART_WIRES.length - 1].id);
      return;
    }
    const nextIdx = (selectedIndex + delta + UART_WIRES.length) % UART_WIRES.length;
    setSelectedId(UART_WIRES[nextIdx].id);
  };

  return (
    <section className={styles.root} aria-label="OmniGate-T153 USB-C 串口分线器与 UART0 三线接法示意图">
      <div className={styles.header}>
        <div className={styles.headerTitleGroup}>
          <span className={styles.modePill}>UART0 · 3 根线</span>
          <span className={styles.headerTitle}>
            USB-C 串口分线器引脚定位与接线图（按 1 / 2 / 3 交叉连接 RX ↔ TX）
          </span>
        </div>
      </div>

      <div className={styles.stage}>
        {/* Left Panel: USB-to-UART tool (100ASK USBToolBox 3D demo) */}
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <span className={styles.panelTitle}>串口工具端 · UART 排针（以 USBToolBox 为例）</span>
            <span className={styles.panelSub}>
              USBToolBox 非标配，如需购买请联系客服；任意 3.3V USB 转串口模块接法相同，电源针（3V3 / 5V）不接
            </span>
          </div>

          <div className={styles.svgWrap}>
            <svg
              className={styles.stageSvg}
              viewBox="0 0 974 565"
              role="img"
              aria-label="USBToolBox 7 针 UART1 排针引脚定位图">
              <image href={uartImgUrl} x="0" y="90" width="974" height="475" />

              {/* P1 3V3 explicitly unused */}
              <g style={{ opacity: activeId ? 0.25 : 0.9 }}>
                <path
                  d="M 122 73 C 122 195, 479 195, 479 314"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                />
                <circle cx="479" cy="314" r="17" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3.5" />
                <text
                  x="479"
                  y="315"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="21"
                  fontWeight="900"
                  fill="#64748b">
                  ×
                </text>
                <rect
                  x="18"
                  y="20"
                  width="208"
                  height="54"
                  rx="13"
                  fill="#f8fafc"
                  stroke="#94a3b8"
                  strokeWidth="2.6"
                  strokeDasharray="6 4"
                />
                <text
                  x="122"
                  y="48"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="24"
                  fontWeight="800"
                  fill="#64748b"
                  fontFamily="ui-monospace, Consolas, 'Microsoft YaHei', sans-serif">
                  P1 3V3 不接
                </text>
              </g>

              {UART_WIRES.map((w) => {
                const isFocused = !activeId || activeId === w.id;
                const op = isFocused ? 1 : 0.16;
                const py = w.uy + 90;
                const pillW = 216;
                const pillH = 54;
                const anchorY = w.badgeY + pillH / 2;

                return (
                  <g
                    key={w.id}
                    className={styles.pinTarget}
                    style={{ opacity: op }}
                    onMouseEnter={() => setHoveredId(w.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleToggleWire(w.id)}>
                    <path
                      d={`M ${w.badgeX} ${anchorY} C ${w.badgeX} ${(anchorY + py) / 2}, ${w.ux} ${(anchorY + py) / 2}, ${w.ux} ${py}`}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="7.5"
                      strokeLinecap="round"
                      strokeOpacity="0.92"
                    />
                    <path
                      d={`M ${w.badgeX} ${anchorY} C ${w.badgeX} ${(anchorY + py) / 2}, ${w.ux} ${(anchorY + py) / 2}, ${w.ux} ${py}`}
                      fill="none"
                      stroke={w.color}
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    <circle
                      cx={w.ux}
                      cy={py}
                      r={activeId === w.id ? 24 : 20}
                      fill={w.color}
                      stroke="#ffffff"
                      strokeWidth="4"
                    />
                    <text
                      x={w.ux}
                      y={py + 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="24"
                      fontWeight="900"
                      fill="#ffffff"
                      fontFamily="ui-monospace, Consolas, sans-serif">
                      {w.num}
                    </text>

                    <rect
                      x={w.badgeX - pillW / 2}
                      y={w.badgeY - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx="13"
                      fill={activeId === w.id ? w.color : '#ffffff'}
                      stroke={w.color}
                      strokeWidth="3"
                    />
                    <circle
                      cx={w.badgeX - pillW / 2 + 28}
                      cy={w.badgeY}
                      r="16"
                      fill={activeId === w.id ? '#ffffff' : w.color}
                    />
                    <text
                      x={w.badgeX - pillW / 2 + 28}
                      y={w.badgeY + 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="21"
                      fontWeight="900"
                      fill={activeId === w.id ? w.color : '#ffffff'}
                      fontFamily="ui-monospace, Consolas, sans-serif">
                      {w.num}
                    </text>
                    <text
                      x={w.badgeX + 18}
                      y={w.badgeY + 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="24"
                      fontWeight="800"
                      fill={activeId === w.id ? '#ffffff' : w.color}
                      fontFamily="ui-monospace, Consolas, 'Microsoft YaHei', sans-serif">
                      {w.leftLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Panel: AvaotaUART USB-C Splitter (Front 3-Pin UART / Back USB-C Pass-through) */}
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <div className={styles.panelHeadRow}>
              <span className={styles.panelTitle}>开发板端 · USB-C 串口分线器</span>
              <div className={styles.flipSwitch} role="group" aria-label="切换分线器正反面视图">
                <button
                  type="button"
                  aria-pressed={splitterSide === 'uart'}
                  className={`${styles.flipBtn} ${splitterSide === 'uart' ? styles.flipBtnActive : ''}`}
                  onClick={() => setSplitterSide('uart')}>
                  正面 · 3-Pin 串口座
                </button>
                <button
                  type="button"
                  aria-pressed={splitterSide === 'usbc'}
                  className={`${styles.flipBtn} ${splitterSide === 'usbc' ? styles.flipBtnActive : ''}`}
                  onClick={() => setSplitterSide('usbc')}>
                  背面 · USB-C 母口
                </button>
              </div>
            </div>
            <span className={styles.panelSub}>
              {splitterSide === 'uart'
                ? '右侧 USB-C 公头直插开发板 USB OTG+UART0 口，左侧白色 3-Pin 座按 1 / 2 / 3 引出 UART0'
                : '背面尾部 USB-C 母口可同步接入数据线至电脑，实现 ADB 调试与 FEL 固件烧录'}
            </span>
          </div>

          <div className={styles.svgWrap}>
            <svg
              className={styles.stageSvg}
              viewBox="0 0 974 565"
              role="img"
              aria-label={
                splitterSide === 'uart'
                  ? 'USB-C 串口分线器正面 3-Pin UART 接口定义图'
                  : 'USB-C 串口分线器背面 USB-C 数据直通母口示意图'
              }>
              <defs>
                <filter id={shadowFilterId} x="-8%" y="-14%" width="116%" height="136%">
                  <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0f2942" floodOpacity="0.18" />
                </filter>
              </defs>

              {splitterSide === 'uart' ? (
                <>
                  {/* 3D Green Splitter (600x303 -> scaled 480x242) */}
                  <image
                    href={splitterUartImgUrl}
                    x="328"
                    y="128"
                    width="480"
                    height="242"
                    filter={`url(#${shadowFilterId})`}
                  />

                  {/* Right plug callout */}
                  <g style={{ opacity: activeId ? 0.35 : 0.96 }}>
                    <path
                      d="M 808 249 H 826 V 96"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3.2"
                      strokeDasharray="6 4"
                    />
                    <circle cx="808" cy="249" r="6" fill="#059669" />
                    <rect x="698" y="34" width="256" height="62" rx="13" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
                    <text
                      x="826"
                      y="56"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="21"
                      fontWeight="900"
                      fill="#047857">
                      插入开发板 USB2 口
                    </text>
                    <text
                      x="826"
                      y="81"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="17"
                      fontWeight="700"
                      fill="#059669">
                      （USB OTG+UART0）
                    </text>
                  </g>

                  {/* 3 synced pin pills wired to Pins 1, 2, 3 on the white socket */}
                  {UART_WIRES.map((w, idx) => {
                    const isFocused = !activeId || activeId === w.id;
                    const op = isFocused ? 1 : 0.2;
                    const rowActive = activeId === w.id;
                    const pillY = [110, 212, 314][idx];
                    const pillCy = pillY + 28;
                    const pinY = [204, 249, 294][idx];

                    return (
                      <g
                        key={w.id}
                        className={styles.pinTarget}
                        style={{ opacity: op }}
                        onMouseEnter={() => setHoveredId(w.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleToggleWire(w.id)}>
                        <path
                          d={`M 272 ${pillCy} C 304 ${pillCy}, 302 ${pinY}, 334 ${pinY}`}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeOpacity="0.92"
                        />
                        <path
                          d={`M 272 ${pillCy} C 304 ${pillCy}, 302 ${pinY}, 334 ${pinY}`}
                          fill="none"
                          stroke={w.color}
                          strokeWidth={rowActive ? 5 : 3.8}
                          strokeLinecap="round"
                        />
                        <circle
                          cx="334"
                          cy={pinY}
                          r={rowActive ? 11.5 : 9}
                          fill={w.color}
                          stroke="#ffffff"
                          strokeWidth="3"
                        />

                        <rect
                          x="22"
                          y={pillY}
                          width="250"
                          height="56"
                          rx="12"
                          fill={rowActive ? w.color : '#ffffff'}
                          stroke={w.color}
                          strokeWidth="3.2"
                        />
                        <circle cx="52" cy={pillCy} r="16" fill={rowActive ? '#ffffff' : w.color} />
                        <text
                          x="52"
                          y={pillCy + 1}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="21"
                          fontWeight="900"
                          fill={rowActive ? w.color : '#ffffff'}
                          fontFamily="ui-monospace, Consolas, sans-serif">
                          {w.num}
                        </text>
                        <text
                          x="80"
                          y={pillCy + 1}
                          dominantBaseline="central"
                          fontSize="23"
                          fontWeight="900"
                          fill={rowActive ? '#ffffff' : '#0f2942'}
                          fontFamily="ui-monospace, Consolas, sans-serif">
                          {w.dot ? '• ' : ''}
                          {w.padName}
                        </text>
                        <text
                          x="258"
                          y={pillCy + 1}
                          textAnchor="end"
                          dominantBaseline="central"
                          fontSize="20"
                          fontWeight="800"
                          fill={rowActive ? '#ffffff' : w.color}
                          fontFamily="ui-monospace, Consolas, sans-serif">
                          → {w.leftLabel.split(' · ')[1]}
                        </text>
                      </g>
                    );
                  })}

                  <text
                    x="487"
                    y="466"
                    textAnchor="middle"
                    fontSize="21"
                    fontWeight="800"
                    className={styles.svgNotePrimary}>
                    以白座 1 / 2 / 3 丝印为准交叉接线，切勿按线色盲猜
                  </text>
                  <text
                    x="487"
                    y="512"
                    textAnchor="middle"
                    fontSize="21"
                    fontWeight="800"
                    fill="#dc2626">
                    插入方向：白座朝左（面向 DC IN），插反无串口输出
                  </text>
                </>
              ) : (
                <>
                  {/* Reverse side: AvaotaUART / USB female + BOARD male (600x254 -> 520x220) */}
                  <image
                    href={splitterUsbcImgUrl}
                    x="227"
                    y="148"
                    width="520"
                    height="220"
                    filter={`url(#${shadowFilterId})`}
                  />

                  {/* Left: USB-C Female port -> PC data cable */}
                  <rect x="20" y="34" width="444" height="72" rx="13" fill="#eff6ff" stroke="#0284c7" strokeWidth="3" />
                  <text
                    x="242"
                    y="58"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="21"
                    fontWeight="900"
                    fill="#0369a1">
                    左侧 USB-C 母口（标 USB）
                  </text>
                  <text
                    x="242"
                    y="86"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="17"
                    fontWeight="700"
                    fill="#0284c7">
                    接数据线连主机（ADB 调试 / FEL 烧录）
                  </text>
                  <path d="M 218 106 V 258 H 242" fill="none" stroke="#0284c7" strokeWidth="3.5" />
                  <circle cx="242" cy="258" r="7" fill="#0284c7" />

                  {/* Right: BOARD Male plug -> OmniGate USB2 */}
                  <rect x="510" y="34" width="444" height="72" rx="13" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
                  <text
                    x="732"
                    y="58"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="21"
                    fontWeight="900"
                    fill="#047857">
                    右侧 USB-C 公头（标 BOARD）
                  </text>
                  <text
                    x="732"
                    y="86"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="17"
                    fontWeight="700"
                    fill="#059669">
                    直插前侧 USB OTG+UART0 接口
                  </text>
                  <path d="M 756 106 V 258 H 732" fill="none" stroke="#059669" strokeWidth="3.5" />
                  <circle cx="732" cy="258" r="7" fill="#059669" />

                  <text
                    x="487"
                    y="456"
                    textAnchor="middle"
                    fontSize="21"
                    fontWeight="800"
                    className={styles.svgNotePrimary}>
                    单根分线器同时拆出 UART0 串口与 USB0（ADB / FEL）通道，互不干扰
                  </text>
                  <text
                    x="487"
                    y="502"
                    textAnchor="middle"
                    fontSize="20"
                    fontWeight="700"
                    className={styles.svgNoteWarn}>
                    开发板主供电请接前侧 DC IN 12V 电源口，勿仅依赖电脑 USB 驱动满载外设
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* 3 Wire Cards */}
      <div className={styles.wireStrip}>
        <div className={styles.wireColHint}>选择任意一根线，左右两图同步高亮对应针脚：</div>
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
                onClick={() => handleToggleWire(w.id)}>
                <div className={styles.wireCardTop}>
                  <span className={styles.numBadge}>{w.num}</span>
                  <span className={styles.wireSignal}>{w.signal}</span>
                </div>
                <div className={styles.wireMap}>
                  <span>{w.leftPin}</span>
                  <span className={styles.wireArrow}>↔</span>
                  <span>{w.rightHole}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step-by-step Guidance Footer */}
      <div className={styles.guideBar}>
        <div className={styles.guideCopy}>
          <span
            className={styles.guideStepBadge}
            style={{ background: activeWire ? activeWire.color : 'var(--ifm-color-primary)' }}>
            {activeWire ? activeWire.num : '总览'}
          </span>
          <span className={styles.guideText}>
            {activeWire
              ? activeWire.guide
              : '共接 3 根线：分线器第 1 脚 RX 接串口工具 TXD，第 2 脚 TX 接 RXD，第 3 脚 GND 接 GND；串口工具的 3V3 / 5V 电源针不接。'}
          </span>
        </div>

        <div className={styles.guideControls}>
          {selectedId && (
            <button type="button" className={styles.ctrlBtn} onClick={() => setSelectedId(null)}>
              显示全部
            </button>
          )}
          <button type="button" className={styles.ctrlBtn} onClick={() => handleStep(-1)}>
            ← 上一根
          </button>
          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.ctrlBtnPrimary}`}
            onClick={() => handleStep(1)}>
            下一根 →
          </button>
        </div>
      </div>
    </section>
  );
}

export default T153UartWiringGuide;
