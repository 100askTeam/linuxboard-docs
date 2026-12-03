// Auto-generated from mCore-T153MX-OpenSCH_V1.pdf & DshanPI_OmniGate-T153MX_SCH_V1.pdf
// Verified 140/140 stamp-hole pins, zero duplicates.

export const PINOUT_EDGES = [
  { id: 'all', label: '全部 140-Pin' },
  { id: '1', label: '边 1 (Pin 1–35)' },
  { id: '2', label: '边 2 (Pin 36–70)' },
  { id: '3', label: '边 3 (Pin 71–105)' },
  { id: '4', label: '边 4 (Pin 106–140)' },
];

export const DOMAIN_FILTERS = [
  { id: 'all', label: '全部电源域' },
  { id: '1v8', label: '1.8V IO' },
  { id: '3v3', label: '3.3V IO' },
  { id: 'pwr', label: '电源脚' },
  { id: 'sys', label: '系统控制' },
  { id: 'gnd', label: 'GND' },
];

export const FUNC_FILTERS = [
  'UART', 'CAN', 'RGMII', 'SPI', 'I2C', 'PWM', 'MIPI/LCD', 'SDIO', 'GPADC', 'AUDIO/I2S', 'USB', 'LBUS',
];

export const PINOUT_ROWS = [
  {
    "pin": 1,
    "edge": 1,
    "coreNet": "UART2_TX",
    "socPin": "PB0",
    "ball": "H2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "BT_RST_N_SOC",
    "baseUsage": "Wi-Fi/BT 模组蓝牙复位 (AIC8800D80)",
    "mux": [
      "UART2-TX",
      "SPI3-CS0",
      "JTAG-MS",
      "PWM0-6",
      "RJTAG-MS",
      "RGMII_02-RXD1",
      "RMII2-RXD1",
      "PB-EINT0"
    ],
    "tags": [
      "PWM",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 2,
    "edge": 1,
    "coreNet": "UART8_RTS",
    "socPin": "PB6",
    "ball": "H3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "PCM_SYNC",
    "baseUsage": "蓝牙 PCM 同步时钟 (I2S0_LRCK)",
    "mux": [
      "I2S0-LRCK",
      "PWM1-2",
      "IR-TX",
      "UART8-RTS",
      "TWI0-SCK",
      "RGMII_02-TXCK",
      "RMII2-TXCK",
      "PB-EINT6"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 3,
    "edge": 1,
    "coreNet": "UART8_RX",
    "socPin": "PB5",
    "ball": "J1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "PCM_CLK",
    "baseUsage": "蓝牙 PCM 位时钟 (I2S0_BCLK)",
    "mux": [
      "TWI1-SDA",
      "I2S0-BCLK",
      "SPI3-CS2",
      "PWM1-1",
      "IR1-RX",
      "UART8-RX",
      "RGMII_02-TXD0",
      "RMII2-TXD0",
      "PB-EINT5"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "PWM",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 4,
    "edge": 1,
    "coreNet": "UART8_TX",
    "socPin": "PB4",
    "ball": "J2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "BT_WAKE_AP_SOC",
    "baseUsage": "蓝牙唤醒主控信号 (AIC8800D80)",
    "mux": [
      "TWI1-SCK",
      "I2S0-MCLK",
      "SPI3-CS1",
      "PWM1-0",
      "IR0-RX",
      "UART8-TX",
      "RGMII_02-TXD1",
      "RMII2-TXD1",
      "PB-EINT4"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "PWM",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 5,
    "edge": 1,
    "coreNet": "CAN1_TX0",
    "socPin": "PB7",
    "ball": "J3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "PCM_IN",
    "baseUsage": "蓝牙 PCM 数据输入 (I2S0)",
    "mux": [
      "OWA-IN",
      "I2S0-DOUT0",
      "I2S0-DIN1",
      "PWM1-3",
      "CAN1-TX0",
      "UART8-CTS",
      "TWI0-SDA",
      "RGMII_02-TXCTL",
      "RMII2-TXEN",
      "PB-EINT7"
    ],
    "tags": [
      "AUDIO/I2S",
      "CAN",
      "I2C",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 6,
    "edge": 1,
    "coreNet": "CAN1_RX0",
    "socPin": "PB8",
    "ball": "K2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "PCM_OUT",
    "baseUsage": "蓝牙 PCM 数据输出 (I2S0)",
    "mux": [
      "OWA-OUT",
      "I2S0-DIN0",
      "I2S0-DOUT1",
      "PWM0-0",
      "CAN1-RX0",
      "UART8-DCD",
      "PB-EINT8"
    ],
    "tags": [
      "AUDIO/I2S",
      "CAN",
      "PWM",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 7,
    "edge": 1,
    "coreNet": "UART0_TX",
    "socPin": "PB9",
    "ball": "K3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "UART0_TX",
    "baseUsage": "调试串口 UART0_TX（经 USB2 Type-C SBU 引出）",
    "mux": [
      "UART0-TX",
      "I2S0-DIN2",
      "I2S0-DOUT2",
      "TWI0-SCK",
      "UART8-DSR",
      "PB-EINT9"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 8,
    "edge": 1,
    "coreNet": "UART0_RX",
    "socPin": "PB10",
    "ball": "L1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "UART0_RX",
    "baseUsage": "调试串口 UART0_RX（经 USB2 Type-C SBU 引出）",
    "mux": [
      "UART0-RX",
      "I2S0-DIN3",
      "I2S0-DOUT3",
      "PWM0-1",
      "TWI0-SDA",
      "UART8-DTR",
      "PB-EINT10"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "PWM",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 9,
    "edge": 1,
    "coreNet": "RGMII_1_RXCTL",
    "socPin": "PG8",
    "ball": "L3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_RXCTL",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART1-RTS",
      "TWI5-SCK",
      "UART9-TX",
      "RGMII_01-RXCTL",
      "RMII1-CRS-DV",
      "I2S2-LRCK",
      "PG-EINT8"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 10,
    "edge": 1,
    "coreNet": "RGMII_1_RXD0",
    "socPin": "PG7",
    "ball": "M2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_RXD0",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART1-RX",
      "TWI4-SDA",
      "UART9-RTS",
      "RGMII_01-RXD0",
      "RMII1-RXD0",
      "I2S2-BCLK",
      "PG-EINT7"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 11,
    "edge": 1,
    "coreNet": "RGMII_1_RXD1",
    "socPin": "PG6",
    "ball": "M3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_RXD1",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART1-TX",
      "TWI4-SCK",
      "UART9-CTS",
      "RGMII_01-RXD1",
      "RMII1-RXD1",
      "I2S2-MCLK",
      "PG-EINT6"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 12,
    "edge": 1,
    "coreNet": "RGMII_1_TXD3",
    "socPin": "PG3",
    "ball": "N1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_TXD3",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "SDC1-D1",
      "UART8-CTS",
      "RGMII_01-TXD3",
      "RMII1-NULL",
      "PG-EINT3"
    ],
    "tags": [
      "RGMII",
      "SDIO",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 13,
    "edge": 1,
    "coreNet": "RGMII_1_RXCK",
    "socPin": "PG2",
    "ball": "N2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_RXCK",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "SDC1-D0",
      "UART8-RTS",
      "RGMII_01-RXCK",
      "RMII1-NULL",
      "PG-EINT2"
    ],
    "tags": [
      "RGMII",
      "SDIO",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 14,
    "edge": 1,
    "coreNet": "RGMII_1_RXD3",
    "socPin": "PG0",
    "ball": "N3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_RXD3",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "SDC1-CLK",
      "UART8-TX",
      "RGMII_01-RXD3",
      "RMII1-NULL",
      "PG-EINT0"
    ],
    "tags": [
      "RGMII",
      "SDIO",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 15,
    "edge": 1,
    "coreNet": "RGMII_1_RXD2",
    "socPin": "PG1",
    "ball": "P2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_RXD2",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "SDC1-CMD",
      "UART8-RX",
      "RGMII_01-RXD2",
      "RMII1-NULL",
      "PG-EINT1"
    ],
    "tags": [
      "RGMII",
      "SDIO",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 16,
    "edge": 1,
    "coreNet": "RGMII_1_EPHY_CK25M",
    "socPin": "PG5",
    "ball": "P3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_EPHY_CK25M",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "SDC1-D3",
      "CAN0-RX0",
      "RGMII_01-EPHY-25",
      "50M",
      "PG-EINT5"
    ],
    "tags": [
      "CAN",
      "RGMII",
      "SDIO"
    ],
    "note": ""
  },
  {
    "pin": 17,
    "edge": 1,
    "coreNet": "RGMII_1_TXD2",
    "socPin": "PG4",
    "ball": "R1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_TXD2",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "SDC1-D2",
      "CAN0-TX0",
      "RGMII_01-TXD2",
      "RMII1-NULL",
      "PG-EINT4"
    ],
    "tags": [
      "CAN",
      "RGMII",
      "SDIO"
    ],
    "note": ""
  },
  {
    "pin": 18,
    "edge": 1,
    "coreNet": "RGMII_1_MDIO",
    "socPin": "PG15",
    "ball": "1G1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_MDIO",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "CAN1-RX0",
      "RGMII_01-MDIO",
      "DMIC-DATA3",
      "LBUS-DRQ1",
      "PG-EINT15"
    ],
    "tags": [
      "AUDIO/I2S",
      "CAN",
      "LBUS",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 19,
    "edge": 1,
    "coreNet": "RGMII_1_MDC",
    "socPin": "PG14",
    "ball": "1G2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_MDC",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "CAN1-TX0",
      "I2S1-DIN0",
      "I2S1-DOUT1",
      "RGMII_01-MDC",
      "DMIC-DATA2",
      "LBUS-DRQ0",
      "PG-EINT14"
    ],
    "tags": [
      "AUDIO/I2S",
      "CAN",
      "LBUS",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 20,
    "edge": 1,
    "coreNet": "RGMII_1_TXCK",
    "socPin": "PG12",
    "ball": "1G3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_TXCK",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART4-RTS",
      "I2S1-LRCK",
      "RGMII_01-TXCK",
      "RMII1-TXCK",
      "DMIC-DATA0",
      "PG-EINT12"
    ],
    "tags": [
      "AUDIO/I2S",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 21,
    "edge": 1,
    "coreNet": "RGMII_1_TXD1",
    "socPin": "PG10",
    "ball": "1H2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_TXD1",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART4-TX",
      "I2S1-MCLK",
      "TWI2-SCK",
      "RGMII_01-TXD1",
      "RMII1-TXD1",
      "I2S2-DIN0",
      "I2S2-DOUT1",
      "PG-EINT10"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 22,
    "edge": 1,
    "coreNet": "RGMII_1_TXCTL",
    "socPin": "PG13",
    "ball": "1H3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_TXCTL",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART4-CTS",
      "I2S1-DOUT0",
      "I2S1-DIN1",
      "RGMII_01-TXCTL",
      "RMII1-TXEN",
      "DMIC-DATA1",
      "PG-EINT13"
    ],
    "tags": [
      "AUDIO/I2S",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 23,
    "edge": 1,
    "coreNet": "RGMII_1_CLKIN",
    "socPin": "PG9",
    "ball": "1J2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_CLKIN",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART1-CTS",
      "TWI5-SDA",
      "UART9-RX",
      "RGMII_01-CLKIN",
      "RMII1-RXER",
      "I2S2-DOUT0",
      "I2S2-DIN1",
      "PG-EINT9"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 24,
    "edge": 1,
    "coreNet": "RGMII_1_TXD0",
    "socPin": "PG11",
    "ball": "1J3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PG, 可选 1.8V)",
    "baseNet": "RGMII_1_TXD0",
    "baseUsage": "千兆网口 1 (GMAC1 / J12 · RTL8211F 3.3V/RGMII)",
    "mux": [
      "UART4-RX",
      "I2S1-BCLK",
      "TWI2-SDA",
      "RGMII_01-TXD0",
      "RMII1-TXD0",
      "DMIC-CLK",
      "PG-EINT11"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 25,
    "edge": 1,
    "coreNet": "LCD_D15",
    "socPin": "PD11",
    "ball": "Y20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D15",
    "baseUsage": "RGB LCD (J8) / 复用 SPI1 LCD (J7 经 TXB0108 转 3.3V)",
    "mux": [
      "LCD-D15",
      "LVDS1-D0N",
      "SPI1-CLK",
      "DBI-SCLK",
      "PWM1-3",
      "DMIC-DATA1",
      "UART8-RX",
      "LBUS-LD31",
      "PWMCS-OB",
      "LBUS-READY0",
      "PD-EINT11"
    ],
    "tags": [
      "AUDIO/I2S",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 26,
    "edge": 1,
    "coreNet": "LCD_D14",
    "socPin": "PD10",
    "ball": "Y21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D14",
    "baseUsage": "RGB LCD (J8) / 复用 SPI1 LCD (J7 经 TXB0108 转 3.3V)",
    "mux": [
      "LCD-D14",
      "LVDS1-D0P",
      "SPI1-CS0",
      "DBI-CSX",
      "PWM1-2",
      "DMIC-DATA0",
      "UART8-TX",
      "LBUS-LD30",
      "PWMCS-OA",
      "LBUS-READY1",
      "PD-EINT10"
    ],
    "tags": [
      "AUDIO/I2S",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 27,
    "edge": 1,
    "coreNet": "LCD_D19",
    "socPin": "PD13",
    "ball": "W20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D19",
    "baseUsage": "RGB LCD (J8) / 复用 SPI1 LCD (J7 经 TXB0108 转 3.3V)",
    "mux": [
      "LCD-D19",
      "LVDS1-D1N",
      "SPI1-MISO",
      "DBI-SDI",
      "DBI-TE",
      "DBI-DCX",
      "PWM1-5",
      "DMIC-DATA3",
      "UART8-CTS",
      "LBUS-LD1",
      "PWMCS-OD",
      "PD-EINT13"
    ],
    "tags": [
      "AUDIO/I2S",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 28,
    "edge": 1,
    "coreNet": "LCD_D18",
    "socPin": "PD12",
    "ball": "W21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D18",
    "baseUsage": "RGB LCD (J8) / 复用 SPI1 LCD (J7 经 TXB0108 转 3.3V)",
    "mux": [
      "LCD-D18",
      "LVDS1-D1P",
      "SPI1-MOSI",
      "DBI-SDO",
      "PWM1-4",
      "DMIC-DATA2",
      "UART8-RTS",
      "LBUS-LD0",
      "PWMCS-OC",
      "PD-EINT12"
    ],
    "tags": [
      "AUDIO/I2S",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 29,
    "edge": 1,
    "coreNet": "LCD_D21",
    "socPin": "PD15",
    "ball": "V19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D21",
    "baseUsage": "RGB LCD (J8) / 复用 SPI1 LCD (J7 经 TXB0108 转 3.3V)",
    "mux": [
      "LCD-D21",
      "LVDS1-D2N",
      "SPI1-WP",
      "DBI-TE",
      "PWM1-7",
      "UART3-RX",
      "UART8-DSR",
      "LBUS-LD3",
      "PWMCS-OF",
      "PD-EINT15"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 30,
    "edge": 1,
    "coreNet": "LCD_D20",
    "socPin": "PD14",
    "ball": "V20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D20",
    "baseUsage": "RGB LCD (J8 红色数据 R4)",
    "mux": [
      "LCD-D20",
      "LVDS1-D2P",
      "SPI1-HOLD",
      "DBI-DCX",
      "DBI-WRX",
      "PWM1-6",
      "UART3-TX",
      "UART8-DCD",
      "LBUS-LD2",
      "PWMCS-OE",
      "PD-EINT14"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 31,
    "edge": 1,
    "coreNet": "LCD_D23",
    "socPin": "PD17",
    "ball": "U19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D23",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "LCD-D23",
      "LVDS1-CKN",
      "PWM2-1",
      "UART3-CTS",
      "UART8-RI",
      "LBUS-LD5",
      "PWMCS-I1",
      "RGMII_02-RXD3",
      "RMII2-NULL",
      "PD-EINT17"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 32,
    "edge": 1,
    "coreNet": "LCD_D22",
    "socPin": "PD16",
    "ball": "U20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_D22",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "LCD-D22",
      "LVDS1-CKP",
      "PWM2-0",
      "UART3-RTS",
      "UART8-DTR",
      "LBUS-LD4",
      "PWMCS-I0",
      "RGMII_02-EPHY-25",
      "50M",
      "PD-EINT16"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 33,
    "edge": 1,
    "coreNet": "LCD_DE",
    "socPin": "PD19",
    "ball": "U21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_DE",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "LCD-DE",
      "LVDS1-D3N",
      "TWI5-SDA",
      "PWM2-3",
      "CAN0-RX0",
      "LBUS-LD7",
      "PWMCS-I3",
      "RGMII_02-RXCK",
      "RMII2-NULL",
      "PD-EINT19"
    ],
    "tags": [
      "CAN",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 34,
    "edge": 1,
    "coreNet": "LCD_CLK",
    "socPin": "PD18",
    "ball": "T19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_PCLK",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "LCD-CLK",
      "LVDS1-D3P",
      "TWI5-SCK",
      "PWM2-2",
      "CAN0-TX0",
      "LBUS-LD6",
      "PWMCS-I2",
      "RGMII_02-RXD2",
      "RMII2-NULL",
      "PD-EINT18"
    ],
    "tags": [
      "CAN",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 35,
    "edge": 1,
    "coreNet": "LCD_RST",
    "socPin": "PD23",
    "ball": "1J13",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_RESET",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "PWM2-7",
      "UART3-CTS",
      "TWI4-SDA",
      "TWI0-SDA",
      "CSI1-XHS",
      "LBUS-DRQ1",
      "PWMCS-I7",
      "PD-EINT23"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 36,
    "edge": 2,
    "coreNet": "LCD_PWM",
    "socPin": "PD22",
    "ball": "1J14",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_PWM",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "PWM2-6",
      "UART3-RTS",
      "TWI4-SCK",
      "TWI0-SCK",
      "CSI0-XHS",
      "LBUS-DRQ0",
      "PWMCS-I6",
      "PD-EINT22"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 37,
    "edge": 2,
    "coreNet": "DSI_D0N",
    "socPin": "PD1",
    "ball": "R19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DN0",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D3",
      "LVDS0-D0N",
      "DSI-D0N",
      "PWM0-1",
      "UART2-RTS",
      "UART9-RX",
      "LBUS-LD21",
      "PWMCS-O1",
      "RGMII_02-RXD0",
      "RMII2-RXD0",
      "PD-EINT1"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 38,
    "edge": 2,
    "coreNet": "DSI_D0P",
    "socPin": "PD0",
    "ball": "R20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DP0",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D2",
      "LVDS0-D0P",
      "DSI-D0P",
      "PWM0-0",
      "UART2-CTS",
      "UART9-TX",
      "LBUS-LD20",
      "PWMCS-O0",
      "RGMII_02-RXD1",
      "RMII2-RXD1",
      "PD-EINT0"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 39,
    "edge": 2,
    "coreNet": "DSI_D1N",
    "socPin": "PD3",
    "ball": "R21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DN1",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D5",
      "LVDS0-D1N",
      "DSI-D1N",
      "PWM0-3",
      "UART2-RX",
      "UART9-CTS",
      "LBUS-LD23",
      "PWMCS-O3",
      "RGMII_02-CLKIN",
      "RMII2-RXER",
      "PD-EINT3"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 40,
    "edge": 2,
    "coreNet": "DSI_D1P",
    "socPin": "PD2",
    "ball": "P19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DP1",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D4",
      "LVDS0-D1P",
      "DSI-D1P",
      "PWM0-2",
      "UART2-TX",
      "UART9-RTS",
      "LBUS-LD22",
      "PWMCS-O2",
      "RGMII_02-RXCTL",
      "RMII2-CRS-DV",
      "PD-EINT2"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 41,
    "edge": 2,
    "coreNet": "DSI_CKN",
    "socPin": "PD5",
    "ball": "P20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_CKN",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D7",
      "LVDS0-D2N",
      "DSI-CKN",
      "PWM0-5",
      "UART4-RTS",
      "UART6-RX",
      "LBUS-LD25",
      "PWMCS-O5",
      "LBUS-CS3",
      "RGMII_02-TXD0",
      "RMII2-TXD0",
      "PD-EINT5"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 42,
    "edge": 2,
    "coreNet": "DSI_CKP",
    "socPin": "PD4",
    "ball": "N19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_CKP",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D6",
      "LVDS0-D2P",
      "DSI-CKP",
      "PWM0-4",
      "UART4-CTS",
      "UART6-TX",
      "LBUS-LD24",
      "PWMCS-O4",
      "RGMII_02-TXD1",
      "RMII2-TXD1",
      "PD-EINT4"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 43,
    "edge": 2,
    "coreNet": "DSI_D2N",
    "socPin": "PD7",
    "ball": "N20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DN2",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D11",
      "LVDS0-CKN",
      "DSI-D2N",
      "PWM0-7",
      "UART4-RX",
      "UART6-CTS",
      "LBUS-LD27",
      "PWMCS-O7",
      "LBUS-READY3",
      "RGMII_02-TXCTL",
      "RMII2-TXEN",
      "PD-EINT7"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 44,
    "edge": 2,
    "coreNet": "DSI_D2P",
    "socPin": "PD6",
    "ball": "N21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DP2",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D10",
      "LVDS0-CKP",
      "DSI-D2P",
      "PWM0-6",
      "UART4-TX",
      "UART6-RTS",
      "LBUS-LD26",
      "PWMCS-O6",
      "LBUS-CS2",
      "RGMII_02-TXCK",
      "RMII2-TXCK",
      "PD-EINT6"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 45,
    "edge": 2,
    "coreNet": "DSI_D3N",
    "socPin": "PD9",
    "ball": "M19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DN3",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D13",
      "LVDS0-D3N",
      "DSI-D3N",
      "PWM1-1",
      "DMIC-CLK",
      "CAN1-RX0",
      "LBUS-LD29",
      "PWMCS-O9",
      "LBUS-READY2",
      "RGMII_02-MDIO",
      "PD-EINT9"
    ],
    "tags": [
      "AUDIO/I2S",
      "CAN",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 46,
    "edge": 2,
    "coreNet": "DSI_D3P",
    "socPin": "PD8",
    "ball": "M20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "DSI_DP3",
    "baseUsage": "MIPI DSI 4-Lane 显示接口 (J9 30P FPC)",
    "mux": [
      "LCD-D12",
      "LVDS0-D3P",
      "DSI-D3P",
      "PWM1-0",
      "CAN1-TX0",
      "LBUS-LD28",
      "PWMCS-O8",
      "LBUS-DE",
      "RGMII_02-MDC",
      "PD-EINT8"
    ],
    "tags": [
      "CAN",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": "使用 MIPI DSI / LVDS 时 VCC_PD 必须保持 1.8V"
  },
  {
    "pin": 47,
    "edge": 2,
    "coreNet": "LCD_VSYNC",
    "socPin": "PD21",
    "ball": "L20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_VSYNC",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "LCD-VSYNC",
      "PWM2-5",
      "UART3-RX",
      "TWI5-SDA",
      "LBUS-OE",
      "PWMCS-I5",
      "RGMII_02-TXD2",
      "RMII2-NULL",
      "PD-EINT21"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 48,
    "edge": 2,
    "coreNet": "LCD_HSYNC",
    "socPin": "PD20",
    "ball": "L21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PD, 可选 3.3V)",
    "baseNet": "LCD_HSYNC",
    "baseUsage": "RGB / MIPI / SPI LCD 显示接口 (J8/J9/J7)",
    "mux": [
      "LCD-HSYNC",
      "PWM2-4",
      "UART3-TX",
      "TWI5-SCK",
      "LBUS-WR",
      "PWMCS-I4",
      "RGMII_02-TXD3",
      "RMII2-NULL",
      "PD-EINT20"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 49,
    "edge": 2,
    "coreNet": "PA6",
    "socPin": "PA6",
    "ball": "K19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_RXCTL",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-2",
      "RGMII_00-RXCTL",
      "RMII0-CRS-DV",
      "NCSI-MCLK",
      "LBUS-CS1",
      "PWMCS-I8",
      "LCD-D0",
      "PA-EINT6"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 50,
    "edge": 2,
    "coreNet": "PA17",
    "socPin": "PA17",
    "ball": "K20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_RXCK",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC1-3",
      "RGMII_00-RXCK",
      "RMII0-NULL",
      "NCSI-D9",
      "LBUS-LD13",
      "TWI3-SDA",
      "PA-EINT17"
    ],
    "tags": [
      "GPADC",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 51,
    "edge": 2,
    "coreNet": "PA16",
    "socPin": "PA16",
    "ball": "J19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_RXD2",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC1-2",
      "RGMII_00-RXD2",
      "RMII0-NULL",
      "NCSI-D8",
      "LBUS-LD12",
      "TWI3-SCK",
      "PA-EINT16"
    ],
    "tags": [
      "GPADC",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 52,
    "edge": 2,
    "coreNet": "PA5",
    "socPin": "PA5",
    "ball": "J20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_RXD0",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-1",
      "RGMII_00-RXD0",
      "RMII0-RXD0",
      "NCSI-VSYNC",
      "LBUS-ALE",
      "PA-EINT5"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 53,
    "edge": 2,
    "coreNet": "PA4",
    "socPin": "PA4",
    "ball": "J21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_RXD1",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-0",
      "RGMII_00-RXD1",
      "RMII0-RXD1",
      "NCSI-HSYNC",
      "LBUS-CLK",
      "PA-EINT4"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 54,
    "edge": 2,
    "coreNet": "PA21",
    "socPin": "PA21",
    "ball": "1F14",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "CSI_GPIO1",
    "baseUsage": "MIPI CSI 辅助控制脚 1 (J13 · 1.8V 域)",
    "mux": [
      "GPADC1-7",
      "NCSI-D13",
      "LBUS-CS3",
      "SPI2-CS1",
      "PA-EINT21"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "SPI"
    ],
    "note": ""
  },
  {
    "pin": 55,
    "edge": 2,
    "coreNet": "PA15",
    "socPin": "PA15",
    "ball": "H20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_RXD3",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC1-1",
      "RGMII_00-RXD3",
      "RMII0-NULL",
      "NCSI-D7",
      "LBUS-LD11",
      "UART6-RX",
      "PA-EINT15"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 56,
    "edge": 2,
    "coreNet": "PA10",
    "socPin": "PA10",
    "ball": "H19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_TXCK",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-6",
      "RGMII_00-TXCK",
      "RMII0-TXCK",
      "NCSI-D2",
      "LBUS-LBE0",
      "PWMCS-IC",
      "LCD-D16",
      "PA-EINT10"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 57,
    "edge": 2,
    "coreNet": "PA11",
    "socPin": "PA11",
    "ball": "G20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_TXCTL",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-7",
      "RGMII_00-TXCTL",
      "RMII0-TXEN",
      "NCSI-D3",
      "LBUS-LBE1",
      "PWMCS-ID",
      "LCD-D17",
      "PA-EINT11"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 58,
    "edge": 2,
    "coreNet": "PA9",
    "socPin": "PA9",
    "ball": "G21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_TXD0",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-5",
      "RGMII_00-TXD0",
      "RMII0-TXD0",
      "NCSI-D1",
      "LBUS-DP1",
      "PWMCS-IB",
      "LBUS-LBE3",
      "LCD-D9",
      "PA-EINT9"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 59,
    "edge": 2,
    "coreNet": "PA8",
    "socPin": "PA8",
    "ball": "G19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_TXD1",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-4",
      "RGMII_00-TXD1",
      "RMII0-TXD1",
      "NCSI-D0",
      "LBUS-DP0",
      "PWMCS-IA",
      "LCD-D8",
      "PA-EINT8"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 60,
    "edge": 2,
    "coreNet": "PA19",
    "socPin": "PA19",
    "ball": "F20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_TXD2",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC1-5",
      "RGMII_00-TXD2",
      "RMII0-NULL",
      "NCSI-D11",
      "LBUS-LD15",
      "PA-EINT19"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 61,
    "edge": 2,
    "coreNet": "PA18",
    "socPin": "PA18",
    "ball": "F19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_TXD3",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC1-4",
      "RGMII_00-TXD3",
      "RMII0-NULL",
      "NCSI-D10",
      "LBUS-LD14",
      "PA-EINT18"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 62,
    "edge": 2,
    "coreNet": "TP_Y2",
    "socPin": "PA3",
    "ball": "E20",
    "domainType": "1v8",
    "domain": "1.8V (AVCC)",
    "baseNet": "TP_Y2",
    "baseUsage": "四线电阻触摸屏接口 (J8 RGB 50P · 1.8V AVCC 域)",
    "mux": [
      "GPADC2-3",
      "TP-Y2",
      "LBUS-DP3",
      "PA-EINT3"
    ],
    "tags": [
      "GPADC",
      "LBUS"
    ],
    "note": "模拟/电阻触摸复用脚，隶属 AVCC 1.8V 电源域，切勿接 3.3V"
  },
  {
    "pin": 63,
    "edge": 2,
    "coreNet": "SPI2_CLK",
    "socPin": "PE2",
    "ball": "E21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "LED1",
    "baseUsage": "用户可编程状态灯 LED1 (ledctl)",
    "mux": [
      "TWI1-SDA",
      "PWM0-3",
      "NCSI-D10",
      "SPI2-CLK",
      "DMIC-DATA1",
      "PE-EINT2"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "MIPI/LCD",
      "PWM",
      "SPI"
    ],
    "note": ""
  },
  {
    "pin": 64,
    "edge": 2,
    "coreNet": "SPI2_MOSI",
    "socPin": "PE3",
    "ball": "E19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "CSI_SCL",
    "baseUsage": "MIPI CSI 摄像头 I2C_SCL (J13 · 1.8V 域)",
    "mux": [
      "TWI2-SCK",
      "UART5-RTS",
      "NCSI-D11",
      "UART6-TX",
      "SPI2-MOSI",
      "DMIC-DATA2",
      "PE-EINT3"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "MIPI/LCD",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 65,
    "edge": 2,
    "coreNet": "SPI2_CS1",
    "socPin": "PE7",
    "ball": "D20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "WL_SDIO_D1",
    "baseUsage": "Wi-Fi 6 SDIO 总线 (经 TXB0108 1.8V↔3.3V 接 AIC8800D80)",
    "mux": [
      "TWI3-SDA",
      "PWM0-2",
      "NCSI-D15",
      "SPI2-CS1",
      "SDC3-D1",
      "PE-EINT7"
    ],
    "tags": [
      "I2C",
      "MIPI/LCD",
      "PWM",
      "SDIO",
      "SPI"
    ],
    "note": "默认 1.8V 域；接 3.3V SDIO 模组需加电平转换芯片（如 TXB0108）"
  },
  {
    "pin": 66,
    "edge": 2,
    "coreNet": "SPI2_CS0",
    "socPin": "PE1",
    "ball": "D19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "LED2",
    "baseUsage": "用户可编程状态灯 LED2 (ledctl)",
    "mux": [
      "TWI1-SCK",
      "NCSI-D9",
      "SPI2-CS0",
      "DMIC-DATA0",
      "PE-EINT1"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "MIPI/LCD",
      "SPI"
    ],
    "note": ""
  },
  {
    "pin": 67,
    "edge": 2,
    "coreNet": "RGMII_0_PHYRST",
    "socPin": "PE0",
    "ball": "C20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "WL_SDIO_CLK",
    "baseUsage": "Wi-Fi 6 SDIO 总线 (经 TXB0108 1.8V↔3.3V 接 AIC8800D80)",
    "mux": [
      "MCSI0-MCLK",
      "NCSI-D8",
      "CLK-FANOUT1",
      "DMIC-CLK",
      "SDC3-CLK",
      "PE-EINT0"
    ],
    "tags": [
      "AUDIO/I2S",
      "MIPI/LCD",
      "RGMII",
      "SDIO"
    ],
    "note": "默认 1.8V 域；接 3.3V SDIO 模组需加电平转换芯片（如 TXB0108）"
  },
  {
    "pin": 68,
    "edge": 2,
    "coreNet": "SPI2_WP",
    "socPin": "PE5",
    "ball": "C21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "WL_SDIO_CMD",
    "baseUsage": "Wi-Fi 6 SDIO 总线 (经 TXB0108 1.8V↔3.3V 接 AIC8800D80)",
    "mux": [
      "MCSI1-MCLK",
      "UART5-TX",
      "NCSI-D13",
      "UART6-RTS",
      "SPI2-WP",
      "SDC3-CMD",
      "PE-EINT5"
    ],
    "tags": [
      "MIPI/LCD",
      "SDIO",
      "SPI",
      "UART"
    ],
    "note": "默认 1.8V 域；接 3.3V SDIO 模组需加电平转换芯片（如 TXB0108）"
  },
  {
    "pin": 69,
    "edge": 2,
    "coreNet": "RGMII_1_PHYRST",
    "socPin": "PE9",
    "ball": "C19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "WL_SDIO_D3",
    "baseUsage": "Wi-Fi 6 SDIO 总线 (经 TXB0108 1.8V↔3.3V 接 AIC8800D80)",
    "mux": [
      "TCON-FSYNC0",
      "PWM0-5",
      "CSI1-XVS-FSYNC",
      "TCON-LCD0",
      "SDC3-D3",
      "PE-EINT9"
    ],
    "tags": [
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "SDIO"
    ],
    "note": "默认 1.8V 域；接 3.3V SDIO 模组需加电平转换芯片（如 TXB0108）"
  },
  {
    "pin": 70,
    "edge": 2,
    "coreNet": "SPI2_CS2",
    "socPin": "PE8",
    "ball": "B21",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "WL_SDIO_D2",
    "baseUsage": "Wi-Fi 6 SDIO 总线 (经 TXB0108 1.8V↔3.3V 接 AIC8800D80)",
    "mux": [
      "MCSI2-MCLK",
      "PWM0-4",
      "CSI0-XVS-FSYNC",
      "CLK-FANOUT0",
      "SPI2-CS2",
      "SDC3-D2",
      "PE-EINT8"
    ],
    "tags": [
      "MIPI/LCD",
      "PWM",
      "SDIO",
      "SPI"
    ],
    "note": "默认 1.8V 域；接 3.3V SDIO 模组需加电平转换芯片（如 TXB0108）"
  },
  {
    "pin": 71,
    "edge": 3,
    "coreNet": "MCSIA_D1P",
    "socPin": "PK4",
    "ball": "B20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIA_D1P",
    "baseUsage": "MIPI CSI 通道 A 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIA-D1P",
      "TWI1-SCK",
      "SPI1-MOSI",
      "NCSI-D4",
      "LBUS-LD17",
      "I2S1-DIN0",
      "LBUS-CS3",
      "LCD-D16",
      "PK-EINT4"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "SPI"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 72,
    "edge": 3,
    "coreNet": "MCSIA_D1N",
    "socPin": "PK5",
    "ball": "A20",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIA_D1N",
    "baseUsage": "MIPI CSI 通道 A 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIA-D1N",
      "TWI1-SDA",
      "SPI1-MISO",
      "NCSI-D5",
      "LBUS-LD16",
      "LBUS-CS2",
      "LCD-D17",
      "PK-EINT5"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "SPI"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 73,
    "edge": 3,
    "coreNet": "MCSIA_CKP",
    "socPin": "PK0",
    "ball": "B19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIA_CKP",
    "baseUsage": "MIPI CSI 通道 A 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIA-CKP",
      "UART7-TX",
      "TWI1-SCK",
      "NCSI-D0",
      "LBUS-READY1",
      "I2S1-MCLK",
      "LBUS-DRQ0",
      "LCD-D0",
      "PK-EINT0"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 74,
    "edge": 3,
    "coreNet": "MCSIA_CKN",
    "socPin": "PK1",
    "ball": "A19",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIA_CKN",
    "baseUsage": "MIPI CSI 通道 A 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIA-CKN",
      "UART7-RX",
      "TWI1-SDA",
      "NCSI-D1",
      "LBUS-READY0",
      "I2S1-BCLK",
      "LBUS-DRQ1",
      "LCD-D1",
      "PK-EINT1"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 75,
    "edge": 3,
    "coreNet": "MCSIA_D0P",
    "socPin": "PK2",
    "ball": "C18",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIA_D0P",
    "baseUsage": "MIPI CSI 通道 A 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIA-D0P",
      "UART7-RTS",
      "SPI1-CS0",
      "NCSI-D2",
      "LBUS-LD19",
      "I2S1-LRCK",
      "LBUS-LBE3",
      "LCD-D8",
      "PK-EINT2"
    ],
    "tags": [
      "AUDIO/I2S",
      "LBUS",
      "MIPI/LCD",
      "SPI",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 76,
    "edge": 3,
    "coreNet": "MCSIA_D0N",
    "socPin": "PK3",
    "ball": "B18",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIA_D0N",
    "baseUsage": "MIPI CSI 通道 A 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIA-D0N",
      "UART7-CTS",
      "SPI1-CLK",
      "NCSI-D3",
      "LBUS-LD18",
      "I2S1-DOUT0",
      "LBUS-DE",
      "LCD-D9",
      "PK-EINT3"
    ],
    "tags": [
      "AUDIO/I2S",
      "LBUS",
      "MIPI/LCD",
      "SPI",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 77,
    "edge": 3,
    "coreNet": "MCSIB_D1P",
    "socPin": "PK6",
    "ball": "B17",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIB_D1P",
    "baseUsage": "MIPI CSI 通道 B 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIB-D1P",
      "MCSIA-D2P",
      "MCSI0-MCLK",
      "SPI1-WP",
      "NCSI-D6",
      "LBUS-LD15",
      "UART3-RTS",
      "RGMII_00-RXD3",
      "RMII0-NULL",
      "PK-EINT6"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 78,
    "edge": 3,
    "coreNet": "MCSIB_D1N",
    "socPin": "PK7",
    "ball": "A17",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIB_D1N",
    "baseUsage": "MIPI CSI 通道 B 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIB-D1N",
      "MCSIA-D2N",
      "TWI2-SCK",
      "SPI1-HOLD",
      "NCSI-D7",
      "LBUS-LD14",
      "RGMII_00-RXD2",
      "RMII0-NULL",
      "PK-EINT7"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "RGMII",
      "SPI"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 79,
    "edge": 3,
    "coreNet": "MCSIB_CKP",
    "socPin": "PK10",
    "ball": "C16",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIB_CKP",
    "baseUsage": "MIPI CSI 通道 B 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIB-CKP",
      "TWI3-SCK",
      "PWM0-6",
      "NCSI-HSYNC",
      "LBUS-WAIT",
      "UART3-RX",
      "LBUS-LBE2",
      "RGMII_00-TXD2",
      "RMII0-NULL",
      "PK-EINT10"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 80,
    "edge": 3,
    "coreNet": "MCSIB_CKN",
    "socPin": "PK11",
    "ball": "B16",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIB_CKN",
    "baseUsage": "MIPI CSI 通道 B 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIB-CKN",
      "TWI3-SDA",
      "PWM0-7",
      "NCSI-VSYNC",
      "LBUS-CS2",
      "UART3-CTS",
      "PK-EINT11"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 81,
    "edge": 3,
    "coreNet": "MCSIB_D0P",
    "socPin": "PK8",
    "ball": "B15",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIB_D0P",
    "baseUsage": "MIPI CSI 通道 B 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIB-D0P",
      "MCSIA-D3P",
      "TWI2-SDA",
      "SPI1-CS1",
      "NCSI-PCLK",
      "LBUS-LD13",
      "CLK-FANOUT0",
      "RGMII_00-RXCK",
      "RMII0-NULL",
      "PK-EINT8"
    ],
    "tags": [
      "I2C",
      "LBUS",
      "MIPI/LCD",
      "RGMII",
      "SPI"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 82,
    "edge": 3,
    "coreNet": "MCSIB_D0N",
    "socPin": "PK9",
    "ball": "A15",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PK, 可选 3.3V)",
    "baseNet": "MCSIB_D0N",
    "baseUsage": "MIPI CSI 通道 B 2-Lane 差分线 (J13 30P FPC · 1.8V)",
    "mux": [
      "MCSIB-D0N",
      "MCSIA-D3N",
      "MCSI1-MCLK",
      "SPI1-CS2",
      "NCSI-MCLK",
      "LBUS-LD12",
      "UART3-TX",
      "CLK-FANOUT1",
      "RGMII_00-TXD3",
      "RMII0-NULL",
      "PK-EINT9"
    ],
    "tags": [
      "LBUS",
      "MIPI/LCD",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": "使用 MIPI CSI 时 VCC_PK 必须保持 1.8V"
  },
  {
    "pin": 83,
    "edge": 3,
    "coreNet": "USB1_DP",
    "socPin": "USB1-DP",
    "ball": "C14",
    "domainType": "3v3",
    "domain": "3.3V (VCC33_USB)",
    "baseNet": "USB1_DP",
    "baseUsage": "USB1 Host 上行 D+ (接 CH334F 4 口 Hub)",
    "mux": [],
    "tags": [
      "USB"
    ],
    "note": ""
  },
  {
    "pin": 84,
    "edge": 3,
    "coreNet": "USB1_DM",
    "socPin": "USB1-DM",
    "ball": "B14",
    "domainType": "3v3",
    "domain": "3.3V (VCC33_USB)",
    "baseNet": "USB1_DM",
    "baseUsage": "USB1 Host 上行 D- (接 CH334F 4 口 Hub)",
    "mux": [],
    "tags": [
      "USB"
    ],
    "note": ""
  },
  {
    "pin": 85,
    "edge": 3,
    "coreNet": "USB0_DP",
    "socPin": "USB0-DP",
    "ball": "C13",
    "domainType": "3v3",
    "domain": "3.3V (VCC33_USB)",
    "baseNet": "USB0_DP",
    "baseUsage": "USB0 OTG / ADB / FEL 烧录数据 D+ (USB2 Type-C)",
    "mux": [],
    "tags": [
      "USB"
    ],
    "note": ""
  },
  {
    "pin": 86,
    "edge": 3,
    "coreNet": "USB0_DM",
    "socPin": "USB0-DM",
    "ball": "B13",
    "domainType": "3v3",
    "domain": "3.3V (VCC33_USB)",
    "baseNet": "USB0_DM",
    "baseUsage": "USB0 OTG / ADB / FEL 烧录数据 D- (USB2 Type-C)",
    "mux": [],
    "tags": [
      "USB"
    ],
    "note": ""
  },
  {
    "pin": 87,
    "edge": 3,
    "coreNet": "LINEOUTP",
    "socPin": "LINEOUTP",
    "ball": "C12",
    "domainType": "1v8",
    "domain": "1.8V 模拟 (AVCC)",
    "baseNet": "LINEOUTP",
    "baseUsage": "差分音频输出正极 (经 AW8010 功放驱动 J5 喇叭)",
    "mux": [],
    "tags": [
      "AUDIO/I2S"
    ],
    "note": ""
  },
  {
    "pin": 88,
    "edge": 3,
    "coreNet": "LINEOUTN",
    "socPin": "LINEOUTN",
    "ball": "B12",
    "domainType": "1v8",
    "domain": "1.8V 模拟 (AVCC)",
    "baseNet": "LINEOUTN",
    "baseUsage": "差分音频输出负极 (经 AW8010 功放驱动 J5 喇叭)",
    "mux": [],
    "tags": [
      "AUDIO/I2S"
    ],
    "note": ""
  },
  {
    "pin": 89,
    "edge": 3,
    "coreNet": "PA20",
    "socPin": "PA20",
    "ball": "1G14",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "GPADC1_6",
    "baseUsage": "用户按键 KEY1–KEY3 电阻分压检测 (GPADC1_6)",
    "mux": [
      "GPADC1-6",
      "NCSI-D12",
      "LBUS-WAIT",
      "PA-EINT20"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD"
    ],
    "note": ""
  },
  {
    "pin": 90,
    "edge": 3,
    "coreNet": "PA22",
    "socPin": "PA22",
    "ball": "1G13",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "CSI_GPIO2",
    "baseUsage": "MIPI CSI 辅助控制脚 2 (J13 · 1.8V 域)",
    "mux": [
      "GPADC1-8",
      "NCSI-D14",
      "LBUS-CS2",
      "PA-EINT22"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD"
    ],
    "note": ""
  },
  {
    "pin": 91,
    "edge": 3,
    "coreNet": "PA12",
    "socPin": "PA12",
    "ball": "1F13",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_MDC",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-8",
      "RGMII_00-MDC",
      "NCSI-D4",
      "LBUS-LD8",
      "PWMCS-IE",
      "PA-EINT12"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 92,
    "edge": 3,
    "coreNet": "PA13",
    "socPin": "PA13",
    "ball": "1D13",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_MDIO",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-9",
      "RGMII_00-MDIO",
      "NCSI-D5",
      "LBUS-LD9",
      "PWMCS-IF",
      "PA-EINT13"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 93,
    "edge": 3,
    "coreNet": "PA14",
    "socPin": "PA14",
    "ball": "1D12",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_EPHY_CK25M",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC1-0",
      "RGMII_00-EPHY-25",
      "50M",
      "NCSI-D6",
      "LBUS-LD10",
      "UART6-TX",
      "PA-EINT14"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 94,
    "edge": 3,
    "coreNet": "PA7",
    "socPin": "PA7",
    "ball": "1D14",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PA, 可选 3.3V)",
    "baseNet": "RGMII_0_CLKIN",
    "baseUsage": "千兆网口 0 (GMAC0 / J11 · RTL8211F 1.8V/RGMII)",
    "mux": [
      "GPADC0-3",
      "RGMII_00-CLKIN",
      "RMII0-RXER",
      "NCSI-PCLK",
      "LBUS-CS0",
      "PWMCS-I9",
      "LCD-D1",
      "PA-EINT7"
    ],
    "tags": [
      "GPADC",
      "LBUS",
      "MIPI/LCD",
      "PWM",
      "RGMII"
    ],
    "note": ""
  },
  {
    "pin": 95,
    "edge": 3,
    "coreNet": "TP_X1",
    "socPin": "PA0",
    "ball": "1C13",
    "domainType": "1v8",
    "domain": "1.8V (AVCC)",
    "baseNet": "TP_X1",
    "baseUsage": "四线电阻触摸屏接口 (J8 RGB 50P · 1.8V AVCC 域)",
    "mux": [
      "GPADC2-0",
      "TP-X1",
      "LBUS-READY3",
      "LBUS-LBE2",
      "PA-EINT0"
    ],
    "tags": [
      "GPADC",
      "LBUS"
    ],
    "note": "模拟/电阻触摸复用脚，隶属 AVCC 1.8V 电源域，切勿接 3.3V"
  },
  {
    "pin": 96,
    "edge": 3,
    "coreNet": "TP_X2",
    "socPin": "PA1",
    "ball": "1C14",
    "domainType": "1v8",
    "domain": "1.8V (AVCC)",
    "baseNet": "TP_X2",
    "baseUsage": "四线电阻触摸屏接口 (J8 RGB 50P · 1.8V AVCC 域)",
    "mux": [
      "GPADC2-1",
      "TP-X2",
      "LBUS-READY2",
      "LBUS-DP1",
      "PA-EINT1"
    ],
    "tags": [
      "GPADC",
      "LBUS"
    ],
    "note": "模拟/电阻触摸复用脚，隶属 AVCC 1.8V 电源域，切勿接 3.3V"
  },
  {
    "pin": 97,
    "edge": 3,
    "coreNet": "SPI2_HOLD",
    "socPin": "PE6",
    "ball": "1A14",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "WL_SDIO_D0",
    "baseUsage": "Wi-Fi 6 SDIO 总线 (经 TXB0108 1.8V↔3.3V 接 AIC8800D80)",
    "mux": [
      "TWI3-SCK",
      "UART5-RX",
      "NCSI-D14",
      "UART6-CTS",
      "SPI2-HOLD",
      "SDC3-D0",
      "PE-EINT6"
    ],
    "tags": [
      "I2C",
      "MIPI/LCD",
      "SDIO",
      "SPI",
      "UART"
    ],
    "note": "默认 1.8V 域；接 3.3V SDIO 模组需加电平转换芯片（如 TXB0108）"
  },
  {
    "pin": 98,
    "edge": 3,
    "coreNet": "SPI2_MISO",
    "socPin": "PE4",
    "ball": "1A13",
    "domainType": "1v8",
    "domain": "1.8V (VCC_PE, 可选 3.3V)",
    "baseNet": "CSI_SDA",
    "baseUsage": "MIPI CSI 摄像头 I2C_SDA (J13 · 1.8V 域)",
    "mux": [
      "TWI2-SDA",
      "UART5-CTS",
      "NCSI-D12",
      "UART6-RX",
      "SPI2-MISO",
      "DMIC-DATA3",
      "PE-EINT4"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "MIPI/LCD",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 99,
    "edge": 3,
    "coreNet": "TP_Y1",
    "socPin": "PA2",
    "ball": "1C12",
    "domainType": "1v8",
    "domain": "1.8V (AVCC)",
    "baseNet": "TP_Y1",
    "baseUsage": "四线电阻触摸屏接口 (J8 RGB 50P · 1.8V AVCC 域)",
    "mux": [
      "GPADC2-2",
      "TP-Y1",
      "LBUS-DP2",
      "PA-EINT2"
    ],
    "tags": [
      "GPADC",
      "LBUS"
    ],
    "note": "模拟/电阻触摸复用脚，隶属 AVCC 1.8V 电源域，切勿接 3.3V"
  },
  {
    "pin": 100,
    "edge": 3,
    "coreNet": "AP_RESET",
    "socPin": "RESET",
    "ball": "C11",
    "domainType": "sys",
    "domain": "1.8V (VCC_RTC)",
    "baseNet": "AP_RESET",
    "baseUsage": "系统复位按键 (AP_RST1，低有效)",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "低电平复位，内部上拉至 1.8V VCC_RTC，切勿上拉至 3.3V"
  },
  {
    "pin": 101,
    "edge": 3,
    "coreNet": "AP_CK24M_OUT",
    "socPin": "REFCLK-OUT",
    "ball": "B8",
    "domainType": "sys",
    "domain": "1.8V (VCC_RTC)",
    "baseNet": "AP_CK24M_OUT",
    "baseUsage": "24 MHz 时钟输出（底板未连接）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": ""
  },
  {
    "pin": 102,
    "edge": 3,
    "coreNet": "SDC0_DET",
    "socPin": "PF6",
    "ball": "A7",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_DET",
    "baseUsage": "TF 卡插拔检测脚 (J15，当前软件采用 broken-cd 轮询)",
    "mux": [
      "DMIC-DATA3",
      "PF-EINT6"
    ],
    "tags": [
      "AUDIO/I2S",
      "SDIO"
    ],
    "note": "OmniGate 默认设备树采用 broken-cd 轮询模式"
  },
  {
    "pin": 103,
    "edge": 3,
    "coreNet": "SDC0_D1",
    "socPin": "PF0",
    "ball": "B7",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_D1",
    "baseUsage": "TF 存储卡槽 SDC0 4-bit 总线 (J15 · 1.8V 信号域)",
    "mux": [
      "SDC0-D1",
      "JTAG-MS",
      "UART1-TX",
      "RJTAG-MS",
      "IR0-RX",
      "LBUS-DRQ0",
      "PF-EINT0"
    ],
    "tags": [
      "LBUS",
      "SDIO",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 104,
    "edge": 3,
    "coreNet": "SDC0_D0",
    "socPin": "PF1",
    "ball": "C7",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_D0",
    "baseUsage": "TF 存储卡槽 SDC0 4-bit 总线 (J15 · 1.8V 信号域)",
    "mux": [
      "SDC0-D0",
      "JTAG-DI",
      "UART1-RX",
      "RJTAG-DI",
      "IR1-RX",
      "LBUS-DRQ1",
      "PF-EINT1"
    ],
    "tags": [
      "LBUS",
      "SDIO",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 105,
    "edge": 3,
    "coreNet": "SDC0_CLK",
    "socPin": "PF2",
    "ball": "B6",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_CLK",
    "baseUsage": "TF 存储卡槽 SDC0 4-bit 总线 (J15 · 1.8V 信号域)",
    "mux": [
      "SDC0-CLK",
      "UART0-TX",
      "DMIC-CLK",
      "SPI3-CLK",
      "IR2-RX",
      "PF-EINT2"
    ],
    "tags": [
      "AUDIO/I2S",
      "SDIO",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 106,
    "edge": 4,
    "coreNet": "SDC0_CMD",
    "socPin": "PF3",
    "ball": "C6",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_CMD",
    "baseUsage": "TF 存储卡槽 SDC0 4-bit 总线 (J15 · 1.8V 信号域)",
    "mux": [
      "SDC0-CMD",
      "JTAG-DO",
      "DMIC-DATA0",
      "SPI3-CS0",
      "RJTAG-DO",
      "IR3-RX",
      "PF-EINT3"
    ],
    "tags": [
      "AUDIO/I2S",
      "SDIO",
      "SPI"
    ],
    "note": ""
  },
  {
    "pin": 107,
    "edge": 4,
    "coreNet": "SDC0_D3",
    "socPin": "PF4",
    "ball": "A5",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_D3",
    "baseUsage": "TF 存储卡槽 SDC0 4-bit 总线 (J15 · 1.8V 信号域)",
    "mux": [
      "SDC0-D3",
      "UART0-RX",
      "DMIC-DATA1",
      "SPI3-MOSI",
      "IR-TX",
      "PF-EINT4"
    ],
    "tags": [
      "AUDIO/I2S",
      "SDIO",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 108,
    "edge": 4,
    "coreNet": "SDC0_D2",
    "socPin": "PF5",
    "ball": "B5",
    "domainType": "1v8",
    "domain": "1.8V (VCC18_PF)",
    "baseNet": "SDC0_D2",
    "baseUsage": "TF 存储卡槽 SDC0 4-bit 总线 (J15 · 1.8V 信号域)",
    "mux": [
      "SDC0-D2",
      "JTAG-CK",
      "DMIC-DATA2",
      "SPI3-MISO",
      "RJTAG-CK",
      "PF-EINT5"
    ],
    "tags": [
      "AUDIO/I2S",
      "SDIO",
      "SPI"
    ],
    "note": ""
  },
  {
    "pin": 109,
    "edge": 4,
    "coreNet": "GND",
    "socPin": "GND",
    "ball": "GND",
    "domainType": "gnd",
    "domain": "GND",
    "baseNet": "GND",
    "baseUsage": "参考地（核心板与底板共地）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": ""
  },
  {
    "pin": 110,
    "edge": 4,
    "coreNet": "GND",
    "socPin": "GND",
    "ball": "GND",
    "domainType": "gnd",
    "domain": "GND",
    "baseNet": "GND",
    "baseUsage": "参考地（核心板与底板共地）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": ""
  },
  {
    "pin": 111,
    "edge": 4,
    "coreNet": "VCC_5V",
    "socPin": "VCC_5V",
    "ball": "-",
    "domainType": "pwr",
    "domain": "5.0V 输入",
    "baseNet": "VCC_5V",
    "baseUsage": "核心板 5V 主电源输入（Pin 111/112 并联供电）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "Pin 111 与 Pin 112 须同时并联接入 5V 电源，并就近放置滤波电容"
  },
  {
    "pin": 112,
    "edge": 4,
    "coreNet": "VCC_5V",
    "socPin": "VCC_5V",
    "ball": "-",
    "domainType": "pwr",
    "domain": "5.0V 输入",
    "baseNet": "VCC_5V",
    "baseUsage": "核心板 5V 主电源输入（Pin 111/112 并联供电）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "Pin 111 与 Pin 112 须同时并联接入 5V 电源，并就近放置滤波电容"
  },
  {
    "pin": 113,
    "edge": 4,
    "coreNet": "RGMII_0_TXD2",
    "socPin": "PJ15",
    "ball": "1A1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "CAN1_RX",
    "baseUsage": "CAN1 FD 接收 (TJA1044 · J4 端子 Pin4/5)",
    "mux": [
      "CAN1-RX0",
      "IR3-RX",
      "RGMII_00-TXD2",
      "RMII0-NULL",
      "TWI5-SDA",
      "UART9-CTS",
      "PJ-EINT15"
    ],
    "tags": [
      "CAN",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 114,
    "edge": 4,
    "coreNet": "RGMII_0_MDC",
    "socPin": "PJ8",
    "ball": "B4",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "PJ8",
    "baseUsage": "顶部 3-Pin 2.54mm 扩展焊盘 J14 (DO 脚，支持 LEDC / PWM / GPIO)",
    "mux": [
      "PWM2-8",
      "I2S1-BCLK",
      "LEDC",
      "RGMII_00-MDC",
      "UART2-TX",
      "PJ-EINT8"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 115,
    "edge": 4,
    "coreNet": "RGMII_0_MDIO",
    "socPin": "PJ9",
    "ball": "C4",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "LED3",
    "baseUsage": "用户可编程状态灯 LED3 (ledctl)",
    "mux": [
      "PWM2-9",
      "I2S1-LRCK",
      "IR-TX",
      "RGMII_00-MDIO",
      "UART2-RX",
      "PJ-EINT9"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 116,
    "edge": 4,
    "coreNet": "RGMII_0_TXD1",
    "socPin": "PJ4",
    "ball": "A3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "RS485_TX2",
    "baseUsage": "RS485-2 发送 (UART7 · 默认由蓝牙占用，二选一)",
    "mux": [
      "PWM2-4",
      "I2S2-DIN0",
      "I2S2-DOUT1",
      "RGMII_00-TXD1",
      "RMII0-TXD1",
      "DMIC-DATA3",
      "UART7-TX",
      "PJ-EINT4"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "UART7 复用注意：PB11–PB14(蓝牙) 与 PJ4/PJ5(RS485-2) 共用同一 UART7 控制器，只能二选一"
  },
  {
    "pin": 117,
    "edge": 4,
    "coreNet": "RGMII_0_TXD0",
    "socPin": "PJ5",
    "ball": "B3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "RS485_RX2",
    "baseUsage": "RS485-2 接收 (UART7 · 默认由蓝牙占用，二选一)",
    "mux": [
      "PWM2-5",
      "I2S2-DIN2",
      "I2S2-DOUT2",
      "RGMII_00-TXD0",
      "RMII0-TXD0",
      "UART7-RX",
      "PJ-EINT5"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": "UART7 复用注意：PB11–PB14(蓝牙) 与 PJ4/PJ5(RS485-2) 共用同一 UART7 控制器，只能二选一"
  },
  {
    "pin": 118,
    "edge": 4,
    "coreNet": "RGMII_0_TXD3",
    "socPin": "PJ14",
    "ball": "1A2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "CAN1_TX",
    "baseUsage": "CAN1 FD 发送 (TJA1044 · J4 端子 Pin4/5)",
    "mux": [
      "CAN1-TX0",
      "IR2-RX",
      "RGMII_00-TXD3",
      "RMII0-NULL",
      "TWI5-SCK",
      "UART9-RTS",
      "PJ-EINT14"
    ],
    "tags": [
      "CAN",
      "I2C",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 119,
    "edge": 4,
    "coreNet": "RGMII_0_TXCK",
    "socPin": "PJ6",
    "ball": "A2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "CTP_RST",
    "baseUsage": "电容触摸屏复位 (J7/J8/J9 共用)",
    "mux": [
      "PWM2-6",
      "I2S2-DIN3",
      "I2S2-DOUT3",
      "RGMII_00-TXCK",
      "RMII0-TXCK",
      "UART7-RTS",
      "PJ-EINT6"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 120,
    "edge": 4,
    "coreNet": "RGMII_0_TXCTL",
    "socPin": "PJ7",
    "ball": "B2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "CTP_INT",
    "baseUsage": "电容触摸屏中断 (J7/J8/J9 共用)",
    "mux": [
      "PWM2-7",
      "I2S1-MCLK",
      "RGMII_00-TXCTL",
      "RMII0-TXEN",
      "UART7-CTS",
      "PJ-EINT7"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 121,
    "edge": 4,
    "coreNet": "RGMII_0_CLKIN",
    "socPin": "PJ3",
    "ball": "B1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "RGMII_1_PHYRST",
    "baseUsage": "千兆网口 1 (GMAC1) PHY 硬件复位",
    "mux": [
      "PWM2-3",
      "I2S2-DOUT0",
      "I2S2-DIN1",
      "RGMII_00-CLKIN",
      "RMII0-RXER",
      "DMIC-DATA2",
      "UART5-CTS",
      "PJ-EINT3"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 122,
    "edge": 4,
    "coreNet": "AP_NMI",
    "socPin": "NMI",
    "ball": "1C4",
    "domainType": "sys",
    "domain": "1.8V (VCC_RTC)",
    "baseNet": "AP_NMI",
    "baseUsage": "NMI 不可屏蔽中断（底板未连接）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "隶属 1.8V VCC_RTC 域，无需使用时悬空"
  },
  {
    "pin": 123,
    "edge": 4,
    "coreNet": "RGMII_0_RXD1",
    "socPin": "PJ0",
    "ball": "C2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "RS485_TX1",
    "baseUsage": "RS485-1 发送 (UART5 /dev/ttyAS5 · J4 端子)",
    "mux": [
      "PWM2-0",
      "I2S2-MCLK",
      "TWI4-SCK",
      "RGMII_00-RXD1",
      "RMII0-RXD1",
      "DMIC-CLK",
      "UART5-TX",
      "PJ-EINT0"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 124,
    "edge": 4,
    "coreNet": "RGMII_0_RXD0",
    "socPin": "PJ1",
    "ball": "C1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "RS485_RX1",
    "baseUsage": "RS485-1 接收 (UART5 /dev/ttyAS5 · J4 端子)",
    "mux": [
      "PWM2-1",
      "I2S2-BCLK",
      "TWI4-SDA",
      "RGMII_00-RXD0",
      "RMII0-RXD0",
      "DMIC-DATA0",
      "UART5-RX",
      "PJ-EINT1"
    ],
    "tags": [
      "AUDIO/I2S",
      "I2C",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 125,
    "edge": 4,
    "coreNet": "RGMII_0_RXCTL",
    "socPin": "PJ2",
    "ball": "C3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "RGMII_0_PHYRST",
    "baseUsage": "千兆网口 0 (GMAC0) PHY 硬件复位",
    "mux": [
      "PWM2-2",
      "I2S2-LRCK",
      "RGMII_00-RXCTL",
      "RMII0-CRS-DV",
      "DMIC-DATA1",
      "UART5-RTS",
      "PJ-EINT2"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 126,
    "edge": 4,
    "coreNet": "RGMII_0_RXD2",
    "socPin": "PJ12",
    "ball": "D2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "CAN0_TX",
    "baseUsage": "CAN0 FD 发送 (TJA1044 · J4 端子 Pin2/3)",
    "mux": [
      "PWM2-12",
      "CAN0-TX0",
      "IR0-RX",
      "RGMII_00-RXD2",
      "RMII0-NULL",
      "TWI0-SCK",
      "UART9-TX",
      "PJ-EINT12"
    ],
    "tags": [
      "CAN",
      "I2C",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 127,
    "edge": 4,
    "coreNet": "RGMII_0_RXCK",
    "socPin": "PJ13",
    "ball": "D3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "CAN0_RX",
    "baseUsage": "CAN0 FD 接收 (TJA1044 · J4 端子 Pin2/3)",
    "mux": [
      "PWM2-13",
      "CAN0-RX0",
      "IR1-RX",
      "RGMII_00-RXCK",
      "RMII0-NULL",
      "TWI0-SDA",
      "UART9-RX",
      "PJ-EINT13"
    ],
    "tags": [
      "CAN",
      "I2C",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 128,
    "edge": 4,
    "coreNet": "FEL",
    "socPin": "FEL",
    "ball": "E2",
    "domainType": "sys",
    "domain": "1.8V (VCC_RTC)",
    "baseNet": "FEL",
    "baseUsage": "FEL 烧录模式按键 (FEL1，按住上电进入烧录)",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "拉低上电进入全志 USB FEL 刷机模式，建议底板引出按键或测试点"
  },
  {
    "pin": 129,
    "edge": 4,
    "coreNet": "RGMII_0_EPHY_CK25M",
    "socPin": "PJ10",
    "ball": "E1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "WL_REG_ON_SOC",
    "baseUsage": "Wi-Fi 使能控制 (AIC8800D80)",
    "mux": [
      "PWM2-10",
      "I2S1-DOUT0",
      "I2S1-DIN1",
      "RGMII_00-EPHY-25",
      "50M",
      "UART2-RTS",
      "PJ-EINT10"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 130,
    "edge": 4,
    "coreNet": "RGMII_0_RXD3",
    "socPin": "PJ11",
    "ball": "E3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_PJ, 可选 1.8V)",
    "baseNet": "AP_WAKE_BT_SOC",
    "baseUsage": "主控唤醒蓝牙信号 (AIC8800D80)",
    "mux": [
      "PWM2-11",
      "I2S1-DIN0",
      "I2S1-DOUT1",
      "RGMII_00-RXD3",
      "RMII0-NULL",
      "UART2-CTS",
      "PJ-EINT11"
    ],
    "tags": [
      "AUDIO/I2S",
      "PWM",
      "RGMII",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 131,
    "edge": 4,
    "coreNet": "USB0_VBUSDET",
    "socPin": "PB12",
    "ball": "F2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "BT_UART_RTS",
    "baseUsage": "蓝牙 UART7_CTS/RTS 流控 (AIC8800D80)",
    "mux": [
      "TWI5-SDA",
      "UART7-CTS",
      "SPI3-CLK",
      "PWM0-3",
      "PLL-LOCK-DBG",
      "RGMII_02-MDIO",
      "PB-EINT12"
    ],
    "tags": [
      "I2C",
      "PWM",
      "RGMII",
      "SPI",
      "UART",
      "USB"
    ],
    "note": "UART7 复用注意：PB11–PB14(蓝牙) 与 PJ4/PJ5(RS485-2) 共用同一 UART7 控制器，只能二选一"
  },
  {
    "pin": 132,
    "edge": 4,
    "coreNet": "USB0_ID",
    "socPin": "PB11",
    "ball": "F3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "BT_UART_CTS",
    "baseUsage": "蓝牙 UART7_RTS/CTS 流控 (AIC8800D80)",
    "mux": [
      "TWI5-SCK",
      "UART7-RTS",
      "SPI3-CS0",
      "PWM0-2",
      "WATCHDOG-SIG",
      "UART8-RI",
      "RGMII_02-MDC",
      "PB-EINT11"
    ],
    "tags": [
      "I2C",
      "PWM",
      "RGMII",
      "SPI",
      "UART",
      "USB"
    ],
    "note": "UART7 复用注意：PB11–PB14(蓝牙) 与 PJ4/PJ5(RS485-2) 共用同一 UART7 控制器，只能二选一"
  },
  {
    "pin": 133,
    "edge": 4,
    "coreNet": "I2C4_SDA",
    "socPin": "PB14",
    "ball": "1B2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "BT_UART_TX",
    "baseUsage": "蓝牙 UART7_RX/TX 通信 (默认启用，与 RS485-2 互斥)",
    "mux": [
      "TWI4-SDA",
      "UART7-RX",
      "SPI3-MISO",
      "PWM0-5",
      "IR3-RX",
      "CLK-FANOUT1",
      "PB-EINT14"
    ],
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART"
    ],
    "note": "UART7 复用注意：PB11–PB14(蓝牙) 与 PJ4/PJ5(RS485-2) 共用同一 UART7 控制器，只能二选一"
  },
  {
    "pin": 134,
    "edge": 4,
    "coreNet": "GND",
    "socPin": "GND",
    "ball": "GND",
    "domainType": "gnd",
    "domain": "GND",
    "baseNet": "GND",
    "baseUsage": "参考地（核心板与底板共地）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": ""
  },
  {
    "pin": 135,
    "edge": 4,
    "coreNet": "VCC18_LDOA",
    "socPin": "VCC18_LDOA",
    "ball": "-",
    "domainType": "pwr",
    "domain": "1.8V 输出",
    "baseNet": "NC",
    "baseUsage": "底板未接（核心板内部 LDO 1.8V 辅助输出，禁止带大负载）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "仅作低电流参考输出，底板大电流外设请自备独立电源"
  },
  {
    "pin": 136,
    "edge": 4,
    "coreNet": "VCC_3V3",
    "socPin": "VCC_3V3",
    "ball": "-",
    "domainType": "pwr",
    "domain": "3.3V 输出",
    "baseNet": "NC",
    "baseUsage": "底板未接（核心板 3.3V 辅助输出，外设请由底板独立供电）",
    "mux": [],
    "tags": [
      "PWR/SYS"
    ],
    "note": "仅作低电流参考输出，底板大电流外设请自备独立电源"
  },
  {
    "pin": 137,
    "edge": 4,
    "coreNet": "I2C4_SCL",
    "socPin": "PB13",
    "ball": "1B1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "BT_UART_RX",
    "baseUsage": "蓝牙 UART7_TX/RX 通信 (默认启用，与 RS485-2 互斥)",
    "mux": [
      "TWI4-SCK",
      "UART7-TX",
      "SPI3-MOSI",
      "PWM0-4",
      "IR2-RX",
      "CLK-FANOUT0",
      "RGMII_02-EPHY-25",
      "50M",
      "PB-EINT13"
    ],
    "tags": [
      "I2C",
      "PWM",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": "UART7 复用注意：PB11–PB14(蓝牙) 与 PJ4/PJ5(RS485-2) 共用同一 UART7 控制器，只能二选一"
  },
  {
    "pin": 138,
    "edge": 4,
    "coreNet": "I2C2_SCL",
    "socPin": "PB2",
    "ball": "G2",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "RPI_SCL",
    "baseUsage": "触摸屏 I2C2_SCL (J7/J8/J9 共用，3.3V 上拉)",
    "mux": [
      "UART2-RTS",
      "SPI3-MOSI",
      "JTAG-DO",
      "TWI2-SCK",
      "RJTAG-DO",
      "RGMII_02-RXCTL",
      "RMII2-CRS-DV",
      "PB-EINT2"
    ],
    "tags": [
      "I2C",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 139,
    "edge": 4,
    "coreNet": "I2C2_SDA",
    "socPin": "PB3",
    "ball": "G1",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "RPI_SDA",
    "baseUsage": "触摸屏 I2C2_SDA (J7/J8/J9 共用，3.3V 上拉)",
    "mux": [
      "UART2-CTS",
      "SPI3-MISO",
      "JTAG-DI",
      "TWI2-SDA",
      "RJTAG-DI",
      "RGMII_02-CLKIN",
      "RMII2-RXER",
      "PB-EINT3"
    ],
    "tags": [
      "I2C",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": ""
  },
  {
    "pin": 140,
    "edge": 4,
    "coreNet": "UART2_RX",
    "socPin": "PB1",
    "ball": "G3",
    "domainType": "3v3",
    "domain": "3.3V (VCC_IO 固定)",
    "baseNet": "WL_WAKE_AP",
    "baseUsage": "Wi-Fi 唤醒主控信号 (AIC8800D80)",
    "mux": [
      "UART2-RX",
      "SPI3-CLK",
      "JTAG-CK",
      "PWM0-7",
      "RJTAG-CK",
      "RGMII_02-RXD0",
      "RMII2-RXD0",
      "PB-EINT1"
    ],
    "tags": [
      "PWM",
      "RGMII",
      "SPI",
      "UART"
    ],
    "note": ""
  }
];
