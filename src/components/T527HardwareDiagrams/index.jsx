import React, { useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

/**
 * 1. Avaota-A1 T527 SBC Overview Card (3/4 studio render + structured key specs)
 */
export function SbcOverviewCard() {
  const imgUrl = useBaseUrl('/img/t527-hero-board.png');
  const specs = [
    { k: '主控芯片', v: 'Allwinner T527 (22 nm · BGA664)' },
    { k: '异构处理器', v: '8× Cortex-A55 @ 1.8 GHz + E906 + HiFi4 DSP' },
    { k: '图形与 AI', v: 'Mali-G57 + 2 TOPS NPU · 4K@60 视频解码' },
    { k: '内存 / 闪存', v: 'LPDDR4/4X (1–4 GB) · eMMC 5.1 (16–128 GB)' },
    { k: '板卡规格', v: '100.00 × 75.00 mm · 8 层沉金 PCB · CERN-OHL-S' },
    { k: '供电与 IO 域', v: 'DC 12V@2A (双 PMIC) · 3.3V 主 IO / 1.8V CSI & Wi-Fi' },
  ];

  return (
    <div className={styles.overviewCard}>
      <div className={styles.overviewMedia}>
        <img
          src={imgUrl}
          alt="Avaota-A1 T527 单板计算机 3/4 视角渲染图"
          className={styles.overviewImg}
          width={270}
          height={203}
        />
        <div className={styles.dimTag}>100.00 × 75.00 mm · 一体化 SBC (v1.7)</div>
      </div>

      <div className={styles.overviewSpecs}>
        <div className={styles.overviewHeader}>
          <span className={styles.modelBadge}>SBC</span>
          <strong className={styles.modelTitle}>T527-AvaotaA1 八核 AIoT 开发板</strong>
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
 * 2. Avaota-A1 T527 System Block Diagram
 */
export function SbcBlockDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 980 460"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-block-title"
      >
        <title id="t527-block-title">T527-AvaotaA1 单板计算机硬件系统架构框图</title>
        <defs>
          <marker id="t527-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowBlue} />
          </marker>
          <marker id="t527-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowGreen} />
          </marker>
          <marker id="t527-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowAmber} />
          </marker>
        </defs>

        <rect x="272" y="16" width="436" height="428" rx="16" className={styles.boardContainer} />
        <text x="490" y="40" textAnchor="middle" className={styles.boardTitle}>
          Avaota-A1 核心计算子系统 (100.00 × 75.00 mm · 8-Layer PCB)
        </text>

        {/* Top row: Dual PMIC + Clocks */}
        <rect x="292" y="54" width="194" height="62" rx="10" className={styles.boxAmber} />
        <text x="389" y="76" textAnchor="middle" className={styles.boxTitle}>双 PMIC 供电系统</text>
        <text x="389" y="94" textAnchor="middle" className={styles.boxSub}>DC 12V → TPS54531 (5V)</text>
        <text x="389" y="108" textAnchor="middle" className={styles.boxSub}>AXP717B + AXP323 多轨稳压</text>

        <rect x="502" y="54" width="186" height="62" rx="10" className={styles.boxPurple} />
        <text x="595" y="76" textAnchor="middle" className={styles.boxTitle}>系统与 RTC 时钟</text>
        <text x="595" y="94" textAnchor="middle" className={styles.boxSub}>X1 · 24 MHz DCXO 主晶振</text>
        <text x="595" y="108" textAnchor="middle" className={styles.boxSub}>X2 · 32.768 kHz RTC 晶振</text>

        <line x1="389" y1="116" x2="389" y2="144" className={styles.lineAmber} markerEnd="url(#t527-arr-amber)" />
        <line x1="595" y1="116" x2="595" y2="144" className={styles.lineBlue} markerEnd="url(#t527-arr-blue)" />

        {/* Central SoC Block */}
        <rect x="292" y="148" width="396" height="172" rx="12" className={styles.boxSoc} />
        <text x="490" y="172" textAnchor="middle" className={styles.socHeading}>Allwinner T527 (U14 · BGA664)</text>

        <rect x="308" y="186" width="176" height="58" rx="8" className={styles.subCoreA55} />
        <text x="396" y="208" textAnchor="middle" className={styles.subCoreTitle}>8× Arm Cortex-A55</text>
        <text x="396" y="226" textAnchor="middle" className={styles.subCoreSub}>最高 1.8 GHz · 64-bit Linux</text>

        <rect x="496" y="186" width="176" height="58" rx="8" className={styles.subCoreGpu} />
        <text x="584" y="208" textAnchor="middle" className={styles.subCoreTitle}>Mali-G57 + 4K VPU</text>
        <text x="584" y="226" textAnchor="middle" className={styles.subCoreSub}>GLES 3.2 / Vulkan 1.3 · 4K@60</text>

        <rect x="308" y="252" width="176" height="56" rx="8" className={styles.subCoreRcpu} />
        <text x="396" y="274" textAnchor="middle" className={styles.subCoreTitle}>E906 RISC-V + HiFi4</text>
        <text x="396" y="292" textAnchor="middle" className={styles.subCoreSub}>200 MHz 实时核 · 600 MHz DSP</text>

        <rect x="496" y="252" width="176" height="56" rx="8" className={styles.subCoreNpu} />
        <text x="584" y="274" textAnchor="middle" className={styles.subCoreTitle}>2 TOPS AI NPU + ISP</text>
        <text x="584" y="292" textAnchor="middle" className={styles.subCoreSub}>INT8/INT16 · 8M 在线 / 13M 离线</text>

        {/* Bottom row inside core: LPDDR4X + eMMC + SPI NAND */}
        <line x1="360" y1="320" x2="360" y2="354" className={styles.lineBlue} markerStart="url(#t527-arr-blue)" markerEnd="url(#t527-arr-blue)" />
        <line x1="490" y1="320" x2="490" y2="354" className={styles.lineGreen} markerStart="url(#t527-arr-green)" markerEnd="url(#t527-arr-green)" />
        <line x1="620" y1="320" x2="620" y2="354" className={styles.lineGreen} markerStart="url(#t527-arr-green)" markerEnd="url(#t527-arr-green)" />

        <rect x="292" y="358" width="132" height="72" rx="10" className={styles.boxBlue} />
        <text x="358" y="380" textAnchor="middle" className={styles.boxTitle}>LPDDR4/4X</text>
        <text x="358" y="398" textAnchor="middle" className={styles.boxSub}>UD1 · 1 / 2 / 4 GB</text>
        <text x="358" y="414" textAnchor="middle" className={styles.boxSub}>1.1V DCDC3</text>

        <rect x="432" y="358" width="122" height="72" rx="10" className={styles.boxGreen} />
        <text x="493" y="380" textAnchor="middle" className={styles.boxTitle}>eMMC 5.1</text>
        <text x="493" y="398" textAnchor="middle" className={styles.boxSub}>U8 · 16–128 GB</text>
        <text x="493" y="414" textAnchor="middle" className={styles.boxSub}>SDC2 · 1.8V/3.3V</text>

        <rect x="562" y="358" width="126" height="72" rx="10" className={styles.boxExt} />
        <text x="625" y="380" textAnchor="middle" className={styles.boxTitle}>TF + BIOS</text>
        <text x="625" y="398" textAnchor="middle" className={styles.boxSub}>SIM1 SD3.0 (SDC0)</text>
        <text x="625" y="414" textAnchor="middle" className={styles.boxSub}>U18 SPI NAND 焊盘</text>

        {/* Left External Interfaces */}
        <rect x="14" y="54" width="218" height="82" rx="10" className={styles.boxExt} />
        <text x="123" y="78" textAnchor="middle" className={styles.boxTitle}>双千兆以太网 (RJ1 / RJ2)</text>
        <text x="123" y="98" textAnchor="middle" className={styles.boxSub}>U12 / U13 双 RTL8211F-CG PHY</text>
        <text x="123" y="116" textAnchor="middle" className={styles.boxSub}>GMAC0 + GMAC1 · 1000M RGMII</text>
        <line x1="232" y1="95" x2="290" y2="180" className={styles.lineGreen} markerStart="url(#t527-arr-green)" markerEnd="url(#t527-arr-green)" />

        <rect x="14" y="164" width="218" height="82" rx="10" className={styles.boxExt} />
        <text x="123" y="188" textAnchor="middle" className={styles.boxTitle}>Wi-Fi 6 / 蓝牙 5.4 (U9)</text>
        <text x="123" y="208" textAnchor="middle" className={styles.boxSub}>AW869C · SDC1 (PG0–5 · 1.8V)</text>
        <text x="123" y="226" textAnchor="middle" className={styles.boxSub}>UART1 (PG6–9) + RF1 IPEX 座</text>
        <line x1="232" y1="205" x2="290" y2="215" className={styles.lineGreen} markerStart="url(#t527-arr-green)" markerEnd="url(#t527-arr-green)" />

        <rect x="14" y="274" width="218" height="82" rx="10" className={styles.boxExt} />
        <text x="123" y="298" textAnchor="middle" className={styles.boxTitle}>USB 3.0 / Type-C / 调试</text>
        <text x="123" y="318" textAnchor="middle" className={styles.boxSub}>USB2 双层 (USB 3.0 + USB 2.0)</text>
        <text x="123" y="336" textAnchor="middle" className={styles.boxSub}>USB3 Type-C (USB0 + UART0)</text>
        <line x1="232" y1="315" x2="290" y2="265" className={styles.lineGreen} markerStart="url(#t527-arr-green)" markerEnd="url(#t527-arr-green)" />

        <rect x="14" y="372" width="218" height="72" rx="10" className={styles.boxExt} />
        <text x="123" y="395" textAnchor="middle" className={styles.boxTitle}>CAN · 音频 · IR · WS2812B</text>
        <text x="123" y="413" textAnchor="middle" className={styles.boxSub}>CN3 TJA1051T (PI15/16) · CN2 3.5mm</text>
        <text x="123" y="429" textAnchor="middle" className={styles.boxSub}>CGQ1 IR (PI8) · 4× RGB LED (PH19)</text>
        <line x1="232" y1="406" x2="290" y2="300" className={styles.lineGreen} markerStart="url(#t527-arr-green)" markerEnd="url(#t527-arr-green)" />

        {/* Right External Interfaces */}
        <rect x="748" y="54" width="218" height="82" rx="10" className={styles.boxExt} />
        <text x="857" y="78" textAnchor="middle" className={styles.boxTitle}>HDMI 2.0 + DisplayPort</text>
        <text x="857" y="98" textAnchor="middle" className={styles.boxSub}>USB1 HDMI 2.0 (3840×2160@60)</text>
        <text x="857" y="116" textAnchor="middle" className={styles.boxSub}>U15 DP (2560×1600@60)</text>
        <line x1="690" y1="180" x2="748" y2="95" className={styles.lineBlue} markerStart="url(#t527-arr-blue)" markerEnd="url(#t527-arr-blue)" />

        <rect x="748" y="164" width="218" height="82" rx="10" className={styles.boxExt} />
        <text x="857" y="188" textAnchor="middle" className={styles.boxTitle}>1.14" 彩屏 + 50-Pin 显示座</text>
        <text x="857" y="208" textAnchor="middle" className={styles.boxSub}>TFT1 240×135 IPS (PL8–13)</text>
        <text x="857" y="226" textAnchor="middle" className={styles.boxSub}>背面 FPC1 RGB/LVDS/DSI + 触摸</text>
        <line x1="690" y1="215" x2="748" y2="205" className={styles.lineBlue} markerStart="url(#t527-arr-blue)" markerEnd="url(#t527-arr-blue)" />

        <rect x="748" y="274" width="218" height="82" rx="10" className={styles.boxExt} />
        <text x="857" y="298" textAnchor="middle" className={styles.boxTitle}>30-Pin MIPI CSI 摄像头</text>
        <text x="857" y="318" textAnchor="middle" className={styles.boxSub}>背面 FPC2 · 4-Lane (OV13850)</text>
        <text x="857" y="336" textAnchor="middle" className={styles.boxSub}>PK0–11/18/21–23 · 固定 1.8V IO</text>
        <line x1="690" y1="265" x2="748" y2="315" className={styles.lineBlue} markerStart="url(#t527-arr-blue)" markerEnd="url(#t527-arr-blue)" />

        <rect x="748" y="372" width="218" height="72" rx="10" className={styles.boxExt} />
        <text x="857" y="395" textAnchor="middle" className={styles.boxTitle}>40-Pin GPIO + 系统按键</text>
        <text x="857" y="413" textAnchor="middle" className={styles.boxSub}>H1 (PE/PB/PL/PM · 3.3V IO)</text>
        <text x="857" y="429" textAnchor="middle" className={styles.boxSub}>ON / RESET / FEL · CN4 5V 风扇</text>
        <line x1="690" y1="300" x2="748" y2="406" className={styles.lineBlue} markerStart="url(#t527-arr-blue)" markerEnd="url(#t527-arr-blue)" />
      </svg>
      <figcaption className={styles.caption}>图 1：T527-AvaotaA1 (v1.7) 单板计算机硬件系统框图</figcaption>
    </figure>
  );
}

/**
 * 3. Avaota-A1 Power Rail & IO Voltage Domain Tree (from Avaota Pi A_100ASK_1.7 schematic)
 */
export function SbcPowerDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 980 430"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-pwr-title"
      >
        <title id="t527-pwr-title">T527-AvaotaA1 电源树与 GPIO IO 电压域分配图</title>
        <defs>
          <marker id="t527-parr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowRed} />
          </marker>
          <marker id="t527-parr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowAmber} />
          </marker>
          <marker id="t527-parr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowBlue} />
          </marker>
          <marker id="t527-parr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowGreen} />
          </marker>
        </defs>

        {/* Column 1: Dual Power Input */}
        <rect x="14" y="94" width="144" height="94" rx="12" className={styles.boxRed} />
        <text x="86" y="120" textAnchor="middle" className={styles.boxTitle}>DC1 12V 输入</text>
        <text x="86" y="139" textAnchor="middle" className={styles.boxSub}>12V@2A (9V@3A)</text>
        <text x="86" y="156" textAnchor="middle" className={styles.boxSub}>D2 TVS + Q1 防反接</text>
        <text x="86" y="172" textAnchor="middle" className={styles.boxSub}>U3 TPS54531 → 5V</text>

        <rect x="14" y="236" width="144" height="84" rx="12" className={styles.boxAmber} />
        <text x="86" y="262" textAnchor="middle" className={styles.boxTitle}>USB3 Type-C</text>
        <text x="86" y="281" textAnchor="middle" className={styles.boxSub}>5V VBUS-USB</text>
        <text x="86" y="298" textAnchor="middle" className={styles.boxSub}>D3 / D4 SS54 合路</text>

        <path d="M 158 141 H 184 V 206 H 208" fill="none" className={styles.lineRed} markerEnd="url(#t527-parr-red)" />
        <path d="M 158 278 H 184 V 222 H 208" fill="none" className={styles.lineAmber} markerEnd="url(#t527-parr-amber)" />

        {/* Column 2: VBUS -> Dual PMICs */}
        <rect x="212" y="152" width="176" height="126" rx="12" className={styles.boxAmber} />
        <text x="300" y="178" textAnchor="middle" className={styles.boxTitle}>VBUS 5V → 双 PMIC</text>
        <text x="300" y="199" textAnchor="middle" className={styles.boxSub}>U4 · AXP717B (主 PMIC)</text>
        <text x="300" y="216" textAnchor="middle" className={styles.boxSub}>U5 · AXP323 (大核/NPU)</text>
        <text x="300" y="236" textAnchor="middle" className={styles.boxSub}>同时直供 USB Host / 40P</text>
        <text x="300" y="252" textAnchor="middle" className={styles.boxSub}>50P / FAN / WS2812B / CAN</text>

        {/* Arrows from PMICs to 5 output rail groups */}
        <path d="M 388 172 H 416 V 54 H 452" fill="none" className={styles.lineRed} markerEnd="url(#t527-parr-red)" />
        <path d="M 388 192 H 426 V 134 H 452" fill="none" className={styles.lineGreen} markerEnd="url(#t527-parr-green)" />
        <path d="M 388 215 H 452" fill="none" className={styles.lineGreen} markerEnd="url(#t527-parr-green)" />
        <path d="M 388 238 H 426 V 296 H 452" fill="none" className={styles.lineBlue} markerEnd="url(#t527-parr-blue)" />
        <path d="M 388 258 H 416 V 376 H 452" fill="none" className={styles.lineBlue} markerEnd="url(#t527-parr-blue)" />

        {/* Column 3: Detailed Rail Groups */}
        <rect x="456" y="20" width="510" height="68" rx="10" className={styles.boxRed} />
        <text x="472" y="42" className={styles.boxTitleLeft}>核心内核与内存轨（AXP717B + AXP323）</text>
        <text x="472" y="60" className={styles.boxSubLeft}>DCDC1 (CPUL) · AXP323 DCDC1/2 (CPUB) · DCDC3 (NPU/DSP/RISC-V)</text>
        <text x="472" y="76" className={styles.boxSubLeft}>DCDC2 (SYS/GPU/VE/DE 0.9V) · DCDC3 (LPDDR4X 1.1V) · CPUSLDO · VRTC</text>

        <rect x="456" y="100" width="510" height="68" rx="10" className={styles.boxGreen} />
        <text x="472" y="122" className={styles.boxTitleLeft}>主 3.3V 外设与扩展 IO 域（AXP717B DCDC4）</text>
        <text x="472" y="140" className={styles.boxSubLeft}>VCC-PD (50P 显示) · VCC-PE (40P 排针) · VCC-PI (CAN/IR) · VCC-PJ (SPI0)</text>
        <text x="472" y="156" className={styles.boxSubLeft}>同步供 40P/50P/CSI 3.3V、TFT1、双千兆 PHY、Wi-Fi VBAT、USB33</text>

        <rect x="456" y="180" width="510" height="68" rx="10" className={styles.boxGreen} />
        <text x="472" y="202" className={styles.boxTitleLeft}>系统 3.3V IO 域（CLDO3 + ALDO3）</text>
        <text x="472" y="220" className={styles.boxSubLeft}>CLDO3 (3.3V)：VCC-IO (PB 串口/触摸 · PF TF 卡 · PH LEDC) · eMMC VCC · U18</text>
        <text x="472" y="236" className={styles.boxSubLeft}>ALDO3 (3.3V)：VCC-PL (TFT1 / 40P Pin31–38) · VCC-PM (DSP-UART / S-TWI1)</text>

        <rect x="456" y="260" width="510" height="72" rx="10" className={styles.boxBlueDashed} />
        <text x="472" y="282" className={styles.boxTitleLeft}>1.8V 高速外设 IO 域（BLDO1 + BLDO3）</text>
        <text x="472" y="300" className={styles.boxSubLeft}>BLDO1 (1.8V)：VCC-PG (AW869C Wi-Fi SDIO / UART1) · VCC-LVDS0/1</text>
        <text x="472" y="318" className={styles.boxWarnLeft}>⚠ BLDO3 (1.8V)：VCC-PK (背面 30P MIPI CSI 全信号) + HDMI/eDP/PCIe 1.8V</text>

        <rect x="456" y="344" width="510" height="68" rx="10" className={styles.boxBlue} />
        <text x="472" y="366" className={styles.boxTitleLeft}>1.8V 存储与模拟基准域（CLDO1 / CLDO2 / BLDO2 / ALDO4）</text>
        <text x="472" y="384" className={styles.boxSubLeft}>CLDO1 (VCC-PC eMMC IO) · BLDO2 (LPDDR4 VDD1 & 使能 AXP323)</text>
        <text x="472" y="400" className={styles.boxSubLeft}>ALDO4 (AVCC / PLL / DCXO / ADC) · CLDO2 (EFUSE)</text>
      </svg>
      <figcaption className={styles.caption}>图 2：T527-AvaotaA1 (v1.7) 电源树与 GPIO Bank 电压域映射</figcaption>
    </figure>
  );
}

const H1_EVEN = [
  { p: 2, label: '5V', type: 'pwr5', desc: 'VBUS 5.0V 电源输出' },
  { p: 4, label: '5V', type: 'pwr5', desc: 'VBUS 5.0V 电源输出' },
  { p: 6, label: 'GND', type: 'gnd', desc: '系统地 GND（调试串口地线）' },
  { p: 8, label: 'TX0', type: 'uart', desc: 'PB9 · UART0-TX (CPUX-TX，与 Type-C 并联)' },
  { p: 10, label: 'RX0', type: 'uart', desc: 'PB10 · UART0-RX (CPUX-RX，与 Type-C 并联)' },
  { p: 12, label: 'PE0', type: 'gpio', desc: 'PE0 · MCSI0-MCLK / EINT0 (3.3V)' },
  { p: 14, label: 'GND', type: 'gnd', desc: '系统地 GND' },
  { p: 16, label: 'PE3', type: 'gpio', desc: 'PE3 · TWI3-SCK / UART4-RTS (3.3V)' },
  { p: 18, label: 'PE9', type: 'gpio', desc: 'PE9 · I2S2-DIN0 / EINT9 (3.3V)' },
  { p: 20, label: 'GND', type: 'gnd', desc: '系统地 GND' },
  { p: 22, label: 'PE5', type: 'gpio', desc: 'PE5 · I2S2-MCLK / LEDC (3.3V)' },
  { p: 24, label: 'PE7', type: 'gpio', desc: 'PE7 · I2S2-LRCK / LCD1-TRIG (3.3V)' },
  { p: 26, label: 'PE12', type: 'gpio', desc: 'PE12 · SPI2-CLK / TWI1-SDA / UART6-RX' },
  { p: 28, label: 'PM2', type: 'i2c', desc: 'PM2 · S-TWI1-SCK / S-PWM6 (3.3V ALDO3)' },
  { p: 30, label: 'GND', type: 'gnd', desc: '系统地 GND' },
  { p: 32, label: 'PL8*', type: 'tft', desc: 'PL8 · SPI-LCD-BLK（与板载 TFT1 背光共用）' },
  { p: 34, label: 'GND', type: 'gnd', desc: '系统地 GND' },
  { p: 36, label: 'PL11*', type: 'tft', desc: 'PL11 · SPI-LCD-CLK（与板载 TFT1 时钟共用）' },
  { p: 38, label: 'PL13*', type: 'tft', desc: 'PL13 · SPI-LCD-DC（与板载 TFT1 RS/DC 共用）' },
  { p: 40, label: 'PM1', type: 'uart', desc: 'PM1 · DSP-UART-RX (S-UART0/1-RX)' },
];

const H1_ODD = [
  { p: 1, label: '3V3', type: 'pwr3', desc: 'DCDC4 3.3V 电源输出' },
  { p: 3, label: 'PE15', type: 'gpio', desc: 'PE15 · PWM-2 / MCSI2-MCLK (3.3V)' },
  { p: 5, label: 'PE14', type: 'gpio', desc: 'PE14 · SPI2-MISO / TWI4-SDA / UART5-RX' },
  { p: 7, label: 'PE11', type: 'gpio', desc: 'PE11 · SPI2-CS0 / TWI1-SCK / UART6-TX' },
  { p: 9, label: 'GND', type: 'gnd', desc: '系统地 GND' },
  { p: 11, label: 'PE13', type: 'gpio', desc: 'PE13 · SPI2-MOSI / TWI4-SCK / UART5-TX' },
  { p: 13, label: 'PE2', type: 'gpio', desc: 'PE2 · TWI2-SDA / UART4-RX (3.3V)' },
  { p: 15, label: 'PE4', type: 'gpio', desc: 'PE4 · TWI3-SDA / UART4-CTS (3.3V)' },
  { p: 17, label: '3V3', type: 'pwr3', desc: 'DCDC4 3.3V 电源输出' },
  { p: 19, label: 'PE6', type: 'gpio', desc: 'PE6 · I2S2-BCLK / LCD0-TRIG (3.3V)' },
  { p: 21, label: 'PE1', type: 'gpio', desc: 'PE1 · TWI2-SCK / UART4-TX (3.3V)' },
  { p: 23, label: 'PE8', type: 'gpio', desc: 'PE8 · I2S2-DOUT0 / LCD2-TRIG (3.3V)' },
  { p: 25, label: 'GND', type: 'gnd', desc: '系统地 GND' },
  { p: 27, label: 'PE10', type: 'gpio', desc: 'PE10 · PWM-3 / MCSI3-MCLK (3.3V)' },
  { p: 29, label: 'PM3', type: 'i2c', desc: 'PM3 · S-TWI1-SDA / S-PWM7 (3.3V ALDO3)' },
  { p: 31, label: 'PL9*', type: 'tft', desc: 'PL9 · SPI-LCD-RST（与板载 TFT1 复位共用）' },
  { p: 33, label: 'PL10*', type: 'tft', desc: 'PL10 · SPI-LCD-CS（与板载 TFT1 片选共用）' },
  { p: 35, label: 'PL12*', type: 'tft', desc: 'PL12 · SPI-LCD-MOSI（与板载 TFT1 数据共用）' },
  { p: 37, label: 'PM0', type: 'uart', desc: 'PM0 · DSP-UART-TX (S-UART0/1-TX)' },
  { p: 39, label: 'GND', type: 'gnd', desc: '系统地 GND' },
];

const PIN_COLOR = {
  pwr5: '#ef4444',
  pwr3: '#f59e0b',
  gnd: '#475569',
  uart: '#0284c7',
  i2c: '#8b5cf6',
  gpio: '#10b981',
  tft: '#f97316',
};

/**
 * 4. Interactive 40-Pin GPIO Header Map (syncs with T527PinoutTable below)
 */
export function Header40PinDiagram() {
  const [selected, setSelected] = useState(H1_EVEN[3]); // Pin 8 UART0-TX default

  const handleSelect = (item) => {
    setSelected(item);
    window.dispatchEvent(
      new CustomEvent('t527-pinout-select', {
        detail: { conn: 'H1', query: `H1-${item.p}` },
      }),
    );
  };

  const handleShowAllH1 = () => {
    window.dispatchEvent(
      new CustomEvent('t527-pinout-select', {
        detail: { conn: 'H1', query: '' },
      }),
    );
  };

  return (
    <div className={styles.headerCard}>
      <div className={styles.headerTop}>
        <span className={styles.headerTitle}>H1 · 40-Pin 2.54 mm 扩展排针俯视图（点击任意引脚在下表精准定位）</span>
        <div className={styles.headerLegend}>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#ef4444' }} />5V</span>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#f59e0b' }} />3.3V</span>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#475569' }} />GND</span>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#0284c7' }} />UART</span>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#8b5cf6' }} />I2C</span>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#10b981' }} />3.3V GPIO</span>
          <span className={styles.legChip}><span className={styles.legDot} style={{ background: '#f97316' }} />*与板载屏共用</span>
        </div>
      </div>

      <div className={styles.pinGridWrap}>
        <div className={styles.pinGrid} role="group" aria-label="40-Pin 排针引脚交互矩阵">
          {[...H1_EVEN, ...H1_ODD].map((item) => {
            const isSel = selected.p === item.p;
            return (
              <button
                key={item.p}
                type="button"
                className={`${styles.pinBtn} ${isSel ? styles.pinBtnActive : ''}`}
                aria-pressed={isSel}
                onClick={() => handleSelect(item)}
                title={`Pin ${item.p}: ${item.desc}`}
              >
                <span className={styles.pinIdx}>{item.p}</span>
                <span className={styles.pinBall} style={{ background: PIN_COLOR[item.type] }} />
                <span className={styles.pinShort}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.pinDetailBar}>
        <div>
          <strong>H1 Pin {selected.p} ({selected.label})</strong>：{selected.desc}
        </div>
        <button type="button" className={styles.jumpTableBtn} onClick={handleShowAllH1}>
          显示全部 40-Pin 引脚
        </button>
      </div>
    </div>
  );
}

/**
 * 5. T527-AvaotaA1 2D Mechanical Outline & Mounting Hole Blueprint (CAD-exact 0.01 mm from Avaota Pi A_100ASK_1.7)
 *    Origin (0, 0) = Top-Left corner of 100.00 × 75.00 mm PCB outline (R3.00 mm corners).
 *    Clean Top / Bottom view toggle eliminates rear-component overlap clutter while preserving exact CAD coordinates.
 */
export function SbcMechanicalDiagram() {
  const [viewSide, setViewSide] = useState('top'); // 'top' | 'bottom'
  const isTop = viewSide === 'top';

  const ox = 142;
  const oy = 102;
  const sc = 5.45; // 100mm -> 545px (X: 142..687), 75mm -> 408.75px (Y: 102..510.75)
  const sx = (mm) => +(ox + mm * sc).toFixed(1);
  const sy = (mm) => +(oy + mm * sc).toFixed(1);
  const sw = (mm) => +(mm * sc).toFixed(1);

  const mainHoles = [
    { id: 'H1', x: 3.12, y: 3.02, dx: 0, dy: 25 },
    { id: 'H2', x: 60.68, y: 3.07, dx: 0, dy: 25 },
    { id: 'H3', x: 96.9, y: 3.17, dx: 0, dy: 25 },
    { id: 'H4', x: 2.9, y: 72.0, dx: 0, dy: -21 },
    { id: 'H5', x: 97.05, y: 71.98, dx: 0, dy: -21 },
  ];
  const hsHoles = [
    { id: 'HS1', x: 51.28, y: 11.7, dx: -24, dy: 4 },
    { id: 'HS2', x: 71.48, y: 42.57, dx: 24, dy: 4 },
  ];

  const frontEdgeCenters = [
    { x: 12.57, txt: '12.6', y2: 74.98 },
    { x: 29.03, txt: '29.0', y2: 79.38 },
    { x: 43.04, txt: '43.0', y2: 79.38 },
    { x: 53.11, txt: '53.1', y2: 79.43 },
    { x: 67.18, txt: '67.2', y2: 79.6 },
    { x: 85.45, txt: '85.5', y2: 79.61 },
  ];

  return (
    <figure className={styles.diagramFrame}>
      <div className={styles.mechToolbar}>
        <div className={styles.mechToolbarTitle}>
          <span className={styles.mechBadge}>CAD 1:1 等比</span>
          <span>
            {isTop
              ? '正面器件布局与安装孔尺寸图（Top View · 原点为左上角）'
              : '背面扩展器件透视占位图（Bottom X-Ray · 坐标系与正面一致）'}
          </span>
        </div>
        <div className={styles.mechSwitch} role="group" aria-label="切换机械图纸正反面视图">
          <button
            type="button"
            aria-pressed={isTop}
            className={`${styles.mechSwitchBtn} ${isTop ? styles.mechSwitchBtnActive : ''}`}
            onClick={() => setViewSide('top')}
          >
            正面视图 (Top)
          </button>
          <button
            type="button"
            aria-pressed={!isTop}
            className={`${styles.mechSwitchBtn} ${!isTop ? styles.mechSwitchBtnActive : ''}`}
            onClick={() => setViewSide('bottom')}
          >
            背面占位 (Bottom)
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 1000 636"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-mech-title"
      >
        <title id="t527-mech-title">T527-AvaotaA1 100.00 × 75.00 mm 2D 机械尺寸与安装孔坐标图</title>
        <defs>
          <marker id="t527-dim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.dimArrow} />
          </marker>
        </defs>

        {/* ===== TOP MULTI-TIER DIMENSIONS ===== */}
        {/* Tier 1: Overall PCB Width 100.00 mm */}
        <line x1={sx(0)} y1={16} x2={sx(0)} y2={sy(0) - 4} className={styles.dimExt} />
        <line x1={sx(100)} y1={16} x2={sx(100)} y2={sy(0) - 4} className={styles.dimExt} />
        <line x1={sx(0) + 2} y1={24} x2={sx(100) - 2} y2={24} className={styles.dimLine} markerStart="url(#t527-dim-arr)" markerEnd="url(#t527-dim-arr)" />
        <rect x={sx(50) - 48} y={13} width={96} height={22} rx={4} className={styles.dimPill} />
        <text x={sx(50)} y={28.5} textAnchor="middle" className={styles.dimText}>100.00 mm</text>

        {/* Tier 2: Top M3 Hole Horizontal Pitch Breakdown: 3.12 | 57.56 | 36.22 | 3.10 mm */}
        <line x1={sx(3.12)} y1={48} x2={sx(3.12)} y2={sy(3.02)} className={styles.dimExt} />
        <line x1={sx(60.68)} y1={48} x2={sx(60.68)} y2={sy(3.07)} className={styles.dimExt} />
        <line x1={sx(96.9)} y1={48} x2={sx(96.9)} y2={sy(3.17)} className={styles.dimExt} />
        <line x1={sx(3.12) + 2} y1={58} x2={sx(60.68) - 2} y2={58} className={styles.dimLine} markerStart="url(#t527-dim-arr)" markerEnd="url(#t527-dim-arr)" />
        <rect x={sx(31.9) - 44} y={47} width={88} height={21} rx={4} className={styles.dimPill} />
        <text x={sx(31.9)} y={61.5} textAnchor="middle" className={styles.dimTextSub}>孔距 57.56</text>

        <line x1={sx(60.68) + 2} y1={58} x2={sx(96.9) - 2} y2={58} className={styles.dimLine} markerStart="url(#t527-dim-arr)" markerEnd="url(#t527-dim-arr)" />
        <rect x={sx(78.79) - 44} y={47} width={88} height={21} rx={4} className={styles.dimPill} />
        <text x={sx(78.79)} y={61.5} textAnchor="middle" className={styles.dimTextSub}>孔距 36.22</text>

        <text x={sx(0) - 6} y={62} textAnchor="end" className={styles.dimTiny}>3.12</text>
        <text x={sx(100) + 6} y={62} textAnchor="start" className={styles.dimTiny}>3.10</text>

        {/* ===== LEFT MULTI-TIER DIMENSIONS ===== */}
        {/* Tier 1: Overall PCB Height 75.00 mm */}
        <line x1={22} y1={sy(0)} x2={sx(0) - 4} y2={sy(0)} className={styles.dimExt} />
        <line x1={22} y1={sy(75)} x2={sx(0) - 4} y2={sy(75)} className={styles.dimExt} />
        <line x1={34} y1={sy(0) + 2} x2={34} y2={sy(75) - 2} className={styles.dimLine} markerStart="url(#t527-dim-arr)" markerEnd="url(#t527-dim-arr)" />
        <rect x={2} y={sy(37.5) - 18} width={64} height={36} rx={4} className={styles.dimPill} />
        <text x={34} y={sy(37.5) - 2} textAnchor="middle" className={styles.dimText}>75.00</text>
        <text x={34} y={sy(37.5) + 13} textAnchor="middle" className={styles.dimTiny}>mm</text>

        {/* Tier 2: Left Vertical Hole Pitch (H1->H4): 3.02 | 68.98 | 3.00 mm */}
        <line x1={82} y1={sy(3.02)} x2={sx(3.12)} y2={sy(3.02)} className={styles.dimExt} />
        <line x1={82} y1={sy(72.0)} x2={sx(2.9)} y2={sy(72.0)} className={styles.dimExt} />
        <line x1={96} y1={sy(3.02) + 2} x2={96} y2={sy(72.0) - 2} className={styles.dimLine} markerStart="url(#t527-dim-arr)" markerEnd="url(#t527-dim-arr)" />
        <rect x={68} y={sy(37.5) - 18} width={56} height={36} rx={4} className={styles.dimPill} />
        <text x={96} y={sy(37.5) - 3} textAnchor="middle" className={styles.dimTiny}>孔距</text>
        <text x={96} y={sy(37.5) + 12} textAnchor="middle" className={styles.dimTextSub}>68.98</text>
        <text x={96} y={sy(0) - 5} textAnchor="middle" className={styles.dimTiny}>3.02</text>
        <text x={96} y={sy(75) + 13} textAnchor="middle" className={styles.dimTiny}>3.00</text>

        {/* ===== PCB OUTLINE (100.00 × 75.00 mm, R3.00 mm) ===== */}
        <rect x={sx(0)} y={sy(0)} width={sw(100)} height={sw(75)} rx={sw(3)} className={styles.mechBoard} />

        {/* Origin Marker (0, 0) */}
        <circle cx={sx(0)} cy={sy(0)} r={3.5} className={styles.mechOriginDot} />

        {isTop ? (
          <>
            {/* ===== TOP-SIDE PURE HOUSING FOOTPRINTS (Zero Overlap · Exact CAD 0.01 mm) ===== */}
            {/* H1 40-Pin GPIO */}
            <rect x={sx(6.62)} y={sy(0.53)} width={sw(50.8)} height={sw(5.0)} rx={3} className={styles.mechGpio} />
            <text x={sx(32.02)} y={sy(3.15)} textAnchor="middle" dominantBaseline="central" className={styles.mechLabel}>
              H1 · 40-Pin GPIO (2.54 mm)
            </text>

            {/* CN2 Audio (-2.02mm top overhang, pure housing 6.10 x 14.00 mm) */}
            <rect x={sx(69.15)} y={sy(-2.02)} width={sw(6.1)} height={sw(14.0)} rx={3} className={styles.mechConn} />
            <g transform={`translate(${sx(72.2)}, ${sy(5.0)}) rotate(-90)`}>
              <text x={0} y={3.5} textAnchor="middle" className={styles.mechLabelTiny}>CN2 · 3.5mm</text>
            </g>

            {/* USB3 Type-C (-1.18mm top overhang, pure housing 8.94 x 7.30 mm) */}
            <rect x={sx(81.17)} y={sy(-1.18)} width={sw(8.94)} height={sw(7.3)} rx={3} className={styles.mechConn} />
            <text x={sx(85.64)} y={sy(2.0)} textAnchor="middle" className={styles.mechLabelTiny}>USB3</text>
            <text x={sx(85.64)} y={sy(4.9)} textAnchor="middle" className={styles.mechLabelTiny}>OTG</text>

            {/* RF1 IPEX & U9 Wi-Fi 6 */}
            <rect x={sx(7.2)} y={sy(9.6)} width={sw(2.6)} height={sw(2.6)} rx={1.5} className={styles.mechKey} />
            <text x={sx(8.5)} y={sy(14.8)} textAnchor="middle" className={styles.mechLabelTiny}>RF1</text>

            <rect x={sx(16.09)} y={sy(9.02)} width={sw(10.88)} height={sw(10.88)} rx={3} className={styles.mechConn} />
            <text x={sx(21.53)} y={sy(13.8)} textAnchor="middle" className={styles.mechLabelTiny}>U9</text>
            <text x={sx(21.53)} y={sy(16.9)} textAnchor="middle" className={styles.mechLabelTiny}>Wi-Fi 6</text>

            {/* PWR1 / RESET1 / FEL1 Keys & CN4 FAN */}
            {[
              { y: 23.76, label: 'ON' },
              { y: 31.22, label: 'RST' },
              { y: 38.69, label: 'FEL' },
            ].map((k) => (
              <g key={k.label}>
                <rect x={sx(25.47)} y={sy(k.y)} width={sw(4.2)} height={sw(3.4)} rx={2} className={styles.mechKey} />
                <text x={sx(27.57)} y={sy(k.y + 2.4)} textAnchor="middle" className={styles.mechLabelTiny}>{k.label}</text>
              </g>
            ))}

            <rect x={sx(16.31)} y={sy(40.89)} width={sw(5.98)} height={sw(7.24)} rx={2} className={styles.mechKey} />
            <text x={sx(19.3)} y={sy(45.1)} textAnchor="middle" className={styles.mechLabelTiny}>FAN</text>

            {/* U14 Allwinner T527, UD1 LPDDR4, U8 eMMC */}
            <rect x={sx(52.8)} y={sy(18.21)} width={sw(17.26)} height={sw(17.26)} rx={4} className={styles.mechSoc} />
            <text x={sx(61.43)} y={sy(25.6)} textAnchor="middle" className={styles.mechLabel}>U14 · T527</text>
            <text x={sx(61.43)} y={sy(29.3)} textAnchor="middle" className={styles.mechLabelTiny}>17.26×17.26</text>

            <rect x={sx(32.8)} y={sy(20.37)} width={sw(10.0)} height={sw(15.0)} rx={3} className={styles.mechConn} />
            <text x={sx(37.8)} y={sy(26.8)} textAnchor="middle" className={styles.mechLabelTiny}>UD1</text>
            <text x={sx(37.8)} y={sy(29.9)} textAnchor="middle" className={styles.mechLabelTiny}>DDR4</text>

            <rect x={sx(32.91)} y={sy(36.6)} width={sw(13.0)} height={sw(11.5)} rx={3} className={styles.mechConn} />
            <text x={sx(39.41)} y={sy(41.4)} textAnchor="middle" className={styles.mechLabelTiny}>U8</text>
            <text x={sx(39.41)} y={sy(44.5)} textAnchor="middle" className={styles.mechLabelTiny}>eMMC</text>

            {/* TFT1 1.14" IPS Screen (Exact CAD mtl55: X=[82.01..99.60], Y=[14.20..45.04], 3.80mm clear gap above CAN!) */}
            <rect x={sx(82.01)} y={sy(14.2)} width={sw(17.59)} height={sw(30.84)} rx={3} className={styles.mechTft} />
            <rect x={sx(82.35)} y={sy(42.0)} width={sw(16.9)} height={sw(2.6)} rx={1} fill="rgba(56, 189, 248, 0.28)" />
            <text x={sx(90.8)} y={sy(27.2)} textAnchor="middle" className={styles.mechLabelLight}>1.14" IPS</text>
            <text x={sx(90.8)} y={sy(31.2)} textAnchor="middle" className={styles.mechLabelLight}>TFT1</text>
            <text x={sx(90.8)} y={sy(35.0)} textAnchor="middle" className={styles.mechLabelLightSub}>17.6×30.8</text>

            {/* Right-edge CN3 CAN (3.80mm clear below TFT1, 1.86mm clear above RJ2) & CGQ1 IR */}
            <rect x={sx(95.54)} y={sy(48.84)} width={sw(3.61)} height={sw(7.24)} rx={2} className={styles.mechKey} />
            <g transform={`translate(${sx(97.34)}, ${sy(52.46)}) rotate(-90)`}>
              <text x={0} y={3.3} textAnchor="middle" className={styles.mechLabelTiny}>CAN</text>
            </g>

            <rect x={sx(94.8)} y={sy(59.43)} width={sw(4.44)} height={sw(3.8)} rx={2} className={styles.mechKey} />
            <text x={sx(97.02)} y={sy(62.0)} textAnchor="middle" className={styles.mechLabelTiny}>IR</text>

            {/* ===== FRONT-EDGE CONNECTORS (Pure Housing Bounds · Zero Overlap) ===== */}
            {/* DC1 12V (flush 0.00mm) */}
            <rect x={sx(7.37)} y={sy(62.35)} width={sw(10.35)} height={sw(12.63)} rx={3} className={styles.mechPwr} />
            <text x={sx(12.54)} y={sy(67.8)} textAnchor="middle" className={styles.mechLabel}>DC1</text>
            <text x={sx(12.54)} y={sy(71.4)} textAnchor="middle" className={styles.mechLabelTiny}>12V</text>

            {/* USB2 Dual USB 3.0 (+4.38mm) */}
            <rect x={sx(21.77)} y={sy(61.88)} width={sw(14.5)} height={sw(17.5)} rx={3} className={styles.mechConn} />
            <text x={sx(29.02)} y={sy(69.2)} textAnchor="middle" className={styles.mechLabel}>USB2</text>
            <text x={sx(29.02)} y={sy(73.0)} textAnchor="middle" className={styles.mechLabelTiny}>USB 3.0</text>

            {/* USB1 HDMI 2.0 (+4.38mm) */}
            <rect x={sx(39.18)} y={sy(56.28)} width={sw(7.7)} height={sw(23.1)} rx={3} className={styles.mechConn} />
            <g transform={`translate(${sx(43.03)}, ${sy(67.83)}) rotate(-90)`}>
              <text x={0} y={3.8} textAnchor="middle" className={styles.mechLabelTiny}>USB1 · HDMI</text>
            </g>

            {/* U15 DisplayPort (+4.43mm) */}
            <rect x={sx(49.22)} y={sy(53.43)} width={sw(7.52)} height={sw(26.0)} rx={3} className={styles.mechConn} />
            <g transform={`translate(${sx(52.98)}, ${sy(66.43)}) rotate(-90)`}>
              <text x={0} y={3.8} textAnchor="middle" className={styles.mechLabelTiny}>U15 · DP</text>
            </g>

            {/* RJ1 ETH0 (+4.60mm, HR911130A 16.40 × 21.67 mm) */}
            <rect x={sx(58.97)} y={sy(57.93)} width={sw(16.4)} height={sw(21.67)} rx={3} className={styles.mechEth} />
            <text x={sx(67.17)} y={sy(67.8)} textAnchor="middle" className={styles.mechLabel}>RJ1</text>
            <text x={sx(67.17)} y={sy(71.6)} textAnchor="middle" className={styles.mechLabelTiny}>ETH0</text>

            {/* RJ2 ETH1 (+4.61mm, HR911130A 16.40 × 21.67 mm) */}
            <rect x={sx(77.25)} y={sy(57.94)} width={sw(16.4)} height={sw(21.67)} rx={3} className={styles.mechEth} />
            <text x={sx(85.45)} y={sy(67.8)} textAnchor="middle" className={styles.mechLabel}>RJ2</text>
            <text x={sx(85.45)} y={sy(71.6)} textAnchor="middle" className={styles.mechLabelTiny}>ETH1</text>

            {/* Bottom Front-Edge Centerline Ticks & Reference Rail */}
            <line x1={sx(7.37)} y1={566} x2={sx(93.65)} y2={566} className={styles.dimExt} />
            {frontEdgeCenters.map((c) => (
              <g key={c.txt}>
                <line x1={sx(c.x)} y1={sy(c.y2) + 3} x2={sx(c.x)} y2={566} className={styles.dimExt} />
                <circle cx={sx(c.x)} cy={566} r={2.3} className={styles.dimArrow} />
                <text x={sx(c.x)} y={582} textAnchor="middle" className={styles.dimTiny}>{c.txt}</text>
              </g>
            ))}
            <text x={sx(50)} y={606} textAnchor="middle" className={styles.termFootnote}>
              前侧接口中心 X 坐标（mm）：DC1 12.57 · USB2 29.03 · USB1 43.04 · U15 53.11 · RJ1 67.18 · RJ2 85.45
            </text>
          </>
        ) : (
          <>
            {/* ===== BOTTOM-SIDE COMPONENTS ONLY (Zero Clutter · Exact CAD Bounds & Depths) ===== */}
            {/* FPC1 50-Pin Display */}
            <rect x={sx(0.35)} y={sy(35.21)} width={sw(8.34)} height={sw(30.12)} rx={3} className={styles.mechRearCard} />
            <g transform={`translate(${sx(4.52)}, ${sy(50.27)}) rotate(-90)`}>
              <text x={0} y={-2} textAnchor="middle" className={styles.mechLabel}>FPC1 · 50P 显示</text>
              <text x={0} y={11} textAnchor="middle" className={styles.mechLabelTiny}>8.3×30.1 · 深 -2.00</text>
            </g>

            {/* U18 SPI NAND / BIOS */}
            <rect x={sx(56.25)} y={sy(6.89)} width={sw(9.37)} height={sw(6.73)} rx={3} className={styles.mechRearCard} />
            <text x={sx(60.93)} y={sy(16.8)} textAnchor="middle" className={styles.mechLabel}>U18 · SPI NAND (BIOS)</text>
            <text x={sx(60.93)} y={sy(20.0)} textAnchor="middle" className={styles.mechLabelTiny}>中心 (61.5, 10.6) · 深 -0.80 mm</text>

            {/* SIM1 MicroSD / TF Card Slot */}
            <rect x={sx(86.31)} y={sy(10.36)} width={sw(12.9)} height={sw(15.64)} rx={3} className={styles.mechRearCard} />
            <text x={sx(92.76)} y={sy(16.8)} textAnchor="middle" className={styles.mechLabel}>SIM1</text>
            <text x={sx(92.76)} y={sy(20.1)} textAnchor="middle" className={styles.mechLabelTiny}>TF 卡座</text>
            <text x={sx(92.76)} y={sy(23.2)} textAnchor="middle" className={styles.mechLabelTiny}>-1.46 mm</text>

            {/* FPC2 30-Pin MIPI CSI (label placed cleanly above HS2 Y=42.57 to guarantee zero overlap) */}
            <rect x={sx(94.33)} y={sy(30.02)} width={sw(5.39)} height={sw(22.95)} rx={3} className={styles.mechRearCard} />
            <text x={sx(92.4)} y={sy(34.2)} textAnchor="end" className={styles.mechLabel}>FPC2 · 30P MIPI CSI</text>
            <text x={sx(92.4)} y={sy(37.6)} textAnchor="end" className={styles.mechLabelTiny}>(96.2, 39.3) · -2.00 mm</text>

            {/* Bottom through-hole solder pin keepout band along front connectors */}
            <rect x={sx(7.37)} y={sy(62.0)} width={sw(86.28)} height={sw(11.8)} rx={4} className={styles.mechRearZone} />
            <text x={sx(50.5)} y={sy(67.2)} textAnchor="middle" className={styles.mechLabelTiny}>
              前侧插件通孔焊脚禁布区（DC1 / USB2 / HDMI / DP / RJ1 / RJ2，最深 -2.53 mm）
            </text>
            <text x={sx(50.5)} y={sy(71.0)} textAnchor="middle" className={styles.mechLabelTiny}>
              结构设计建议：底壳内壁距 PCB 背面至少预留 ≥ 3.50 mm 净空
            </text>

            <text x={sx(50)} y={586} textAnchor="middle" className={styles.termFootnote}>
              提示：背面占位图沿用正面俯视 X/Y 坐标系（原点仍在左上角），可直接与外壳螺丝柱定位叠加核对
            </text>
          </>
        )}

        {/* ===== 5x M3 MOUNTING HOLES & 2x HEATSINK HOLES ===== */}
        {mainHoles.map((h) => (
          <g key={h.id}>
            <circle cx={sx(h.x)} cy={sy(h.y)} r={sw(2.5)} className={styles.mechHolePad} />
            <circle cx={sx(h.x)} cy={sy(h.y)} r={sw(1.65)} className={styles.mechHoleInner} />
            <line x1={sx(h.x) - 6} y1={sy(h.y)} x2={sx(h.x) + 6} y2={sy(h.y)} className={styles.mechCross} />
            <line x1={sx(h.x)} y1={sy(h.y) - 6} x2={sx(h.x)} y2={sy(h.y) + 6} className={styles.mechCross} />
            <text x={sx(h.x) + h.dx} y={sy(h.y) + h.dy} textAnchor="middle" className={styles.mechHoleId}>
              {h.id}
            </text>
          </g>
        ))}

        {hsHoles.map((h) => (
          <g key={h.id}>
            <circle cx={sx(h.x)} cy={sy(h.y)} r={sw(1.75)} className={styles.mechSubHolePad} />
            <circle cx={sx(h.x)} cy={sy(h.y)} r={sw(1.35)} className={styles.mechHoleInner} />
            <text x={sx(h.x) + h.dx} y={sy(h.y) + h.dy} textAnchor="middle" className={styles.mechHoleId}>
              {h.id}
            </text>
          </g>
        ))}

        {/* ===== RIGHT ENGINEERING SPECIFICATION & LEGEND CARD (59px clean gap from PCB) ===== */}
        <g transform="translate(746, 86)">
          <rect x={0} y={0} width={240} height={478} rx={10} className={styles.mechLegendBox} />
          <text x={14} y={26} className={styles.mechLegendTitle}>CAD 结构参数与伸出量</text>
          <line x1={12} y1={37} x2={228} y2={37} className={styles.mechLegendRule} />

          <text x={14} y={56} className={styles.mechLegendKey}>PCB 轮廓尺寸</text>
          <text x={14} y={74} className={styles.mechLegendVal}>100.00 × 75.00 mm · R3.00</text>
          <text x={14} y={90} className={styles.mechLegendSub}>8 层沉金 PCB · 常规板厚 1.60 mm</text>

          <text x={14} y={114} className={styles.mechLegendKey}>整板 3D 包络（含 1.60 mm 板厚）</text>
          <text x={14} y={132} className={styles.mechLegendVal}>100.00 × 81.63 × 22.28 mm</text>
          <text x={14} y={148} className={styles.mechLegendSub}>顶面最高 +18.15 (DP) · 背面 -2.53 mm</text>

          <line x1={12} y1={162} x2={228} y2={162} className={styles.mechLegendRule} />

          <circle cx={24} cy={184} r={8.5} className={styles.mechHolePad} />
          <circle cx={24} cy={184} r={5.2} className={styles.mechHoleInner} />
          <text x={40} y={181} className={styles.mechLegendVal}>H1–H5 主安装孔（5× M3）</text>
          <text x={40} y={197} className={styles.mechLegendSub}>Ø3.30 / 焊盘 Ø5.00 · 接地 GND</text>

          <circle cx={24} cy={224} r={7.2} className={styles.mechSubHolePad} />
          <circle cx={24} cy={224} r={4.5} className={styles.mechHoleInner} />
          <text x={40} y={221} className={styles.mechLegendVal}>HS1–HS2 散热孔（2×）</text>
          <text x={40} y={237} className={styles.mechLegendSub}>Ø2.70 / Ø3.50 · 对角距 36.88 mm</text>

          <rect x={16} y={252} width={16} height={13} rx={2} className={styles.mechRearCard} />
          <text x={40} y={262} className={styles.mechLegendVal}>背面扩展器件（点上方切换）</text>
          <text x={40} y={278} className={styles.mechLegendSub}>FPC1 50P · FPC2 30P · SIM1 · U18</text>

          <line x1={12} y1={292} x2={228} y2={292} className={styles.mechLegendRule} />

          <text x={14} y={312} className={styles.mechLegendKey}>边缘器件 CAD 实测伸出量</text>
          <text x={14} y={331} className={styles.mechLegendSub}>RJ1 / RJ2 (ETH0/1)：前边 +4.61 mm</text>
          <text x={14} y={348} className={styles.mechLegendSub}>U15 (DisplayPort)：前边 +4.43 mm</text>
          <text x={14} y={365} className={styles.mechLegendSub}>USB1 (HDMI) / USB2：前边 +4.38 mm</text>
          <text x={14} y={382} className={styles.mechLegendSub}>DC1 (12V 圆口)：前边齐平 0.00 mm</text>
          <text x={14} y={399} className={styles.mechLegendSub}>CN2 (3.5mm 音频)：顶边 -2.02 mm</text>
          <text x={14} y={416} className={styles.mechLegendSub}>USB3 (Type-C OTG)：顶边 -1.18 mm</text>

          <line x1={12} y1={430} x2={228} y2={430} className={styles.mechLegendRule} />
          <text x={14} y={448} className={styles.mechLegendSub}>原点 (0, 0)：正面俯视左上角</text>
          <text x={14} y={464} className={styles.mechLegendSub}>硬件版本：Avaota-A1 v1.7</text>
        </g>
      </svg>
      <figcaption className={styles.caption}>图 3：T527-AvaotaA1 (v1.7) 2D 等比机械尺寸、安装孔距与边缘接口伸出图纸（单位：mm）</figcaption>
    </figure>
  );
}

/**
 * 6. Dual Gigabit Ethernet Gateway & Subnet Isolation Topology Diagram
 */
export function DualEthernetTopologyDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 980 252"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-eth-topo-title"
      >
        <title id="t527-eth-topo-title">T527-AvaotaA1 双千兆以太网独立子网与边缘网关拓扑图</title>
        <defs>
          <marker id="t527-eth-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowGreen} />
          </marker>
          <marker id="t527-eth-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowBlue} />
          </marker>
          <marker id="t527-eth-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowAmber} />
          </marker>
        </defs>

        {/* Left: Uplink WAN / LAN */}
        <rect x="14" y="42" width="186" height="168" rx="12" className={styles.boxGreen} />
        <text x="107" y="74" textAnchor="middle" className={styles.boxTitle}>上行局域网 / 云端</text>
        <text x="107" y="100" textAnchor="middle" className={styles.boxSub}>路由器 / 交换机 / 互联网</text>
        <text x="107" y="122" textAnchor="middle" className={styles.boxSub}>网段：192.168.1.0/24</text>
        <text x="107" y="144" textAnchor="middle" className={styles.boxSub}>DHCP 自动获取 IP</text>
        <text x="107" y="176" textAnchor="middle" className={styles.boxSub}>数据回传 · SSH / 运维管理</text>

        {/* Left Link Arrow */}
        <line x1="202" y1="126" x2="276" y2="126" className={styles.lineGreen} markerStart="url(#t527-eth-arr-green)" markerEnd="url(#t527-eth-arr-green)" />
        <text x="239" y="110" textAnchor="middle" className={styles.boxTitle}>1000M</text>
        <text x="239" y="146" textAnchor="middle" className={styles.boxSub}>RJ1 (ETH0)</text>

        {/* Center: T527-AvaotaA1 Board */}
        <rect x="280" y="16" width="420" height="220" rx="14" className={styles.boardContainer} />
        <text x="490" y="40" textAnchor="middle" className={styles.boardTitle}>
          T527-AvaotaA1 双千兆边缘网关（Tina Linux 5.0）
        </text>

        {/* eth0 card */}
        <rect x="298" y="56" width="152" height="98" rx="10" className={styles.boxGreen} />
        <text x="374" y="80" textAnchor="middle" className={styles.boxTitle}>eth0 · GMAC0</text>
        <text x="374" y="101" textAnchor="middle" className={styles.boxSub}>U12 · RTL8211F-CG</text>
        <text x="374" y="119" textAnchor="middle" className={styles.boxSub}>前侧 RJ1（左）</text>
        <text x="374" y="139" textAnchor="middle" className={styles.boxSub}>DHCP 上行接口</text>

        {/* Internal bidirectional bridge arrow */}
        <line x1="452" y1="105" x2="528" y2="105" className={styles.lineAmber} markerStart="url(#t527-eth-arr-amber)" markerEnd="url(#t527-eth-arr-amber)" />
        <text x="490" y="92" textAnchor="middle" className={styles.boxSub}>Linux 路由</text>

        {/* eth1 card */}
        <rect x="530" y="56" width="152" height="98" rx="10" className={styles.boxBlue} />
        <text x="606" y="80" textAnchor="middle" className={styles.boxTitle}>eth1 · GMAC1</text>
        <text x="606" y="101" textAnchor="middle" className={styles.boxSub}>U13 · RTL8211F-CG</text>
        <text x="606" y="119" textAnchor="middle" className={styles.boxSub}>前侧 RJ2（右）</text>
        <text x="606" y="139" textAnchor="middle" className={styles.boxSub}>192.168.10.1/24</text>

        {/* Bottom policy bar */}
        <rect x="298" y="168" width="384" height="52" rx="10" className={styles.boxAmber} />
        <text x="490" y="190" textAnchor="middle" className={styles.boxTitle}>默认双网段隔离 · 按需开启三层转发 / NAT</text>
        <text x="490" y="209" textAnchor="middle" className={styles.boxSub}>sysctl net.ipv4.ip_forward=1 · iptables -t nat MASQUERADE</text>

        {/* Right Link Arrow */}
        <line x1="704" y1="126" x2="778" y2="126" className={styles.lineBlue} markerStart="url(#t527-eth-arr-blue)" markerEnd="url(#t527-eth-arr-blue)" />
        <text x="741" y="110" textAnchor="middle" className={styles.boxTitle}>1000M</text>
        <text x="741" y="146" textAnchor="middle" className={styles.boxSub}>RJ2 (ETH1)</text>

        {/* Right: Local Industrial / IPC Subnet */}
        <rect x="780" y="42" width="186" height="168" rx="12" className={styles.boxBlue} />
        <text x="873" y="74" textAnchor="middle" className={styles.boxTitle}>本地设备专网</text>
        <text x="873" y="100" textAnchor="middle" className={styles.boxSub}>RTSP 摄像头 / 工控 PLC</text>
        <text x="873" y="122" textAnchor="middle" className={styles.boxSub}>网段：192.168.10.0/24</text>
        <text x="873" y="144" textAnchor="middle" className={styles.boxSub}>独立二层广播域</text>
        <text x="873" y="176" textAnchor="middle" className={styles.boxSub}>本地采集 · 边缘 AI 分析</text>
      </svg>
      <figcaption className={styles.caption}>双千兆网口隔离采集与边缘网关转发参考拓扑（RJ1 上行 / RJ2 本地专网）</figcaption>
    </figure>
  );
}

/**
 * 7. Cortex-A55 (Linux) + XuanTie E906 (FreeRTOS) AMP Heterogeneous Architecture Diagram
 */
export function AmpHeteroDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 980 242"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-amp-title"
      >
        <title id="t527-amp-title">T527-AvaotaA1 A55 与 E906 RISC-V 异构通信架构图</title>
        <defs>
          <marker id="t527-amp-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" className={styles.arrowAmber} />
          </marker>
        </defs>

        {/* Left: Cortex-A55 Linux */}
        <rect x="14" y="16" width="350" height="210" rx="12" className={styles.boxBlue} />
        <text x="189" y="42" textAnchor="middle" className={styles.boxTitle}>8× Cortex-A55 · Tina Linux 5.15 主核</text>

        <rect x="30" y="56" width="318" height="46" rx="8" className={styles.boxExt} />
        <text x="189" y="75" textAnchor="middle" className={styles.boxTitle}>/sys/class/remoteproc/remoteproc1</text>
        <text x="189" y="93" textAnchor="middle" className={styles.boxSub}>e906_rproc 固件加载与启停控制</text>

        <rect x="30" y="110" width="318" height="46" rx="8" className={styles.boxExt} />
        <text x="189" y="129" textAnchor="middle" className={styles.boxTitle}>/usr/bin/amp_shell</text>
        <text x="189" y="147" textAnchor="middle" className={styles.boxSub}>Linux 侧 RPMsg 交互终端客户端</text>

        <rect x="30" y="164" width="318" height="46" rx="8" className={styles.boxExt} />
        <text x="189" y="183" textAnchor="middle" className={styles.boxTitle}>/dev/rpmsg_ctrl-e906_rproc@7130000</text>
        <text x="189" y="201" textAnchor="middle" className={styles.boxSub}>RPMsg 控制节点（动态创建 /dev/rpmsg1）</text>

        {/* Left <-> Center Arrow */}
        <line x1="366" y1="121" x2="404" y2="121" className={styles.lineAmber} markerStart="url(#t527-amp-arr-amber)" markerEnd="url(#t527-amp-arr-amber)" />

        {/* Center: IPC Bridge */}
        <rect x="408" y="46" width="164" height="150" rx="12" className={styles.boxAmber} />
        <text x="490" y="76" textAnchor="middle" className={styles.boxTitle}>片内核间通信</text>
        <text x="490" y="104" textAnchor="middle" className={styles.boxSub}>Linux remoteproc</text>
        <text x="490" y="126" textAnchor="middle" className={styles.boxSub}>VirtIO / RPMsg</text>
        <text x="490" y="148" textAnchor="middle" className={styles.boxSub}>sunxi-msgbox 邮箱</text>
        <text x="490" y="170" textAnchor="middle" className={styles.boxSub}>共享内存 VRing</text>

        {/* Center <-> Right Arrow */}
        <line x1="576" y1="121" x2="614" y2="121" className={styles.lineAmber} markerStart="url(#t527-amp-arr-amber)" markerEnd="url(#t527-amp-arr-amber)" />

        {/* Right: XuanTie E906 FreeRTOS */}
        <rect x="618" y="16" width="348" height="210" rx="12" className={styles.boxGreen} />
        <text x="792" y="42" textAnchor="middle" className={styles.boxTitle}>XuanTie E906 RISC-V · FreeRTOS (200 MHz)</text>

        <rect x="634" y="56" width="316" height="46" rx="8" className={styles.boxExt} />
        <text x="792" y="75" textAnchor="middle" className={styles.boxTitle}>/lib/firmware/amp_rv0.bin</text>
        <text x="792" y="93" textAnchor="middle" className={styles.boxSub}>由 A55 加载运行的 E906 RTOS 固件</text>

        <rect x="634" y="110" width="316" height="46" rx="8" className={styles.boxExt} />
        <text x="792" y="129" textAnchor="middle" className={styles.boxTitle}>msh &gt; 实时命令终端</text>
        <text x="792" y="147" textAnchor="middle" className={styles.boxSub}>free · ts · list_irq · 自定义 FINSH 命令</text>

        <rect x="634" y="164" width="316" height="46" rx="8" className={styles.boxExt} />
        <text x="792" y="183" textAnchor="middle" className={styles.boxTitle}>硬实时控制任务</text>
        <text x="792" y="201" textAnchor="middle" className={styles.boxSub}>微秒级响应 · 周期采样 / PWM / IO 保护</text>
      </svg>
      <figcaption className={styles.caption}>Cortex-A55（Linux）与 XuanTie E906（FreeRTOS）片内 AMP 异构通信架构</figcaption>
    </figure>
  );
}
