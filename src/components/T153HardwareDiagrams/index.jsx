import React, { useState, useEffect } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/**
 * 1. Coreboard Datasheet Overview Card (PCB photo + structured key specs grid)
 */
export function CoreboardOverviewCard() {
  const imgUrl = useBaseUrl('/img/t153-coreboard.png');
  const specs = [
    { k: '主控芯片', v: 'Allwinner T153MX-BCX' },
    { k: '处理器架构', v: '4× Arm Cortex-A7 + RISC-V E907' },
    { k: '内存 / 闪存', v: 'DDR4 (≤ 4 GB) · eMMC 5.1 (≤ 64 GB)' },
    { k: '封装与尺寸', v: '32.00 × 32.00 mm · 140-Pin 0.85 mm 邮票孔' },
    { k: '主供电输入', v: '单路 DC 5.0V (Pin 111 / Pin 112 并联)' },
    { k: 'IO 电压域', v: '1.8V (PA/PD/PE/PF/PK) · 3.3V (PB/PG/PJ)' },
  ];

  return (
    <div className={styles.overviewCard}>
      <div className={styles.overviewMedia}>
        <img
          src={imgUrl}
          alt="mCore-T153MX 核心板正面实物图"
          className={styles.overviewImg}
          width={256}
          height={256}
        />
        <div className={styles.dimTag}>32.00 × 32.00 mm · 140-Pin 邮票孔</div>
      </div>

      <div className={styles.overviewSpecs}>
        <div className={styles.overviewHeader}>
          <span className={styles.modelBadge}>SOM</span>
          <strong className={styles.modelTitle}>mCore-T153MX 工业核心板</strong>
        </div>
        <div className={styles.specGrid}>
          {specs.map((item) => (
            <div key={item.k} className={styles.specItem}>
              <span className={styles.specKey}>{item.k}</span>
              <span className={styles.specVal}>{item.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 2. mCore-T153MX System Block Diagram (Engineering Datasheet SVG)
 */
export function CoreboardBlockDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 960 430"
        className={styles.svg}
        role="img"
        aria-labelledby="t153-core-block-title"
      >
        <title id="t153-core-block-title">mCore-T153MX 核心板硬件系统架构框图</title>
        <defs>
          <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowBlue} />
          </marker>
          <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowGreen} />
          </marker>
          <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowAmber} />
          </marker>
        </defs>

        {/* Center Coreboard Boundary */}
        <rect x="278" y="20" width="404" height="390" rx="16" className={styles.somContainer} />
        <text x="480" y="45" textAnchor="middle" className={styles.somTitle}>
          mCore-T153MX 核心板 (32.00 × 32.00 mm · 140-Pin 0.85 mm 邮票孔)
        </text>

        {/* Top row inside SOM: Power + Clocks */}
        <rect x="298" y="62" width="174" height="62" rx="10" className={styles.boxAmber} />
        <text x="385" y="84" textAnchor="middle" className={styles.boxTitle}>多路 DC-DC / LDO</text>
        <text x="385" y="102" textAnchor="middle" className={styles.boxSub}>5V 输入 → CPU / SYS / DRAM</text>
        <text x="385" y="116" textAnchor="middle" className={styles.boxSub}>板载 3.3V · 1.8V · LDOA</text>

        <rect x="488" y="62" width="174" height="62" rx="10" className={styles.boxPurple} />
        <text x="575" y="84" textAnchor="middle" className={styles.boxTitle}>系统与 RTC 时钟</text>
        <text x="575" y="102" textAnchor="middle" className={styles.boxSub}>24 MHz DCXO 主晶振</text>
        <text x="575" y="116" textAnchor="middle" className={styles.boxSub}>32.768 kHz RTC 晶振</text>

        {/* Vertical arrows from Power/Clock to SoC */}
        <line x1="385" y1="124" x2="385" y2="152" className={styles.lineAmber} markerEnd="url(#arr-amber)" />
        <line x1="575" y1="124" x2="575" y2="152" className={styles.lineBlue} markerEnd="url(#arr-blue)" />

        {/* Central SoC Block */}
        <rect x="308" y="156" width="344" height="122" rx="12" className={styles.boxSoc} />
        <text x="480" y="182" textAnchor="middle" className={styles.socHeading}>Allwinner T153MX-BCX</text>
        <rect x="324" y="196" width="150" height="66" rx="8" className={styles.subCoreA7} />
        <text x="399" y="218" textAnchor="middle" className={styles.subCoreTitle}>4× Arm Cortex-A7</text>
        <text x="399" y="236" textAnchor="middle" className={styles.subCoreSub}>Tina Linux 5.0</text>
        <text x="399" y="251" textAnchor="middle" className={styles.subCoreSub}>Linux 5.10.198</text>

        <rect x="486" y="196" width="150" height="66" rx="8" className={styles.subCoreE907} />
        <text x="561" y="218" textAnchor="middle" className={styles.subCoreTitle}>RISC-V E907</text>
        <text x="561" y="236" textAnchor="middle" className={styles.subCoreSub}>FreeRTOS 实时核</text>
        <text x="561" y="251" textAnchor="middle" className={styles.subCoreSub}>MSGBOX / RPMsg</text>

        {/* Bottom row inside SOM: DDR4 + eMMC */}
        <line x1="385" y1="278" x2="385" y2="322" className={styles.lineBlue} markerStart="url(#arr-blue)" markerEnd="url(#arr-blue)" />
        <line x1="575" y1="278" x2="575" y2="322" className={styles.lineGreen} markerStart="url(#arr-green)" markerEnd="url(#arr-green)" />

        <rect x="298" y="326" width="174" height="64" rx="10" className={styles.boxBlue} />
        <text x="385" y="349" textAnchor="middle" className={styles.boxTitle}>DDR4 高速内存</text>
        <text x="385" y="367" textAnchor="middle" className={styles.boxSub}>1.20V · 平台支持上限 4 GB</text>
        <text x="385" y="381" textAnchor="middle" className={styles.boxSub}>实际容量按 SKU 装配</text>

        <rect x="488" y="326" width="174" height="64" rx="10" className={styles.boxGreen} />
        <text x="575" y="349" textAnchor="middle" className={styles.boxTitle}>eMMC 5.1 闪存</text>
        <text x="575" y="367" textAnchor="middle" className={styles.boxSub}>SDC2 · 平台支持上限 64 GB</text>
        <text x="575" y="381" textAnchor="middle" className={styles.boxSub}>VCC_PC 1.8V / FLASH 3.3V</text>

        {/* Left External Interfaces */}
        <rect x="16" y="64" width="214" height="82" rx="10" className={styles.boxExt} />
        <text x="123" y="88" textAnchor="middle" className={styles.boxTitle}>双千兆以太网 RGMII</text>
        <text x="123" y="108" textAnchor="middle" className={styles.boxSub}>GMAC0：PA4–PA19 (1.8V)</text>
        <text x="123" y="126" textAnchor="middle" className={styles.boxSub}>GMAC1：PG0–PG15 (3.3V)</text>
        <line x1="230" y1="105" x2="306" y2="188" className={styles.lineGreen} markerStart="url(#arr-green)" markerEnd="url(#arr-green)" />

        <rect x="16" y="174" width="214" height="82" rx="10" className={styles.boxExt} />
        <text x="123" y="198" textAnchor="middle" className={styles.boxTitle}>工业现场总线</text>
        <text x="123" y="218" textAnchor="middle" className={styles.boxSub}>2× CAN FD (PJ12–PJ15 · 3.3V)</text>
        <text x="123" y="236" textAnchor="middle" className={styles.boxSub}>UART0/5/7/8 · RS485 (PB/PJ)</text>
        <line x1="230" y1="215" x2="306" y2="215" className={styles.lineGreen} markerStart="url(#arr-green)" markerEnd="url(#arr-green)" />

        <rect x="16" y="284" width="214" height="82" rx="10" className={styles.boxExt} />
        <text x="123" y="308" textAnchor="middle" className={styles.boxTitle}>无线与通用低速总线</text>
        <text x="123" y="328" textAnchor="middle" className={styles.boxSub}>SDIO Wi-Fi (PE 1.8V) · I2S0 (PB)</text>
        <text x="123" y="346" textAnchor="middle" className={styles.boxSub}>SPI · I2C (TWI) · PWM · GPADC</text>
        <line x1="230" y1="325" x2="306" y2="245" className={styles.lineGreen} markerStart="url(#arr-green)" markerEnd="url(#arr-green)" />

        {/* Right External Interfaces */}
        <rect x="730" y="64" width="214" height="82" rx="10" className={styles.boxExt} />
        <text x="837" y="88" textAnchor="middle" className={styles.boxTitle}>多路显示与触摸</text>
        <text x="837" y="108" textAnchor="middle" className={styles.boxSub}>MIPI DSI 4-Lane / RGB666 / SPI1</text>
        <text x="837" y="126" textAnchor="middle" className={styles.boxSub}>PD (1.8V) · 电容/电阻触摸</text>
        <line x1="654" y1="188" x2="730" y2="105" className={styles.lineBlue} markerStart="url(#arr-blue)" markerEnd="url(#arr-blue)" />

        <rect x="730" y="174" width="214" height="82" rx="10" className={styles.boxExt} />
        <text x="837" y="198" textAnchor="middle" className={styles.boxTitle}>双路 MIPI CSI 摄像头</text>
        <text x="837" y="218" textAnchor="middle" className={styles.boxSub}>MCSIA + MCSIB (2× 2-Lane)</text>
        <text x="837" y="236" textAnchor="middle" className={styles.boxSub}>PK0–PK11 · I2C/GPIO (1.8V)</text>
        <line x1="654" y1="215" x2="730" y2="215" className={styles.lineBlue} markerStart="url(#arr-blue)" markerEnd="url(#arr-blue)" />

        <rect x="730" y="284" width="214" height="82" rx="10" className={styles.boxExt} />
        <text x="837" y="308" textAnchor="middle" className={styles.boxTitle}>USB · 存储 · 音频 · 控制</text>
        <text x="837" y="328" textAnchor="middle" className={styles.boxSub}>USB0 OTG · USB1 Host · SDC0 TF</text>
        <text x="837" y="346" textAnchor="middle" className={styles.boxSub}>LINEOUT 差分音频 · RESET / FEL</text>
        <line x1="654" y1="245" x2="730" y2="325" className={styles.lineBlue} markerStart="url(#arr-blue)" markerEnd="url(#arr-blue)" />
      </svg>
      <figcaption className={styles.caption}>图 1：mCore-T153MX 核心板内部架构与 140-Pin 对外扩展总线框图</figcaption>
    </figure>
  );
}

/**
 * 3. mCore-T153MX Power Rail & IO Voltage Domain Tree (from POWER_ASSIGNMENT.SchDoc)
 */
export function CoreboardPowerDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 960 390"
        className={styles.svg}
        role="img"
        aria-labelledby="t153-core-pwr-title"
      >
        <title id="t153-core-pwr-title">mCore-T153MX 核心板电源与 IO 电压域分配图</title>
        <defs>
          <marker id="parr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowRed} />
          </marker>
          <marker id="parr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowAmber} />
          </marker>
          <marker id="parr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowBlue} />
          </marker>
          <marker id="parr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowPurple} />
          </marker>
        </defs>

        {/* Leftmost 5V input */}
        <rect x="16" y="148" width="136" height="94" rx="12" className={styles.boxRed} />
        <text x="84" y="176" textAnchor="middle" className={styles.boxTitle}>VCC_5V 输入</text>
        <text x="84" y="196" textAnchor="middle" className={styles.boxSub}>Pin 111 / Pin 112</text>
        <text x="84" y="214" textAnchor="middle" className={styles.boxSub}>单路 5.0V ±5%</text>
        <text x="84" y="230" textAnchor="middle" className={styles.boxSub}>核心板唯一主电源</text>

        {/* Branch lines from 5V to 3 rails */}
        <path d="M 152 178 H 184 V 78 H 214" fill="none" className={styles.lineRed} markerEnd="url(#parr-red)" />
        <path d="M 152 195 H 214" fill="none" className={styles.lineRed} markerEnd="url(#parr-red)" />
        <path d="M 152 212 H 184 V 326 H 214" fill="none" className={styles.lineRed} markerEnd="url(#parr-red)" />

        {/* Middle column: 3 coreboard voltage rails */}
        <rect x="218" y="36" width="166" height="84" rx="10" className={styles.boxAmber} />
        <text x="301" y="60" textAnchor="middle" className={styles.boxTitle}>VCC_3V3 (3.3V)</text>
        <text x="301" y="79" textAnchor="middle" className={styles.boxSub}>核心板 DC-DC 输出</text>
        <text x="301" y="96" textAnchor="middle" className={styles.boxSub}>引出 Pin 136 (仅参考)</text>
        <text x="301" y="111" textAnchor="middle" className={styles.boxSub}>经 D1 供内部 LDOA_IN</text>

        <rect x="218" y="156" width="166" height="80" rx="10" className={styles.boxBlue} />
        <text x="301" y="180" textAnchor="middle" className={styles.boxTitle}>VCC_1V8 (1.8V)</text>
        <text x="301" y="199" textAnchor="middle" className={styles.boxSub}>外部 LDO 稳压输出</text>
        <text x="301" y="216" textAnchor="middle" className={styles.boxSub}>供多数高速 IO 与模拟域</text>

        <rect x="218" y="286" width="166" height="80" rx="10" className={styles.boxPurple} />
        <text x="301" y="310" textAnchor="middle" className={styles.boxTitle}>VCC18_LDOA (1.8V)</text>
        <text x="301" y="329" textAnchor="middle" className={styles.boxSub}>芯片内部 LDOA 输出</text>
        <text x="301" y="346" textAnchor="middle" className={styles.boxSub}>引出 Pin 135 (严禁带载)</text>

        {/* Arrows from middle rails to right IO domains */}
        {/* 3.3V fixed & selectable */}
        <path d="M 384 60 H 400 V 46 H 474" fill="none" className={styles.lineAmber} markerEnd="url(#parr-amber)" />
        <path d="M 384 96 H 400 V 115 H 474" fill="none" className={styles.lineAmber} markerEnd="url(#parr-amber)" />
        {/* 1.8V selectable & fixed */}
        <path d="M 384 182 H 400 V 187 H 474" fill="none" className={styles.lineBlue} markerEnd="url(#parr-blue)" />
        <path d="M 384 214 H 400 V 256 H 474" fill="none" className={styles.lineBlue} markerEnd="url(#parr-blue)" />
        {/* LDOA */}
        <path d="M 384 326 H 474" fill="none" className={styles.linePurple} markerEnd="url(#parr-purple)" />

        {/* Clean resistor pill badges seated directly on horizontal runs */}
        <rect x="405" y="106" width="60" height="18" rx="5" className={styles.resPillAmber} />
        <text x="435" y="118.5" textAnchor="middle" className={styles.resLabel}>R48/R49</text>
        <rect x="403" y="178" width="64" height="18" rx="5" className={styles.resPillBlue} />
        <text x="435" y="190.5" textAnchor="middle" className={styles.resLabel}>R30/39-41</text>

        {/* Right column: 5 clean domain boxes */}
        <rect x="478" y="18" width="466" height="58" rx="10" className={styles.boxAmber} />
        <text x="494" y="40" className={styles.boxTitleLeft}>固定 3.3V 域（不可更改）</text>
        <text x="494" y="60" className={styles.boxSubLeft}>VCC_IO (PB0–PB14 串口/I2C/I2S) · VCC33_USB0/1 · eMMC VCC_FLASH</text>

        <rect x="478" y="86" width="466" height="58" rx="10" className={styles.boxAmberDashed} />
        <text x="494" y="108" className={styles.boxTitleLeft}>默认 3.3V 域（0Ω 选贴可改 1.8V：R46/R47 NC）</text>
        <text x="494" y="128" className={styles.boxSubLeft}>VCC_PG (PG0–PG15 · GMAC1) · VCC_PJ (PJ0–PJ15 · CAN/RS485/触摸)</text>

        <rect x="478" y="156" width="466" height="62" rx="10" className={styles.boxBlueDashed} />
        <text x="494" y="178" className={styles.boxTitleLeft}>默认 1.8V 域（0Ω 选贴可改 3.3V：R42–R45 NC）</text>
        <text x="494" y="196" className={styles.boxSubLeft}>VCC_PA (GMAC0) · VCC_PD (MIPI DSI/LCD) · VCC_PE (SDIO) · VCC_PK (MIPI CSI)</text>
        <text x="494" y="211" className={styles.boxWarnLeft}>注意：使用 MIPI DSI / LVDS / MIPI CSI 时对应 Bank 必须保持 1.8V</text>

        <rect x="478" y="228" width="466" height="58" rx="10" className={styles.boxBlue} />
        <text x="494" y="250" className={styles.boxTitleLeft}>固定 1.8V 域（不可更改）</text>
        <text x="494" y="270" className={styles.boxSubLeft}>VCC18_PF (SDC0 TF 信号) · AVCC (PA0–PA3 / LINEOUT) · VCC_PC (eMMC) · ADC</text>

        <rect x="478" y="296" width="466" height="62" rx="10" className={styles.boxPurple} />
        <text x="494" y="318" className={styles.boxTitleLeft}>芯片内部 1.8V RTC / 控制域</text>
        <text x="494" y="336" className={styles.boxSubLeft}>VDD18_DRAM · VCC18_EFUSE · VCC_RTC (AP_RESET / FEL / AP_NMI)</text>
        <text x="494" y="351" className={styles.boxWarnLeft}>注意：AP_RESET / FEL / AP_NMI 严禁在底板上拉至 3.3V</text>
      </svg>
      <figcaption className={styles.caption}>图 2：mCore-T153MX 核心板内部电源分配与各 GPIO Bank 电压域</figcaption>
    </figure>
  );
}

/**
 * 4. mCore-T153MX 140-Pin 4-Edge Stamp-Hole Orientation & Functional Map
 * Aligned 1:1 with real hardware (T153-core正.jpg) & T153MX_CORE_140P_SMD CAD:
 * Pin 1 at bottom-right, CCW: E1 Right (1-35 ↑) -> E2 Top (36-70 ←) -> E3 Left (71-105 ↓) -> E4 Bottom (106-140 →)
 */
export function CoreboardFootprintDiagram() {
  const [hoverEdge, setHoverEdge] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);

  useEffect(() => {
    const onTableEdge = (e) => {
      const val = e.detail;
      setSelectedEdge(val && val !== 'all' ? Number(val) : null);
    };
    window.addEventListener('t153-table-edge-sync', onTableEdge);
    return () => window.removeEventListener('t153-table-edge-sync', onTableEdge);
  }, []);

  const activeEdge = hoverEdge ?? selectedEdge;

  const toggleEdge = (edgeId) => {
    const next = selectedEdge === edgeId ? null : edgeId;
    setSelectedEdge(next);
    window.dispatchEvent(new CustomEvent('t153-pinout-edge', { detail: next ? String(next) : 'all' }));
  };

  const edges = [
    {
      id: 1,
      code: 'E1',
      side: '右边沿',
      dir: '↑ 自下而上',
      range: 'Pin 1 – 35',
      accent: '#2563eb',
      groups: [
        { pins: '1–8', text: 'UART0 调试 · 蓝牙 PCM', v: '3.3V', vt: 'v33' },
        { pins: '9–24', text: 'GMAC1 千兆网口 (PG)', v: '3.3V', vt: 'v33' },
        { pins: '25–35', text: 'RGB / SPI1 LCD (PD)', v: '1.8V', vt: 'v18' },
      ],
    },
    {
      id: 2,
      code: 'E2',
      side: '顶边沿',
      dir: '← 自右向左',
      range: 'Pin 36 – 70',
      accent: '#7c3aed',
      groups: [
        { pins: '36–46', text: 'MIPI DSI 4-Lane (PD)', v: '1.8V', vt: 'v18' },
        { pins: '47–61', text: 'GMAC0 千兆网口 (PA)', v: '1.8V', vt: 'v18' },
        { pins: '62–70', text: 'Wi-Fi SDIO · CSI I2C', v: '1.8V', vt: 'v18' },
      ],
    },
    {
      id: 3,
      code: 'E3',
      side: '左边沿',
      dir: '↓ 自上而下',
      range: 'Pin 71 – 105',
      accent: '#059669',
      groups: [
        { pins: '71–82', text: '双路 MIPI CSI (PK)', v: '1.8V', vt: 'v18' },
        { pins: '83–88', text: 'USB0 / USB1 · 音频输出', v: '3.3V', vt: 'v33' },
        { pins: '89–105', text: 'GMAC0 · RESET · TF 卡', v: '1.8V', vt: 'v18' },
      ],
    },
    {
      id: 4,
      code: 'E4',
      side: '底边沿',
      dir: '→ 自左向右',
      range: 'Pin 106 – 140',
      accent: '#d97706',
      groups: [
        { pins: '106–112', text: 'TF 卡 · VCC_5V 主电源', v: '5V', vt: 'v5' },
        { pins: '113–130', text: '双 CAN FD · 双 RS485 · 触摸', v: '3.3V', vt: 'v33' },
        { pins: '131–140', text: 'FEL · 辅助电源 · 蓝牙', v: '3.3V', vt: 'v33' },
      ],
    },
  ];

  // SVG geometry for the real-orientation coreboard (viewBox 0..320)
  const C = 160;
  const H = 98; // half-size of 196×196 PCB square
  const CH = 7; // 45-deg chamfer
  const boardOctagon = [
    [C - H + CH, C - H],
    [C + H - CH, C - H],
    [C + H, C - H + CH],
    [C + H, C + H - CH],
    [C + H - CH, C + H],
    [C - H + CH, C + H],
    [C - H, C + H - CH],
    [C - H, C - H + CH],
  ]
    .map((p) => p.join(','))
    .join(' ');

  const pin1Corner = [
    [C + H - 15, C + H],
    [C + H, C + H - 15],
    [C + H, C + H - CH],
    [C + H - CH, C + H],
  ]
    .map((p) => p.join(','))
    .join(' ');

  const pinIndices = Array.from({ length: 35 }, (_, i) => i);
  const pinSpan = 174; // 35 pins along 196px edge

  const edgeOpacity = (id) => (activeEdge && activeEdge !== id ? 0.28 : 1);

  return (
    <figure className={styles.fpWrapper}>
      <div className={styles.fpLayout}>
        {/* Left: Crisp Hardware Footprint Blueprint */}
        <div className={styles.fpBoardPane}>
          <svg
            viewBox="0 0 320 320"
            className={styles.fpSvg}
            role="img"
            aria-labelledby="t153-footprint-title"
          >
            <title id="t153-footprint-title">mCore-T153MX 140-Pin 四边邮票孔俯视排布图</title>

            {/* PCB Body (real hardware orientation: T153 TL, DDR4 TR, eMMC BR, PMIC BL, Pin 1 BR) */}
            <polygon points={boardOctagon} className={styles.fpPcb} />

            {/* Subtle internal chip silhouettes matching real T153-core正.jpg */}
            <rect x={C - 72} y={C - 72} width={78} height={78} rx={4} className={styles.fpChipSoc} />
            <text x={C - 33} y={C - 36} textAnchor="middle" className={styles.fpChipTitle}>T153</text>
            <text x={C - 33} y={C - 22} textAnchor="middle" className={styles.fpChipSub}>4×A7 + E907</text>

            <rect x={C + 24} y={C - 72} width={48} height={78} rx={4} className={styles.fpChip} />
            <text x={C + 48} y={C - 30} textAnchor="middle" className={styles.fpChipSub}>DDR4</text>

            <rect x={C + 4} y={C + 18} width={72} height={62} rx={4} className={styles.fpChip} />
            <text x={C + 40} y={C + 52} textAnchor="middle" className={styles.fpChipSub}>eMMC</text>

            <rect x={C - 74} y={C + 24} width={66} height={54} rx={4} className={styles.fpChipPmic} />
            <text x={C - 41} y={C + 54} textAnchor="middle" className={styles.fpChipSub}>PMIC</text>

            {/* 140 Castellated Gold Pads (35 per edge) */}
            {pinIndices.map((i) => {
              const t = C - pinSpan / 2 + (i * pinSpan) / 34;
              return (
                <g key={`fp-p-${i}`}>
                  {/* E1 Right */}
                  <rect
                    x={C + H - 2.5}
                    y={t - 1.5}
                    width={6.5}
                    height={3}
                    rx={1.5}
                    className={activeEdge === 1 ? styles.fpPadHot : styles.fpPad}
                    style={{ opacity: edgeOpacity(1) }}
                  />
                  {/* E2 Top */}
                  <rect
                    x={t - 1.5}
                    y={C - H - 4}
                    width={3}
                    height={6.5}
                    rx={1.5}
                    className={activeEdge === 2 ? styles.fpPadHot : styles.fpPad}
                    style={{ opacity: edgeOpacity(2) }}
                  />
                  {/* E3 Left */}
                  <rect
                    x={C - H - 4}
                    y={t - 1.5}
                    width={6.5}
                    height={3}
                    rx={1.5}
                    className={activeEdge === 3 ? styles.fpPadHot : styles.fpPad}
                    style={{ opacity: edgeOpacity(3) }}
                  />
                  {/* E4 Bottom */}
                  <rect
                    x={t - 1.5}
                    y={C + H - 2.5}
                    width={3}
                    height={6.5}
                    rx={1.5}
                    className={activeEdge === 4 ? styles.fpPadHot : styles.fpPad}
                    style={{ opacity: edgeOpacity(4) }}
                  />
                </g>
              );
            })}

            {/* Pin 1 Chamfer Triangle (Bottom-Right) */}
            <polygon points={pin1Corner} className={styles.fpPin1Tri} />

            {/* 4 Clickable Edge Rail Bars + Direction Labels */}
            {/* E1 Right (Pin 1 bottom -> Pin 35 top) */}
            <g
              className={styles.fpEdgeGroup}
              style={{ opacity: edgeOpacity(1) }}
              onMouseEnter={() => setHoverEdge(1)}
              onMouseLeave={() => setHoverEdge(null)}
              onClick={() => toggleEdge(1)}
            >
              <rect x={C + H + 9} y={C - pinSpan / 2} width={3.5} height={pinSpan} rx={1.75} fill="#2563eb" />
              <rect x={C + H + 3} y={C - pinSpan / 2 - 4} width={44} height={pinSpan + 8} fill="transparent" />
              <text x={C + H + 20} y={C + 4} textAnchor="start" className={styles.fpEdgeTag} fill="#2563eb">E1 ↑</text>
              <text x={C + H + 10} y={C + pinSpan / 2 + 13} textAnchor="start" className={styles.fpCornerPin1}>1</text>
              <text x={C + H + 10} y={C - pinSpan / 2 - 6} textAnchor="start" className={styles.fpCornerNum}>35</text>
            </g>

            {/* E2 Top (Pin 36 right -> Pin 70 left) */}
            <g
              className={styles.fpEdgeGroup}
              style={{ opacity: edgeOpacity(2) }}
              onMouseEnter={() => setHoverEdge(2)}
              onMouseLeave={() => setHoverEdge(null)}
              onClick={() => toggleEdge(2)}
            >
              <rect x={C - pinSpan / 2} y={C - H - 12.5} width={pinSpan} height={3.5} rx={1.75} fill="#7c3aed" />
              <rect x={C - pinSpan / 2 - 4} y={C - H - 38} width={pinSpan + 8} height={34} fill="transparent" />
              <text x={C} y={C - H - 20} textAnchor="middle" className={styles.fpEdgeTag} fill="#7c3aed">← E2</text>
              <text x={C + pinSpan / 2} y={C - H - 20} textAnchor="end" className={styles.fpCornerNum}>36</text>
              <text x={C - pinSpan / 2} y={C - H - 20} textAnchor="start" className={styles.fpCornerNum}>70</text>
            </g>

            {/* E3 Left (Pin 71 top -> Pin 105 bottom) */}
            <g
              className={styles.fpEdgeGroup}
              style={{ opacity: edgeOpacity(3) }}
              onMouseEnter={() => setHoverEdge(3)}
              onMouseLeave={() => setHoverEdge(null)}
              onClick={() => toggleEdge(3)}
            >
              <rect x={C - H - 12.5} y={C - pinSpan / 2} width={3.5} height={pinSpan} rx={1.75} fill="#059669" />
              <rect x={C - H - 46} y={C - pinSpan / 2 - 4} width={44} height={pinSpan + 8} fill="transparent" />
              <text x={C - H - 20} y={C + 4} textAnchor="end" className={styles.fpEdgeTag} fill="#059669">E3 ↓</text>
              <text x={C - H - 10} y={C - pinSpan / 2 - 6} textAnchor="end" className={styles.fpCornerNum}>71</text>
              <text x={C - H - 10} y={C + pinSpan / 2 + 13} textAnchor="end" className={styles.fpCornerNum}>105</text>
            </g>

            {/* E4 Bottom (Pin 106 left -> Pin 140 right) */}
            <g
              className={styles.fpEdgeGroup}
              style={{ opacity: edgeOpacity(4) }}
              onMouseEnter={() => setHoverEdge(4)}
              onMouseLeave={() => setHoverEdge(null)}
              onClick={() => toggleEdge(4)}
            >
              <rect x={C - pinSpan / 2} y={C + H + 9} width={pinSpan} height={3.5} rx={1.75} fill="#d97706" />
              <rect x={C - pinSpan / 2 - 4} y={C + H + 4} width={pinSpan + 8} height={34} fill="transparent" />
              <text x={C} y={C + H + 28} textAnchor="middle" className={styles.fpEdgeTag} fill="#d97706">E4 →</text>
              <text x={C - pinSpan / 2} y={C + H + 28} textAnchor="start" className={styles.fpCornerNum}>106</text>
              <text x={C + pinSpan / 2} y={C + H + 28} textAnchor="end" className={styles.fpCornerNum}>140</text>
            </g>
          </svg>
          <div className={styles.fpBoardMeta}>
            <span>32.00 × 32.00 mm</span>
            <span>0.85 mm 间距</span>
            <span>Pin 1 逆时针</span>
          </div>
        </div>

        {/* Right: 2×2 Balanced Hardware Edge Spec Cards */}
        <div className={styles.fpCardsGrid}>
          {edges.map((e) => {
            const isSelected = selectedEdge === e.id;
            const isHovered = hoverEdge === e.id;
            return (
              <button
                key={e.id}
                type="button"
                className={`${styles.fpCard} ${isSelected ? styles.fpCardSelected : ''} ${isHovered ? styles.fpCardHovered : ''}`}
                style={{ '--edge-accent': e.accent }}
                onMouseEnter={() => setHoverEdge(e.id)}
                onMouseLeave={() => setHoverEdge(null)}
                onClick={() => toggleEdge(e.id)}
                aria-pressed={isSelected}
              >
                <div className={styles.fpCardHead}>
                  <span className={styles.fpCardBadge}>{e.code}</span>
                  <span className={styles.fpCardSide}>{e.side}</span>
                  <span className={styles.fpCardDir}>{e.dir}</span>
                  <span className={styles.fpCardRange}>{e.range}</span>
                </div>
                <div className={styles.fpCardRows}>
                  {e.groups.map((g) => (
                    <div key={g.pins} className={styles.fpCardRow}>
                      <span className={styles.fpRowPins}>{g.pins}</span>
                      <span className={styles.fpRowText}>{g.text}</span>
                      <span className={`${styles.fpVolt} ${styles[`fpVolt_${g.vt}`]}`}>{g.v}</span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <figcaption className={styles.fpFooter}>
        <span>俯视核心板正面（与实物及 2D 封装图同向），点击任一边沿卡片可联动筛选下方 140-Pin 引脚总表</span>
        {selectedEdge && (
          <button
            type="button"
            className={styles.fpResetBtn}
            onClick={() => {
              setSelectedEdge(null);
              window.dispatchEvent(new CustomEvent('t153-pinout-edge', { detail: 'all' }));
            }}
          >
            显示全部 4 边
          </button>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * 5. OmniGate-T153 Baseboard Power Tree Diagram
 */
export function BaseboardPowerDiagram() {
  const loads = [
    { title: 'mCore-T153MX 核心板', sub: 'Pin 111 / Pin 112 (5V)', cls: 'boxRed', y: 18 },
    { title: 'TLV62085RLTR → 3.3V', sub: '外设 3.3V (PHY / Wi-Fi / LCD / TF)', cls: 'boxAmber', y: 74 },
    { title: 'CJ6211B18F → 1.8V', sub: '外设 1.8V (GMAC0 / CSI / 电平转换)', cls: 'boxBlue', y: 130 },
    { title: '双路 MP1495S → 3.4V', sub: 'U2 供 4G_1 (M1) · U3 供 4G_2 (M2)', cls: 'boxGreen', y: 186 },
    { title: 'USB1 双口 Host 5V', sub: '双路 SMD1812P100TF 自恢复保险丝', cls: 'boxPurple', y: 242 },
    { title: 'AW8010AFCR / J4 端子', sub: '板载音频功放 5V · J4 Pin 1 辅助 5V', cls: 'boxExt', y: 298 },
  ];

  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 960 364"
        className={styles.svg}
        role="img"
        aria-labelledby="t153-base-pwr-title"
      >
        <title id="t153-base-pwr-title">OmniGate-T153 底板电源供电树框图</title>
        <defs>
          <marker id="barr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowBlue} />
          </marker>
        </defs>

        {/* Left Inputs */}
        <rect x="18" y="88" width="174" height="82" rx="12" className={styles.boxRed} />
        <text x="105" y="114" textAnchor="middle" className={styles.boxTitle}>DC1 主电源输入</text>
        <text x="105" y="134" textAnchor="middle" className={styles.boxSub}>DC-044A · DC 12V</text>
        <text x="105" y="152" textAnchor="middle" className={styles.boxSub}>中心正极 · 外圈负极</text>

        <rect x="18" y="218" width="174" height="72" rx="12" className={styles.boxExt} />
        <text x="105" y="242" textAnchor="middle" className={styles.boxTitle}>USB2 Type-C VBUS</text>
        <text x="105" y="261" textAnchor="middle" className={styles.boxSub}>5V 辅助供电（调试用）</text>
        <text x="105" y="277" textAnchor="middle" className={styles.boxSub}>经双 DSS34 防倒灌隔离</text>

        {/* Main Buck */}
        <line x1="192" y1="129" x2="254" y2="129" className={styles.lineRed} markerEnd="url(#barr)" />
        <rect x="258" y="88" width="186" height="82" rx="12" className={styles.boxAmber} />
        <text x="351" y="114" textAnchor="middle" className={styles.boxTitle}>U12 TMI32080</text>
        <text x="351" y="134" textAnchor="middle" className={styles.boxSub}>400 kHz 同步降压</text>
        <text x="351" y="152" textAnchor="middle" className={styles.boxSub}>输出 5.0V / 8A (VDD_5V)</text>

        {/* Merge bus node */}
        <rect x="488" y="154" width="88" height="56" rx="10" className={styles.boxSoc} />
        <text x="532" y="178" textAnchor="middle" className={styles.socHeadingSmall}>VCC_5V</text>
        <text x="532" y="196" textAnchor="middle" className={styles.subCoreSub}>主 5V 母线</text>

        <path d="M 444 129 H 466 V 172 H 484" fill="none" className={styles.lineBlue} markerEnd="url(#barr)" />
        <path d="M 192 254 H 466 V 192 H 484" fill="none" strokeDasharray="5 4" className={styles.lineBlue} markerEnd="url(#barr)" />

        {/* Vertical distribution trunk */}
        <line x1="576" y1="182" x2="612" y2="182" className={styles.lineBlue} />
        <line x1="612" y1="41" x2="612" y2="321" className={styles.lineBlue} />

        {/* 6 right-side load blocks */}
        {loads.map((ld) => (
          <g key={ld.title}>
            <line x1="612" y1={ld.y + 23} x2="644" y2={ld.y + 23} className={styles.lineBlue} markerEnd="url(#barr)" />
            <rect x="648" y={ld.y} width="294" height="46" rx="9" className={styles[ld.cls]} />
            <text x="664" y={ld.y + 20} className={styles.boxTitleLeft}>{ld.title}</text>
            <text x="664" y={ld.y + 36} className={styles.boxSubLeft}>{ld.sub}</text>
          </g>
        ))}
      </svg>
      <figcaption className={styles.caption}>图 1：OmniGate-T153 底板供电树与电源隔离架构（满载外设请使用 DC 12V 主电源）</figcaption>
    </figure>
  );
}

/**
 * 6. J4 10-Pin 3.81mm Industrial Bus Terminal Wiring Diagram
 */
export function J4TerminalDiagram() {
  const pins = [
    { n: 1, name: 'VCC_5V', group: '5V 输出', tone: 'pwr' },
    { n: 2, name: 'CAN0_H', group: 'CAN0 FD', tone: 'can' },
    { n: 3, name: 'CAN0_L', group: '内置 120Ω', tone: 'can' },
    { n: 4, name: 'CAN1_H', group: 'CAN1 FD', tone: 'can2' },
    { n: 5, name: 'CAN1_L', group: '内置 120Ω', tone: 'can2' },
    { n: 6, name: '485_B1', group: 'RS485-1', tone: 'rs1' },
    { n: 7, name: '485_A1', group: 'UART5', tone: 'rs1' },
    { n: 8, name: '485_B2', group: 'RS485-2', tone: 'rs2' },
    { n: 9, name: '485_A2', group: 'UART7*', tone: 'rs2' },
    { n: 10, name: 'GND', group: '参考地', tone: 'gnd' },
  ];

  const toneStyle = {
    pwr: styles.termPwr,
    can: styles.termCan,
    can2: styles.termCan2,
    rs1: styles.termRs1,
    rs2: styles.termRs2,
    gnd: styles.termGnd,
  };

  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 960 198"
        className={styles.svg}
        role="img"
        aria-labelledby="t153-j4-title"
      >
        <title id="t153-j4-title">J4 10-Pin 3.81 mm 工业总线端子线序示意图</title>

        {/* Green industrial terminal housing */}
        <rect x="28" y="16" width="904" height="76" rx="10" className={styles.termHousing} />
        <text x="480" y="34" textAnchor="middle" className={styles.termHeader}>
          J4 · KF2EDGR-3.81-10P 绿色插拔端子（正视接线口）
        </text>

        {pins.map((p, idx) => {
          const x = 44 + idx * 88;
          const cx = x + 40;
          return (
            <g key={p.n}>
              {/* Screw / socket cell */}
              <rect x={x + 6} y="44" width="68" height="38" rx="6" className={styles.termSlot} />
              <circle cx={cx} cy="63" r="10" className={styles.termScrew} />
              <line x1={cx - 6} y1="63" x2={cx + 6} y2="63" className={styles.termScrewSlot} />
              <text x={x + 14} y="56" className={styles.termPinIdx}>{p.n}</text>

              {/* Wire stem */}
              <line x1={cx} y1="92" x2={cx} y2="112" className={styles.termWire} />

              {/* Signal badge below */}
              <rect x={x + 4} y="114" width="72" height="54" rx="8" className={toneStyle[p.tone]} />
              <text x={cx} y="135" textAnchor="middle" className={styles.termSigName}>{p.name}</text>
              <text x={cx} y="155" textAnchor="middle" className={styles.termSigSub}>{p.group}</text>
            </g>
          );
        })}

        <text x="480" y="188" textAnchor="middle" className={styles.termFootnote}>
          * 注：RS485-2 (Pin 8/9) 使用 PJ4/PJ5 复用的 UART7，默认固件中 UART7 分配给板载蓝牙，两者需二选一；CAN0/CAN1 与 RS485-1 可默认同时使用。
        </text>
      </svg>
      <figcaption className={styles.caption}>图 2：J4 工业总线插拔端子（Pin 1–10）物理线序与信号分组</figcaption>
    </figure>
  );
}

/**
 * 7. OmniGate-T153 Baseboard 2D Mechanical & Mounting Hole Blueprint (CAD-exact from PCB)
 *    Origin (0, 0) = Top-Left corner of 97.00 × 77.00 mm PCB outline, R1.50 mm corners.
 */
export function BaseboardMechanicalDiagram() {
  const S = 6.0;
  const OX = 176;
  const OY = 88;
  const px = (mm) => +(OX + mm * S).toFixed(1);
  const py = (mm) => +(OY + mm * S).toFixed(1);
  const pw = (mm) => +(mm * S).toFixed(1);

  const BW = 97.0;
  const BH = 77.0;

  const mainHoles = [
    { id: 'H1', x: 3.5, y: 3.5, lx: 8.8, ly: 8.6 },
    { id: 'H2', x: 93.5, y: 3.5, lx: 88.6, ly: 4.4 },
    { id: 'H3', x: 3.5, y: 52.5, lx: 9.8, ly: 53.3 },
    { id: 'H4', x: 93.5, y: 52.5, lx: 87.2, ly: 53.3 },
  ];

  const miniPcieHoles = [
    { x: 10.37, y: 3.1 },
    { x: 34.57, y: 3.1 },
    { x: 42.76, y: 3.1 },
    { x: 66.96, y: 3.1 },
  ];

  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 976 648"
        className={styles.svg}
        role="img"
        aria-labelledby="t153-mech-title"
      >
        <title id="t153-mech-title">OmniGate-T153 底板 2D 机械尺寸与定位孔图纸</title>
        <defs>
          <marker id="dim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.8 L 9 5 L 0 8.2 z" className={styles.dimArrow} />
          </marker>
        </defs>

        {/* Top overall width dimension: 97.00 mm */}
        <line x1={px(0)} y1={18} x2={px(0)} y2={py(0) - 4} className={styles.dimExt} />
        <line x1={px(BW)} y1={18} x2={px(BW)} y2={py(0) - 4} className={styles.dimExt} />
        <line x1={px(0) + 2} y1={26} x2={px(BW) - 2} y2={26} className={styles.dimLine} markerStart="url(#dim-arr)" markerEnd="url(#dim-arr)" />
        <rect x={px(BW / 2) - 46} y={14} width={92} height={24} rx={4} className={styles.dimPill} />
        <text x={px(BW / 2)} y={30.5} textAnchor="middle" className={styles.dimText}>97.00 mm</text>

        {/* Top mounting hole horizontal pitch: 90.00 mm & 3.50 mm edge offsets */}
        <line x1={px(3.5)} y1={48} x2={px(3.5)} y2={py(3.5)} className={styles.dimExt} />
        <line x1={px(93.5)} y1={48} x2={px(93.5)} y2={py(3.5)} className={styles.dimExt} />
        <line x1={px(3.5) + 2} y1={58} x2={px(93.5) - 2} y2={58} className={styles.dimLine} markerStart="url(#dim-arr)" markerEnd="url(#dim-arr)" />
        <rect x={px(BW / 2) - 52} y={46} width={104} height={22} rx={4} className={styles.dimPill} />
        <text x={px(BW / 2)} y={61.5} textAnchor="middle" className={styles.dimTextSub}>孔距 90.00 mm</text>
        <text x={px(0) - 6} y={62} textAnchor="end" className={styles.dimTiny}>3.50</text>
        <text x={px(BW) + 6} y={62} textAnchor="start" className={styles.dimTiny}>3.50</text>

        {/* Left overall height dimension: 77.00 mm (horizontal text for crisp readability) */}
        <line x1={26} y1={py(0)} x2={px(0) - 4} y2={py(0)} className={styles.dimExt} />
        <line x1={26} y1={py(BH)} x2={px(0) - 4} y2={py(BH)} className={styles.dimExt} />
        <line x1={40} y1={py(0) + 2} x2={40} y2={py(BH) - 2} className={styles.dimLine} markerStart="url(#dim-arr)" markerEnd="url(#dim-arr)" />
        <rect x={4} y={py(BH / 2) - 18} width={72} height={36} rx={4} className={styles.dimPill} />
        <text x={40} y={py(BH / 2) - 2} textAnchor="middle" className={styles.dimText}>77.00</text>
        <text x={40} y={py(BH / 2) + 13} textAnchor="middle" className={styles.dimTiny}>mm</text>

        {/* Left vertical hole pitch breakdown: 3.50 / 49.00 / 24.50 mm (horizontal text) */}
        <line x1={96} y1={py(3.5)} x2={px(3.5)} y2={py(3.5)} className={styles.dimExt} />
        <line x1={96} y1={py(52.5)} x2={px(3.5)} y2={py(52.5)} className={styles.dimExt} />
        <line x1={112} y1={py(3.5) + 2} x2={112} y2={py(52.5) - 2} className={styles.dimLine} markerStart="url(#dim-arr)" markerEnd="url(#dim-arr)" />
        <rect x={82} y={py(28) - 18} width={60} height={36} rx={4} className={styles.dimPill} />
        <text x={112} y={py(28) - 3} textAnchor="middle" className={styles.dimTiny}>孔距</text>
        <text x={112} y={py(28) + 12} textAnchor="middle" className={styles.dimTextSub}>49.00</text>
        <line x1={112} y1={py(52.5) + 2} x2={112} y2={py(BH) - 2} className={styles.dimLine} markerStart="url(#dim-arr)" markerEnd="url(#dim-arr)" />
        <rect x={84} y={py(64.75) - 11} width={56} height={22} rx={4} className={styles.dimPill} />
        <text x={112} y={py(64.75) + 4.5} textAnchor="middle" className={styles.dimTextSub}>24.50</text>
        <text x={112} y={py(0) - 5} textAnchor="middle" className={styles.dimTiny}>3.50</text>

        {/* Main PCB Board Outline (97.00 × 77.00 mm, R1.50 mm corners) */}
        <rect
          x={px(0)}
          y={py(0)}
          width={pw(BW)}
          height={pw(BH)}
          rx={pw(1.5)}
          className={styles.mechBoard}
        />

        {/* Origin marker (0, 0) */}
        <circle cx={px(0)} cy={py(0)} r={3.5} className={styles.mechOriginDot} />

        {/* Subtle rear-side M1 / M2 Mini-PCIe 4G outline reference */}
        <rect x={px(6.62)} y={py(0.5)} width={pw(31.7)} height={pw(55.6)} rx={3} className={styles.mechRearZone} />
        <rect x={px(39.01)} y={py(0.5)} width={pw(31.7)} height={pw(55.6)} rx={3} className={styles.mechRearZone} />

        {/* Coreboard J1 footprint (32.00 × 32.00 mm centered at 41.85, 30.17) */}
        <rect x={px(25.85)} y={py(14.17)} width={pw(32.0)} height={pw(32.0)} rx={5} className={styles.mechSom} />
        <text x={px(41.85)} y={py(27.5)} textAnchor="middle" className={styles.mechSomTitle}>mCore-T153MX</text>
        <text x={px(41.85)} y={py(31.3)} textAnchor="middle" className={styles.mechSomSub}>J1 · 32.00 × 32.00 mm</text>
        <text x={px(41.85)} y={py(35.0)} textAnchor="middle" className={styles.mechSomSub}>140-Pin 0.85 mm 邮票孔</text>

        {/* Top-edge components */}
        {/* J15 TF Card */}
        <rect x={px(18.83)} y={py(0.81)} width={pw(11.5)} height={pw(7.52)} rx={3} className={styles.mechConn} />
        <text x={px(24.58)} y={py(4.0)} textAnchor="middle" className={styles.mechLabel}>J15</text>
        <text x={px(24.58)} y={py(6.9)} textAnchor="middle" className={styles.mechLabelTiny}>TF 卡槽</text>

        {/* J13 MIPI CSI */}
        <rect x={px(44.73)} y={py(4.2)} width={pw(20.25)} height={pw(6.82)} rx={2} className={styles.mechConnAlt} />
        <text x={px(54.85)} y={py(8.4)} textAnchor="middle" className={styles.mechLabel}>J13 · MIPI CSI</text>

        {/* J10 IPEX */}
        <rect x={px(71.35)} y={py(0.35)} width={pw(4.0)} height={pw(3.68)} rx={2} className={styles.mechConn} />
        <text x={px(73.35)} y={py(6.8)} textAnchor="middle" className={styles.mechLabelTiny}>J10</text>
        <text x={px(73.35)} y={py(9.5)} textAnchor="middle" className={styles.mechLabelTiny}>IPEX</text>

        {/* J14 3P 2.54mm */}
        <rect x={px(79.63)} y={py(0.22)} width={pw(6.48)} height={pw(3.0)} rx={2} className={styles.mechConnGold} />
        <text x={px(82.87)} y={py(6.8)} textAnchor="middle" className={styles.mechLabelTiny}>J14</text>
        <text x={px(82.87)} y={py(9.5)} textAnchor="middle" className={styles.mechLabelTiny}>5V/DO</text>

        {/* U8 Wi-Fi / BT module */}
        <rect x={px(64.87)} y={py(11.56)} width={pw(13.8)} height={pw(14.87)} rx={3} className={styles.mechIc} />
        <text x={px(71.77)} y={py(18.2)} textAnchor="middle" className={styles.mechLabel}>U8</text>
        <text x={px(71.77)} y={py(21.6)} textAnchor="middle" className={styles.mechLabelTiny}>Wi-Fi 6/BT</text>

        {/* Left-edge J4 10P 3.81mm industrial terminal (overhangs left by 2.37 mm) */}
        <rect x={px(-2.37)} y={py(8.14)} width={pw(9.45)} height={pw(39.49)} rx={3} className={styles.mechGreen} />
        <g transform={`translate(${px(2.35)}, ${py(27.88)}) rotate(-90)`}>
          <text x={0} y={4.5} textAnchor="middle" className={styles.mechLabelLight}>J4 · 10P 3.81 mm 端子</text>
        </g>

        {/* J5 Speaker header */}
        <rect x={px(12.23)} y={py(22.11)} width={pw(8.45)} height={pw(5.2)} rx={2} className={styles.mechConn} />
        <text x={px(16.45)} y={py(25.4)} textAnchor="middle" className={styles.mechLabelTiny}>J5 SPK</text>

        {/* Left-edge K1 / K2 / K3 side keys (overhang left by 1.79 mm, label centered inside) */}
        {[
          { k: 'K1', y: 57.38 },
          { k: 'K2', y: 63.99 },
          { k: 'K3', y: 70.59 },
        ].map((btn) => (
          <g key={btn.k}>
            <rect x={px(-1.79)} y={py(btn.y)} width={pw(6.58)} height={pw(4.75)} rx={2} className={styles.mechKey} />
            <text x={px(1.5)} y={py(btn.y + 3.05)} textAnchor="middle" className={styles.mechLabelTiny}>{btn.k}</text>
          </g>
        ))}

        {/* AP_RST1 & FEL1 buttons */}
        <rect x={px(27.02)} y={py(52.22)} width={pw(5.8)} height={pw(3.65)} rx={2} className={styles.mechKey} />
        <text x={px(29.92)} y={py(50.7)} textAnchor="middle" className={styles.mechLabelTiny}>RESET</text>
        <rect x={px(37.3)} y={py(52.22)} width={pw(5.8)} height={pw(3.65)} rx={2} className={styles.mechKey} />
        <text x={px(40.2)} y={py(50.7)} textAnchor="middle" className={styles.mechLabelTiny}>FEL</text>

        {/* Right-edge display connectors J8 / J7 / J9 */}
        <rect x={px(81.03)} y={py(14.18)} width={pw(6.26)} height={pw(29.6)} rx={2} className={styles.mechConnAlt} />
        <g transform={`translate(${px(84.16)}, ${py(28.98)}) rotate(-90)`}>
          <text x={0} y={4} textAnchor="middle" className={styles.mechLabelTiny}>J8 · RGB 50P</text>
        </g>

        <rect x={px(90.14)} y={py(10.17)} width={pw(6.9)} height={pw(14.6)} rx={2} className={styles.mechConnAlt} />
        <g transform={`translate(${px(93.59)}, ${py(17.47)}) rotate(-90)`}>
          <text x={0} y={4} textAnchor="middle" className={styles.mechLabelTiny}>J7 · SPI</text>
        </g>

        <rect x={px(90.18)} y={py(27.23)} width={pw(6.82)} height={pw(20.25)} rx={2} className={styles.mechConnAlt} />
        <g transform={`translate(${px(93.59)}, ${py(37.36)}) rotate(-90)`}>
          <text x={0} y={4} textAnchor="middle" className={styles.mechLabelTiny}>J9 · DSI 30P</text>
        </g>

        {/* Front-edge connectors (Y overhangs up to 80.08 mm) */}
        {/* DC1 */}
        <rect x={px(6.13)} y={py(66.44)} width={pw(11.61)} height={pw(12.06)} rx={3} className={styles.mechPwr} />
        <text x={px(11.93)} y={py(71.4)} textAnchor="middle" className={styles.mechLabel}>DC1</text>
        <text x={px(11.93)} y={py(74.9)} textAnchor="middle" className={styles.mechLabelTiny}>12V IN</text>

        {/* USB2 Type-C */}
        <rect x={px(21.38)} y={py(64.28)} width={pw(4.11)} height={pw(15.3)} rx={2} className={styles.mechConn} />
        <g transform={`translate(${px(23.44)}, ${py(71.9)}) rotate(-90)`}>
          <text x={0} y={4} textAnchor="middle" className={styles.mechLabelTiny}>USB2 C</text>
        </g>

        {/* USB1 Dual Type-A */}
        <rect x={px(28.4)} y={py(61.94)} width={pw(16.25)} height={pw(17.53)} rx={3} className={styles.mechConn} />
        <text x={px(36.52)} y={py(69.5)} textAnchor="middle" className={styles.mechLabel}>USB1</text>
        <text x={px(36.52)} y={py(73.1)} textAnchor="middle" className={styles.mechLabelTiny}>双层 Host</text>

        {/* LED2 & LED1 */}
        <rect x={px(46.64)} y={py(65.28)} width={pw(4.65)} height={pw(14.35)} rx={2} className={styles.mechKey} />
        <g transform={`translate(${px(48.97)}, ${py(72.4)}) rotate(-90)`}>
          <text x={0} y={3.8} textAnchor="middle" className={styles.mechLabelTiny}>LED2</text>
        </g>
        <rect x={px(51.34)} y={py(65.28)} width={pw(4.65)} height={pw(14.35)} rx={2} className={styles.mechKey} />
        <g transform={`translate(${px(53.66)}, ${py(72.4)}) rotate(-90)`}>
          <text x={0} y={3.8} textAnchor="middle" className={styles.mechLabelTiny}>LED1</text>
        </g>

        {/* J12 RJ45 Eth1 */}
        <rect x={px(57.98)} y={py(58.13)} width={pw(17.78)} height={pw(21.94)} rx={3} className={styles.mechEth} />
        <text x={px(66.87)} y={py(67.2)} textAnchor="middle" className={styles.mechLabel}>J12</text>
        <text x={px(66.87)} y={py(70.9)} textAnchor="middle" className={styles.mechLabelTiny}>Ethernet 1</text>
        <text x={px(66.87)} y={py(74.2)} textAnchor="middle" className={styles.mechLabelTiny}>GMAC1</text>

        {/* J11 RJ45 Eth0 */}
        <rect x={px(77.53)} y={py(58.13)} width={pw(17.78)} height={pw(21.94)} rx={3} className={styles.mechEth} />
        <text x={px(86.42)} y={py(67.2)} textAnchor="middle" className={styles.mechLabel}>J11</text>
        <text x={px(86.42)} y={py(70.9)} textAnchor="middle" className={styles.mechLabelTiny}>Ethernet 0</text>
        <text x={px(86.42)} y={py(74.2)} textAnchor="middle" className={styles.mechLabelTiny}>GMAC0</text>

        {/* 4× Rear Mini-PCIe Standoff Holes (Ø2.70 mm / pad Ø4.50 mm) */}
        {miniPcieHoles.map((h, i) => (
          <g key={`mp-${i}`}>
            <circle cx={px(h.x)} cy={py(h.y)} r={pw(2.25)} className={styles.mechSubHolePad} />
            <circle cx={px(h.x)} cy={py(h.y)} r={pw(1.35)} className={styles.mechHoleInner} />
          </g>
        ))}

        {/* 4× Main Mounting Holes (Ø3.80 mm / pad Ø6.00 mm) */}
        {mainHoles.map((h) => (
          <g key={h.id}>
            <circle cx={px(h.x)} cy={py(h.y)} r={pw(3.0)} className={styles.mechHolePad} />
            <circle cx={px(h.x)} cy={py(h.y)} r={pw(1.9)} className={styles.mechHoleInner} />
            <line x1={px(h.x) - 10} y1={py(h.y)} x2={px(h.x) + 10} y2={py(h.y)} className={styles.mechCross} />
            <line x1={px(h.x)} y1={py(h.y) - 10} x2={px(h.x)} y2={py(h.y) + 10} className={styles.mechCross} />
            <text x={px(h.lx)} y={py(h.ly)} textAnchor="middle" className={styles.mechHoleId}>{h.id}</text>
          </g>
        ))}

        {/* Right-side engineering spec & legend panel */}
        <g transform="translate(772, 88)">
          <rect x={0} y={0} width={192} height={462} rx={10} className={styles.mechLegendBox} />
          <text x={14} y={26} className={styles.mechLegendTitle}>结构参数与图例</text>
          <line x1={12} y1={37} x2={180} y2={37} className={styles.mechLegendRule} />

          <text x={14} y={56} className={styles.mechLegendKey}>PCB 外形尺寸</text>
          <text x={14} y={74} className={styles.mechLegendVal}>97.00 × 77.00 mm</text>

          <text x={14} y={98} className={styles.mechLegendKey}>板边倒角与工艺</text>
          <text x={14} y={116} className={styles.mechLegendVal}>4× R1.50 mm 圆角</text>
          <text x={14} y={133} className={styles.mechLegendSub}>6 层 FR-4 · 板厚 1.6 mm</text>

          <line x1={12} y1={148} x2={180} y2={148} className={styles.mechLegendRule} />

          {/* Main hole symbol */}
          <circle cx={24} cy={170} r={9} className={styles.mechHolePad} />
          <circle cx={24} cy={170} r={5.5} className={styles.mechHoleInner} />
          <text x={40} y={167} className={styles.mechLegendVal}>H1–H4 主安装孔</text>
          <text x={40} y={183} className={styles.mechLegendSub}>Ø3.80 / 焊盘 Ø6.00 (M3)</text>

          {/* Mini-PCIe hole symbol */}
          <circle cx={24} cy={212} r={7.5} className={styles.mechSubHolePad} />
          <circle cx={24} cy={212} r={4.2} className={styles.mechHoleInner} />
          <text x={40} y={209} className={styles.mechLegendVal}>4G 模组锁紧孔</text>
          <text x={40} y={225} className={styles.mechLegendSub}>Ø2.70 / 焊盘 Ø4.50</text>

          {/* Rear zone symbol */}
          <rect x={16} y={242} width={16} height={14} rx={2} className={styles.mechRearZone} />
          <text x={40} y={252} className={styles.mechLegendVal}>背面 4G 占位区</text>
          <text x={40} y={268} className={styles.mechLegendSub}>M1/M2 Mini-PCIe + SIM</text>

          <line x1={12} y1={284} x2={180} y2={284} className={styles.mechLegendRule} />

          <text x={14} y={303} className={styles.mechLegendKey}>边缘器件伸出量</text>
          <text x={14} y={322} className={styles.mechLegendSub}>RJ45 (J11/12)：+3.08 mm</text>
          <text x={14} y={339} className={styles.mechLegendSub}>LED1/2 导光柱：+2.63 mm</text>
          <text x={14} y={356} className={styles.mechLegendSub}>USB2 / USB1：+2.59 mm</text>
          <text x={14} y={373} className={styles.mechLegendSub}>DC1 电源口：+1.50 mm</text>
          <text x={14} y={390} className={styles.mechLegendSub}>左侧 J4 端子：+2.37 mm</text>
          <text x={14} y={407} className={styles.mechLegendSub}>左侧 K1–K3：+1.79 mm</text>

          <line x1={12} y1={422} x2={180} y2={422} className={styles.mechLegendRule} />
          <text x={14} y={439} className={styles.mechLegendSub}>原点 (0, 0)：正面左上角</text>
          <text x={14} y={454} className={styles.mechLegendSub}>单位：mm · 等比俯视图</text>
        </g>

        {/* Bottom front-edge X-center reference bar */}
        <g transform="translate(0, 594)">
          <text x={px(11.93)} y={0} textAnchor="middle" className={styles.dimTiny}>X=11.9</text>
          <text x={px(23.44)} y={0} textAnchor="middle" className={styles.dimTiny}>23.4</text>
          <text x={px(36.52)} y={0} textAnchor="middle" className={styles.dimTiny}>36.5</text>
          <text x={px(51.3)} y={0} textAnchor="middle" className={styles.dimTiny}>51.3</text>
          <text x={px(66.87)} y={0} textAnchor="middle" className={styles.dimTiny}>66.9</text>
          <text x={px(86.42)} y={0} textAnchor="middle" className={styles.dimTiny}>86.4</text>
          <text x={px(BW / 2)} y={26} textAnchor="middle" className={styles.termFootnote}>
            前侧接口中心 X 坐标（距左边沿 mm）：DC1 11.93 · USB2 23.44 · USB1 36.52 · LED2/1 48.97/53.66 · J12 66.87 · J11 86.43
          </text>
        </g>
      </svg>
      <figcaption className={styles.caption}>图 3：OmniGate-T153 底板 2D 等比机械尺寸、安装孔位与边缘接口伸出参考图</figcaption>
    </figure>
  );
}

/**
 * 6. mCore-T153MX Coreboard 2D Mechanical Outline & Recommended Land Pattern
 * Exact Gerber / Footprint CAD dimensions (T153MX_CORE_140P_SMD):
 * - Nominal outline: 32.00 × 32.00 mm (4× C1.00 mm 45° corner chamfers, Pin 1 chamfer marker)
 * - 140-Pin castellated edges: 35 pins/side, 0.85 mm pitch, 28.90 mm pin-to-pin span, 1.55 mm corner offset
 * - Recommended baseboard oval SMD pads: 1.20 × 0.60 mm (gap 0.25 mm), centerline 32.00 mm, outer 33.20 mm, inner 30.80 mm
 */
export function CoreboardMechanicalDiagram() {
  const SC = 11.8; // px per mm
  const CX = 342;
  const CY = 352;
  const BW = 32.0;
  const HW = BW / 2; // 16.0 mm
  const CH = 1.0; // C1.00 chamfer
  const PITCH = 0.85;
  const PAD_L = 1.2;
  const PAD_W = 0.6;
  const SPAN = 34 * PITCH; // 28.90 mm
  const HALF_SPAN = SPAN / 2; // 14.45 mm

  const mx = (mm) => CX + mm * SC;
  const my = (mm) => CY + mm * SC;
  const ms = (mm) => mm * SC;

  // Octagonal chamfered module outline path (32.00 × 32.00 mm, 4× C1.00)
  const boardPoly = [
    [mx(-HW + CH), my(-HW)],
    [mx(HW - CH), my(-HW)],
    [mx(HW), my(-HW + CH)],
    [mx(HW), my(HW - CH)],
    [mx(HW - CH), my(HW)],
    [mx(-HW + CH), my(HW)],
    [mx(-HW), my(HW - CH)],
    [mx(-HW), my(-HW + CH)],
  ]
    .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(' ');

  // Pin 1 corner solid chamfer triangle at bottom-right (Pin 1 / Pin 140)
  const pin1Tri = [
    [mx(HW - 2.3), my(HW - 0.1)],
    [mx(HW - 0.1), my(HW - 2.3)],
    [mx(HW - 0.1), my(HW - CH)],
    [mx(HW - CH), my(HW - 0.1)],
  ]
    .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(' ');

  const pinIndices = Array.from({ length: 35 }, (_, i) => i);

  // Detail zoom panel constants (Right Top: 3 adjacent pins at 10:1 visual zoom)
  const DX = 608;
  const DY = 18;
  const DW = 354;
  const DH = 278;
  const ZSC = 78; // px per mm for 10:1 pad detail
  const ZCY = DY + 132; // board edge horizontal centerline
  const zPinXs = [DX + 88, DX + 88 + 0.85 * ZSC, DX + 88 + 1.7 * ZSC]; // 3 pins spaced 0.85 mm = 66.3 px

  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 976 624"
        className={styles.svg}
        role="img"
        aria-labelledby="t153-core-mech-title"
      >
        <title id="t153-core-mech-title">mCore-T153MX 核心板 2D 机械尺寸与底板推荐封装图</title>
        <defs>
          <marker id="cb-dim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.8 L 9 5 L 0 8.2 z" className={styles.dimArrow} />
          </marker>
        </defs>

        {/* ===== TOP DIMENSIONS (3 non-overlapping levels) ===== */}
        {/* Level 1: 33.20 mm outer pad-to-pad span */}
        <line x1={mx(-HW - PAD_L / 2)} y1={18} x2={mx(-HW - PAD_L / 2)} y2={my(-HW - PAD_L / 2) - 4} className={styles.dimExt} />
        <line x1={mx(HW + PAD_L / 2)} y1={18} x2={mx(HW + PAD_L / 2)} y2={my(-HW - PAD_L / 2) - 4} className={styles.dimExt} />
        <line x1={mx(-HW - PAD_L / 2) + 2} y1={26} x2={mx(HW + PAD_L / 2) - 2} y2={26} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
        <rect x={CX - 82} y={15} width={164} height={22} rx={4} className={styles.dimPill} />
        <text x={CX} y={30} textAnchor="middle" className={styles.dimTextSub}>焊盘外缘总宽 33.20 mm</text>

        {/* Level 2: 32.00 mm module nominal outline / opposite pad centerline */}
        <line x1={mx(-HW)} y1={48} x2={mx(-HW)} y2={my(-HW) - 4} className={styles.dimExt} />
        <line x1={mx(HW)} y1={48} x2={mx(HW)} y2={my(-HW) - 4} className={styles.dimExt} />
        <line x1={mx(-HW) + 2} y1={58} x2={mx(HW) - 2} y2={58} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
        <rect x={CX - 54} y={46} width={108} height={24} rx={4} className={styles.dimPill} />
        <text x={CX} y={62.5} textAnchor="middle" className={styles.dimText}>32.00 mm</text>

        {/* Level 3: 28.90 mm (34 × 0.85 mm) pin span + 1.55 mm corner offset */}
        <line x1={mx(-HALF_SPAN)} y1={82} x2={mx(-HALF_SPAN)} y2={my(-HW - PAD_L / 2) - 4} className={styles.dimExt} />
        <line x1={mx(HALF_SPAN)} y1={82} x2={mx(HALF_SPAN)} y2={my(-HW - PAD_L / 2) - 4} className={styles.dimExt} />
        <line x1={mx(-HALF_SPAN) + 2} y1={92} x2={mx(HALF_SPAN) - 2} y2={92} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
        <rect x={CX - 82} y={81} width={164} height={22} rx={4} className={styles.dimPill} />
        <text x={CX} y={96} textAnchor="middle" className={styles.dimTextSub}>34×0.85 = 28.90 mm</text>
        <text x={mx(-HW) - 8} y={96} textAnchor="end" className={styles.dimTiny}>1.55</text>
        <text x={mx(HW) + 8} y={96} textAnchor="start" className={styles.dimTiny}>1.55</text>

        {/* ===== LEFT DIMENSIONS (Horizontal crisp labels, ZERO rotated blur) ===== */}
        {/* Outer left: 32.00 mm module height */}
        <line x1={26} y1={my(-HW)} x2={mx(-HW) - 10} y2={my(-HW)} className={styles.dimExt} />
        <line x1={26} y1={my(HW)} x2={mx(-HW) - 10} y2={my(HW)} className={styles.dimExt} />
        <line x1={40} y1={my(-HW) + 2} x2={40} y2={my(HW) - 2} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
        <rect x={6} y={CY - 18} width={68} height={36} rx={4} className={styles.dimPill} />
        <text x={40} y={CY - 2} textAnchor="middle" className={styles.dimText}>32.00</text>
        <text x={40} y={CY + 13} textAnchor="middle" className={styles.dimTiny}>mm</text>

        {/* Inner left: 30.80 mm inner pad clearance */}
        <line x1={88} y1={my(-HW + PAD_L / 2)} x2={mx(-HW + PAD_L / 2) - 4} y2={my(-HW + PAD_L / 2)} className={styles.dimExt} />
        <line x1={88} y1={my(HW - PAD_L / 2)} x2={mx(-HW + PAD_L / 2) - 4} y2={my(HW - PAD_L / 2)} className={styles.dimExt} />
        <line x1={104} y1={my(-HW + PAD_L / 2) + 2} x2={104} y2={my(HW - PAD_L / 2) - 2} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
        <rect x={76} y={CY - 78} width={56} height={36} rx={4} className={styles.dimPill} />
        <text x={104} y={CY - 63} textAnchor="middle" className={styles.dimTiny}>内净空</text>
        <text x={104} y={CY - 48} textAnchor="middle" className={styles.dimTextSub}>30.80</text>

        {/* ===== COREBOARD BODY & 140 RECOMMENDED OVAL LANDING PADS ===== */}
        <polygon points={boardPoly} className={styles.cbBoard} />

        {/* Subtle reference outlines of T153 / DDR4 / eMMC / PMIC inside module */}
        <rect x={mx(-11.4)} y={my(-11.4)} width={ms(13.0)} height={ms(13.0)} rx={3} className={styles.cbChipRef} />
        <text x={mx(-4.9)} y={my(-5.4)} textAnchor="middle" className={styles.mechLabel}>Allwinner T153</text>
        <text x={mx(-4.9)} y={my(-3.1)} textAnchor="middle" className={styles.mechLabelTiny}>13.0 × 13.0 mm BGA</text>

        <rect x={mx(5.2)} y={my(-11.4)} width={ms(7.5)} height={ms(13.0)} rx={3} className={styles.cbChipRef} />
        <text x={mx(8.95)} y={my(-5.4)} textAnchor="middle" className={styles.mechLabel}>DDR4</text>
        <text x={mx(8.95)} y={my(-3.1)} textAnchor="middle" className={styles.mechLabelTiny}>7.5 × 13.0</text>

        <rect x={mx(1.1)} y={my(3.2)} width={ms(13.0)} height={ms(11.5)} rx={3} className={styles.cbChipRef} />
        <text x={mx(7.6)} y={my(8.6)} textAnchor="middle" className={styles.mechLabel}>eMMC 5.1</text>
        <text x={mx(7.6)} y={my(10.9)} textAnchor="middle" className={styles.mechLabelTiny}>13.0 × 11.5 mm</text>

        <rect x={mx(-13.2)} y={my(4.6)} width={ms(11.6)} height={ms(10.1)} rx={3} className={styles.cbChipRef} />
        <text x={mx(-7.4)} y={my(9.1)} textAnchor="middle" className={styles.mechLabel}>PMIC 电源</text>
        <text x={mx(-7.4)} y={my(11.4)} textAnchor="middle" className={styles.mechLabelTiny}>4× 电感 + 降压</text>

        {/* 140 oval SMD landing pads (35/side, 0.85 mm pitch, 1.20 × 0.60 mm oval) */}
        {pinIndices.map((i) => {
          const offset = -HALF_SPAN + i * PITCH; // -14.45 .. +14.45 mm
          const pwH = ms(PAD_L);
          const phH = ms(PAD_W);
          const rPad = phH / 2;
          // Right edge: Pin 1 (bottom, offset=+14.45) -> Pin 35 (top, offset=-14.45)
          const isPin1 = i === 34;
          return (
            <g key={`cb-p-${i}`}>
              {/* Right edge (Side 1: 1–35) */}
              <rect
                x={mx(HW - PAD_L / 2)}
                y={my(offset - PAD_W / 2)}
                width={pwH}
                height={phH}
                rx={rPad}
                className={isPin1 ? styles.cbPadPin1 : styles.cbPad}
              />
              {/* Top edge (Side 2: 36–70) */}
              <rect
                x={mx(offset - PAD_W / 2)}
                y={my(-HW - PAD_L / 2)}
                width={phH}
                height={pwH}
                rx={rPad}
                className={styles.cbPad}
              />
              {/* Left edge (Side 3: 71–105) */}
              <rect
                x={mx(-HW - PAD_L / 2)}
                y={my(offset - PAD_W / 2)}
                width={pwH}
                height={phH}
                rx={rPad}
                className={styles.cbPad}
              />
              {/* Bottom edge (Side 4: 106–140) */}
              <rect
                x={mx(offset - PAD_W / 2)}
                y={my(HW - PAD_L / 2)}
                width={phH}
                height={pwH}
                rx={rPad}
                className={styles.cbPad}
              />
            </g>
          );
        })}

        {/* Pin 1 Chamfer Marker Triangle (Bottom-Right) */}
        <polygon points={pin1Tri} className={styles.cbPin1Tri} />

        {/* Corner Pin Number Callouts (placed cleanly in outer corner spaces, ZERO overlap) */}
        <text x={mx(-HW) - 10} y={my(-HW) - 10} textAnchor="end" className={styles.cbPinLabel}>70 / 71</text>
        <text x={mx(HW) + 10} y={my(-HW) - 10} textAnchor="start" className={styles.cbPinLabel}>35 / 36</text>
        <text x={mx(-HW) - 10} y={my(HW) + 18} textAnchor="end" className={styles.cbPinLabel}>105 / 106</text>
        <text x={mx(HW) + 10} y={my(HW) + 18} textAnchor="start" className={styles.cbPin1Label}>Pin 1 / 140</text>
        <text x={mx(-HW + 3.2)} y={my(-HW + 2.6)} textAnchor="start" className={styles.dimTiny}>4× C1.00 (45°)</text>

        {/* Bottom caption under Left Panel */}
        <text x={CX} y={596} textAnchor="middle" className={styles.termFootnote}>
          俯视图（逆时针 1→140）· 橙色椭圆为底板推荐焊盘（1.20 × 0.60 mm）
        </text>

        {/* ===== RIGHT TOP PANEL: 10:1 ENLARGED CASTELLATED PAD DETAIL ===== */}
        <g>
          <rect x={DX} y={DY} width={DW} height={DH} rx={10} className={styles.cbPanelBg} />
          <text x={DX + 16} y={DY + 26} className={styles.mechLegendTitle}>局部放大：邮票孔与推荐焊盘（10:1）</text>
          <line x1={DX + 14} y1={DY + 37} x2={DX + DW - 14} y2={DY + 37} className={styles.mechLegendRule} />

          {/* Module body zone above edge line */}
          <rect x={DX + 24} y={DY + 54} width={DW - 48} height={ZCY - (DY + 54)} className={styles.cbBoard} />
          <text x={DX + DW - 32} y={DY + 72} textAnchor="end" className={styles.dimTiny}>核心板内侧</text>
          <text x={DX + DW - 32} y={ZCY + 64} textAnchor="end" className={styles.dimTiny}>底板外侧</text>

          {/* 3 Zoomed Oval Baseboard Pads (1.20 × 0.60 mm) + Semi-circular Castellated Cutouts (R0.23 mm) */}
          {zPinXs.map((zx, idx) => {
            const pw = 0.6 * ZSC; // 46.8 px
            const pl = 1.2 * ZSC; // 93.6 px
            const nr = 0.23 * ZSC; // 17.94 px
            return (
              <g key={`zpad-${idx}`}>
                {/* Baseboard oval SMD pad centered on module edge */}
                <rect
                  x={zx - pw / 2}
                  y={ZCY - pl / 2}
                  width={pw}
                  height={pl}
                  rx={pw / 2}
                  className={styles.cbPad}
                />
                {/* Semicircular concave castellated cutout on module edge */}
                <path
                  d={`M ${(zx - nr).toFixed(1)} ${ZCY} A ${nr.toFixed(1)} ${nr.toFixed(1)} 0 0 1 ${(zx + nr).toFixed(1)} ${ZCY} Z`}
                  className={styles.cbNotch}
                />
                {/* Centerline */}
                <line x1={zx} y1={ZCY - pl / 2 - 14} x2={zx} y2={ZCY + pl / 2 + 22} className={styles.dimExt} />
              </g>
            );
          })}

          {/* Board nominal edge dashed line */}
          <line x1={DX + 20} y1={ZCY} x2={DX + DW - 20} y2={ZCY} className={styles.cbBoardDash} />

          {/* Pitch dimension: 0.85 mm (between Pin 0 and Pin 1 centerlines) */}
          <line x1={zPinXs[0] + 2} y1={ZCY + 62} x2={zPinXs[1] - 2} y2={ZCY + 62} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
          <text x={(zPinXs[0] + zPinXs[1]) / 2} y={ZCY + 78} textAnchor="middle" className={styles.dimTextSub}>间距 0.85</text>

          {/* Pad Width 0.60 mm on Pin 2 */}
          <line x1={zPinXs[2] - 0.3 * ZSC + 2} y1={ZCY + 62} x2={zPinXs[2] + 0.3 * ZSC - 2} y2={ZCY + 62} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
          <text x={zPinXs[2]} y={ZCY + 78} textAnchor="middle" className={styles.dimTextSub}>宽 0.60</text>

          {/* Gap 0.25 mm between Pin 1 & Pin 2 */}
          <line x1={zPinXs[1] + 0.3 * ZSC + 1} y1={ZCY - 58} x2={zPinXs[2] - 0.3 * ZSC - 1} y2={ZCY - 58} className={styles.dimLine} />
          <text x={(zPinXs[1] + zPinXs[2]) / 2} y={ZCY - 64} textAnchor="middle" className={styles.dimTiny}>间隙 0.25</text>

          {/* Pad Length 1.20 mm on right of Pin 2 */}
          <line x1={zPinXs[2] + 34} y1={ZCY - 0.6 * ZSC + 2} x2={zPinXs[2] + 34} y2={ZCY + 0.6 * ZSC - 2} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
          <rect x={zPinXs[2] + 38} y={ZCY - 10} width={34} height={20} rx={3} className={styles.dimPill} />
          <text x={zPinXs[2] + 55} y={ZCY + 4} textAnchor="middle" className={styles.dimTextSub}>1.20</text>

          {/* Cutout radius label */}
          <text x={DX + DW / 2} y={DY + DH - 14} textAnchor="middle" className={styles.mechLegendSub}>
            半孔 Ø0.46 (R0.23) · 焊盘内外各伸 0.60 mm
          </text>
        </g>

        {/* ===== RIGHT MIDDLE PANEL: SIDE ELEVATION PROFILE ===== */}
        <g transform="translate(608, 312)">
          <rect x={0} y={0} width={354} height={134} rx={10} className={styles.cbPanelBg} />
          <text x={16} y={25} className={styles.mechLegendTitle}>侧视图：模块厚度参考</text>
          <line x1={14} y1={35} x2={340} y2={35} className={styles.mechLegendRule} />

          {/* Baseboard reference plane */}
          <line x1={26} y1={106} x2={252} y2={106} className={styles.dimExt} />
          {/* 1.60 mm PCB */}
          <rect x={36} y={82} width={204} height={24} rx={2} className={styles.cbSidePcb} />
          {/* Gold castellated edge tabs */}
          <rect x={33} y={81} width={6} height={26} rx={1} className={styles.cbSideGold} />
          <rect x={237} y={81} width={6} height={26} rx={1} className={styles.cbSideGold} />
          {/* Top components: PMIC inductor (1.22 mm), T153 BGA (1.18 mm), DDR4 (1.06 mm) */}
          <rect x={54} y={62} width={28} height={20} rx={2} className={styles.cbSideChip} />
          <rect x={96} y={63} width={72} height={19} rx={2} className={styles.cbSideChip} />
          <rect x={182} y={65} width={42} height={17} rx={2} className={styles.cbSideChip} />
          <text x={132} y={76} textAnchor="middle" className={styles.mechLabelLight}>T153 BGA</text>
          <text x={138} y={98} textAnchor="middle" className={styles.mechLabelLight}>1.60 mm PCB（单面贴片）</text>

          {/* Right height callouts */}
          <line x1={244} y1={62} x2={278} y2={62} className={styles.dimExt} />
          <line x1={244} y1={106} x2={278} y2={106} className={styles.dimExt} />
          <line x1={264} y1={64} x2={264} y2={104} className={styles.dimLine} markerStart="url(#cb-dim-arr)" markerEnd="url(#cb-dim-arr)" />
          <text x={272} y={82} className={styles.dimTextSub}>总高 ~2.82</text>
          <text x={272} y={97} className={styles.dimTiny}>（±0.20 mm）</text>
          <text x={177} y={124} textAnchor="middle" className={styles.mechLegendSub}>最高器件：功率电感 1.22 · T153 BGA 1.18 mm</text>
        </g>

        {/* ===== RIGHT BOTTOM PANEL: CERTIFIED CAD SPEC SUMMARY ===== */}
        <g transform="translate(608, 462)">
          <rect x={0} y={0} width={354} height={142} rx={10} className={styles.cbPanelBg} />
          <text x={16} y={25} className={styles.mechLegendTitle}>关键封装参数</text>
          <line x1={14} y1={35} x2={340} y2={35} className={styles.mechLegendRule} />

          <text x={16} y={56} className={styles.mechLegendKey}>模块标称外形</text>
          <text x={16} y={73} className={styles.mechLegendVal}>32.00 × 32.00 mm</text>
          <text x={16} y={96} className={styles.mechLegendKey}>焊盘外缘 / 内净空</text>
          <text x={16} y={113} className={styles.mechLegendVal}>33.20 / 30.80 mm</text>

          <text x={188} y={56} className={styles.mechLegendKey}>邮票孔间距 / 跨距</text>
          <text x={188} y={73} className={styles.mechLegendVal}>0.85 mm / 28.90 mm</text>
          <text x={188} y={96} className={styles.mechLegendKey}>底板推荐焊盘</text>
          <text x={188} y={113} className={styles.mechLegendVal}>1.20 × 0.60 mm 椭圆</text>

          <text x={177} y={133} textAnchor="middle" className={styles.mechLegendSub}>封装：T153MX_CORE_140P_SMD · 4× C1.00 倒角</text>
        </g>
      </svg>
      <figcaption className={styles.caption}>图 4：mCore-T153MX 核心板 2D 机械外形、邮票孔局部放大与底板推荐封装尺寸图</figcaption>
    </figure>
  );
}
