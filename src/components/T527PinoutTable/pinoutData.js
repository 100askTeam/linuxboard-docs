// Auto-generated from Avaota Pi A_100ASK_1.7 (PCB1_2) EasyEDA Pro netlist & schematic pins.

export const CONNECTOR_FILTERS = [
  { id: 'all', label: '全部接口 (120)' },
  { id: 'H1', label: '40-Pin GPIO (H1 · 正面)' },
  { id: 'FPC1', label: '50-Pin 显示/复用 (FPC1 · 背面)' },
  { id: 'FPC2', label: '30-Pin MIPI CSI (FPC2 · 背面)' },
];

export const DOMAIN_FILTERS = [
  { id: 'all', label: '全部电平' },
  { id: '3v3', label: '3.3V IO (62)' },
  { id: '1v8', label: '1.8V IO (16)' },
  { id: 'pwr', label: '电源 (5V / 3.3V)' },
  { id: 'gnd', label: 'GND / NC' },
];

export const FUNC_FILTERS = [
  'UART', 'I2C', 'SPI', 'PWM', 'I2S/音频', 'CAN', '显示/触摸', '摄像头', 'JTAG'
];

export const PINOUT_STATS = { total: 120, h1: 40, fpc1: 50, fpc2: 30, io3v3: 62, io1v8: 16 };

export const PINOUT_ROWS = [
  {
    "id": "H1-1",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 1,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与板载外设共享 DCDC4 3.3V 轨，建议外接负载不超过 500 mA",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-2",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 2,
    "net": "VBUS",
    "socPin": "5V_VBUS",
    "ball": "-",
    "domain": "5.0V 电源",
    "domainType": "pwr5",
    "usage": "5V 电源输出（VBUS）",
    "mux": [],
    "note": "来自 12V→5V 降压或 Type-C VBUS，支持为外设供电",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-3",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 3,
    "net": "PE15",
    "socPin": "PE15",
    "ball": "N7",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE15），可复用 MCSI2-MCLK / PWM-2",
    "mux": [
      "MCSI2-MCLK",
      "PWM-2",
      "NCSI-D15",
      "PE-EINT15"
    ],
    "note": "",
    "tags": [
      "PWM",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-4",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 4,
    "net": "VBUS",
    "socPin": "5V_VBUS",
    "ball": "-",
    "domain": "5.0V 电源",
    "domainType": "pwr5",
    "usage": "5V 电源输出（VBUS）",
    "mux": [],
    "note": "与 Pin 2 并联，切勿反向灌入高于 5.25V 电压",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-5",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 5,
    "net": "PE14",
    "socPin": "PE14",
    "ball": "L7",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE14），可复用 TWI4-SDA / UART5-RX / SPI2-MISO",
    "mux": [
      "TWI4-SDA",
      "UART5-RX",
      "SPI2-MISO",
      "UART6-CTS",
      "CSI1-XVS-FSYNC",
      "PE-EINT14"
    ],
    "note": "",
    "tags": [
      "I2C",
      "SPI",
      "UART",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-6",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 6,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-7",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 7,
    "net": "PE11",
    "socPin": "PE11",
    "ball": "J7",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE11），可复用 TWI1-SCK / UART5-RTS / SPI2-CS0",
    "mux": [
      "TWI1-SCK",
      "UART5-RTS",
      "SPI2-CS0",
      "UART6-TX",
      "NCSI-D13",
      "PE-EINT11"
    ],
    "note": "",
    "tags": [
      "I2C",
      "SPI",
      "UART",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-8",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 8,
    "net": "CPUX-TX",
    "socPin": "PB9",
    "ball": "R28",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "调试串口 UART0 TX（CPUX-TX）",
    "mux": [
      "UART0-TX",
      "TWI0-SCK",
      "TRACE-DATA1",
      "I2S0-DIN2",
      "I2S0-DOUT2",
      "PB-EINT9"
    ],
    "note": "与顶部 Type-C (USB3) SBU1 调试串口并联共用，可任选一路接入",
    "tags": [
      "I2C",
      "I2S/音频",
      "JTAG",
      "UART"
    ]
  },
  {
    "id": "H1-9",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 9,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-10",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 10,
    "net": "CPUX-RX",
    "socPin": "PB10",
    "ball": "R29",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "调试串口 UART0 RX（CPUX-RX）",
    "mux": [
      "UART0-RX",
      "TWI0-SDA",
      "PWM-1",
      "I2S0-DIN3",
      "I2S0-DOUT3",
      "PB-EINT10"
    ],
    "note": "与顶部 Type-C (USB3) SBU2 调试串口并联共用，波特率 115200 8N1",
    "tags": [
      "I2C",
      "I2S/音频",
      "PWM",
      "UART"
    ]
  },
  {
    "id": "H1-11",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 11,
    "net": "PE13",
    "socPin": "PE13",
    "ball": "G6",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE13），可复用 TWI4-SCK / UART5-TX / SPI2-MOSI",
    "mux": [
      "TWI4-SCK",
      "UART5-TX",
      "SPI2-MOSI",
      "UART6-RTS",
      "CSI0-XVS-FSYNC",
      "PE-EINT13"
    ],
    "note": "",
    "tags": [
      "I2C",
      "SPI",
      "UART",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-12",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 12,
    "net": "PE0",
    "socPin": "PE0",
    "ball": "E6",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE0），可复用 MCSI0-MCLK",
    "mux": [
      "MCSI0-MCLK",
      "PE-EINT0"
    ],
    "note": "",
    "tags": [
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-13",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 13,
    "net": "PE2",
    "socPin": "PE2",
    "ball": "E5",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE2），可复用 TWI2-SDA / UART4-RX",
    "mux": [
      "TWI2-SDA",
      "UART4-RX",
      "PE-EINT2"
    ],
    "note": "",
    "tags": [
      "I2C",
      "UART",
      "电源/GND"
    ]
  },
  {
    "id": "H1-14",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 14,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-15",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 15,
    "net": "PE4",
    "socPin": "PE4",
    "ball": "C3",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE4），可复用 TWI3-SDA / UART4-CTS",
    "mux": [
      "TWI3-SDA",
      "UART4-CTS",
      "PE-EINT4"
    ],
    "note": "",
    "tags": [
      "I2C",
      "UART",
      "电源/GND"
    ]
  },
  {
    "id": "H1-16",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 16,
    "net": "PE3",
    "socPin": "PE3",
    "ball": "E4",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE3），可复用 TWI3-SCK / UART4-RTS",
    "mux": [
      "TWI3-SCK",
      "UART4-RTS",
      "PE-EINT3"
    ],
    "note": "",
    "tags": [
      "I2C",
      "UART",
      "电源/GND"
    ]
  },
  {
    "id": "H1-17",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 17,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与 Pin 1 并联",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-18",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 18,
    "net": "PE9",
    "socPin": "PE9",
    "ball": "B1",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE9），可复用 I2S2-DIN0",
    "mux": [
      "I2S2-DIN0",
      "NCSI-D11",
      "PE-EINT9"
    ],
    "note": "",
    "tags": [
      "I2S/音频",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-19",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 19,
    "net": "PE6",
    "socPin": "PE6",
    "ball": "A3",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE6），可复用 I2S2-BCLK",
    "mux": [
      "I2S2-BCLK",
      "LCD0-TRIG",
      "NCSI-D8",
      "PE-EINT6"
    ],
    "note": "",
    "tags": [
      "I2S/音频",
      "摄像头",
      "显示/触摸",
      "电源/GND"
    ]
  },
  {
    "id": "H1-20",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 20,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-21",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 21,
    "net": "PE1",
    "socPin": "PE1",
    "ball": "C4",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE1），可复用 TWI2-SCK / UART4-TX",
    "mux": [
      "TWI2-SCK",
      "UART4-TX",
      "PE-EINT1"
    ],
    "note": "",
    "tags": [
      "I2C",
      "UART",
      "电源/GND"
    ]
  },
  {
    "id": "H1-22",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 22,
    "net": "PE5",
    "socPin": "PE5",
    "ball": "B3",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE5），可复用 MCSI1-MCLK / I2S2-MCLK / LEDC",
    "mux": [
      "MCSI1-MCLK",
      "PLL-LOCK-DBG",
      "I2S2-MCLK",
      "LEDC",
      "PE-EINT5"
    ],
    "note": "",
    "tags": [
      "I2S/音频",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-23",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 23,
    "net": "PE8",
    "socPin": "PE8",
    "ball": "B2",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE8），可复用 I2S2-DOUT0",
    "mux": [
      "I2S2-DOUT0",
      "LCD2-TRIG",
      "NCSI-D10",
      "PE-EINT8"
    ],
    "note": "",
    "tags": [
      "I2S/音频",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-24",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 24,
    "net": "PE7",
    "socPin": "PE7",
    "ball": "A2",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE7），可复用 I2S2-LRCK",
    "mux": [
      "I2S2-LRCK",
      "LCD1-TRIG",
      "NCSI-D9",
      "PE-EINT7"
    ],
    "note": "",
    "tags": [
      "I2S/音频",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-25",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 25,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-26",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 26,
    "net": "PE12",
    "socPin": "PE12",
    "ball": "C1",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE12），可复用 TWI1-SDA / UART5-CTS / SPI2-CLK",
    "mux": [
      "TWI1-SDA",
      "UART5-CTS",
      "SPI2-CLK",
      "UART6-RX",
      "NCSI-D14",
      "PE-EINT12"
    ],
    "note": "",
    "tags": [
      "I2C",
      "SPI",
      "UART",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-27",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 27,
    "net": "PE10",
    "socPin": "PE10",
    "ball": "C2",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "通用 3.3V GPIO（PE10），可复用 MCSI3-MCLK / PWM-3",
    "mux": [
      "MCSI3-MCLK",
      "PWM-3",
      "NCSI-D12",
      "PE-EINT10"
    ],
    "note": "",
    "tags": [
      "PWM",
      "摄像头",
      "电源/GND"
    ]
  },
  {
    "id": "H1-28",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 28,
    "net": "STWI1-SCK",
    "socPin": "PM2",
    "ball": "AM4",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "CPUS I2C 时钟（S-TWI1-SCK）",
    "mux": [
      "S-TWI1-SCK",
      "S-RJTAG-MS",
      "S-PWM-6",
      "S-PM-EINT2"
    ],
    "note": "位于 PM 域（ALDO3 3.3V），可复用为 S-PWM6 / RISC-V JTAG",
    "tags": [
      "I2C",
      "JTAG",
      "PWM"
    ]
  },
  {
    "id": "H1-29",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 29,
    "net": "STWI1-SDA",
    "socPin": "PM3",
    "ball": "AM3",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "CPUS I2C 数据（S-TWI1-SDA）",
    "mux": [
      "S-TWI1-SDA",
      "S-RJTAG-CK",
      "S-PWM-7",
      "S-PM-EINT3"
    ],
    "note": "位于 PM 域（ALDO3 3.3V），可复用为 S-PWM7 / RISC-V JTAG",
    "tags": [
      "I2C",
      "JTAG",
      "PWM"
    ]
  },
  {
    "id": "H1-30",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 30,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-31",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 31,
    "net": "SPI-LCD-RST",
    "socPin": "PL9",
    "ball": "AM9",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "板载 1.14\" SPI 屏复位（SPI-LCD-RST）",
    "mux": [
      "S-TWI1-SDA",
      "S-DJTAG-CK",
      "S-RJTAG-CK",
      "S-PWM-1",
      "DMIC-CLK",
      "S-PL-EINT9"
    ],
    "note": "与板载 TFT1 屏复用，同时作为普通 GPIO 使用时需先禁用板载 SPI 屏",
    "tags": [
      "I2C",
      "I2S/音频",
      "JTAG",
      "PWM",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "H1-32",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 32,
    "net": "SPI-LCD-BLK",
    "socPin": "PL8",
    "ball": "AN9",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "板载 1.14\" SPI 屏背光（SPI-LCD-BLK）",
    "mux": [
      "S-TWI1-SCK",
      "S-DJTAG-MS",
      "S-RJTAG-MS",
      "I2S0-MCLK",
      "DMIC-DATA0",
      "S-PL-EINT8"
    ],
    "note": "与板载 TFT1 屏复用，默认控制背光开关/亮度",
    "tags": [
      "I2C",
      "I2S/音频",
      "JTAG",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "H1-33",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 33,
    "net": "SPI-LCD-CS",
    "socPin": "PL10",
    "ball": "AK9",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "板载 1.14\" SPI 屏片选（SPI-LCD-CS）",
    "mux": [
      "S-PWM-0",
      "S-DJTAG-DO",
      "S-RJTAG-DO",
      "DMIC-DATA0",
      "S-SPI0-CS0",
      "S-PL-EINT10"
    ],
    "note": "与板载 TFT1 屏复用（S-SPI0-CS0）",
    "tags": [
      "I2S/音频",
      "JTAG",
      "PWM",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "H1-34",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 34,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-35",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 35,
    "net": "SPI-LCD-MOSI",
    "socPin": "PL12",
    "ball": "AK7",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "板载 1.14\" SPI 屏数据（SPI-LCD-MOSI）",
    "mux": [
      "S-TWI2-SCK",
      "S-PWM-8",
      "S-UART0-TX",
      "DMIC-DATA2",
      "S-SPI0-MOSI",
      "S-PL-EINT12"
    ],
    "note": "与板载 TFT1 屏复用（S-SPI0-MOSI）",
    "tags": [
      "I2C",
      "I2S/音频",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "H1-36",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 36,
    "net": "SPI-LCD-CLK",
    "socPin": "PL11",
    "ball": "AJ9",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "板载 1.14\" SPI 屏时钟（SPI-LCD-CLK）",
    "mux": [
      "S-IR-RX",
      "S-DJTAG-DI",
      "S-RJTAG-DI",
      "DMIC-DATA1",
      "S-SPI0-CLK",
      "S-PL-EINT11"
    ],
    "note": "与板载 TFT1 屏复用（S-SPI0-CLK）",
    "tags": [
      "I2S/音频",
      "JTAG",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "H1-37",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 37,
    "net": "DSP-UART-TX",
    "socPin": "PM0",
    "ball": "AN3",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "DSP / CPUS 串口发送（DSP-UART-TX）",
    "mux": [
      "S-UART0-TX",
      "S-UART1-TX",
      "S-PWM-2",
      "S-PM-EINT0"
    ],
    "note": "支持 HiFi4 DSP / XuanTie E906 协处理器调试日志输出",
    "tags": [
      "PWM",
      "UART"
    ]
  },
  {
    "id": "H1-38",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 38,
    "net": "SPI-LCD-DC",
    "socPin": "PL13",
    "ball": "AJ7",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "板载 1.14\" SPI 屏命令/数据（SPI-LCD-DC）",
    "mux": [
      "S-TWI2-SDA",
      "S-PWM-9",
      "S-UART0-RX",
      "DMIC-DATA3",
      "S-SPI0-MISO",
      "S-PL-EINT13"
    ],
    "note": "与板载 TFT1 屏复用（RS/DC 引脚）",
    "tags": [
      "I2C",
      "I2S/音频",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "H1-39",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 39,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "H1-40",
    "conn": "H1",
    "connLabel": "40-Pin GPIO 排针",
    "pin": 40,
    "net": "DSP-UART-RX",
    "socPin": "PM1",
    "ball": "AN2",
    "domain": "3.3V (ALDO3)",
    "domainType": "3v3",
    "usage": "DSP / CPUS 串口接收（DSP-UART-RX）",
    "mux": [
      "S-UART0-RX",
      "S-UART1-RX",
      "S-PWM-3",
      "S-PM-EINT1"
    ],
    "note": "支持 HiFi4 DSP / XuanTie E906 协处理器串口输入",
    "tags": [
      "PWM",
      "UART"
    ]
  },
  {
    "id": "FPC1-1",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 1,
    "net": "VBUS",
    "socPin": "5V_VBUS",
    "ball": "-",
    "domain": "5.0V 电源",
    "domainType": "pwr5",
    "usage": "5V 电源输出（VBUS）",
    "mux": [],
    "note": "供外部显示模组或扩展板使用，注意限流防短路",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-2",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 2,
    "net": "VBUS",
    "socPin": "5V_VBUS",
    "ball": "-",
    "domain": "5.0V 电源",
    "domainType": "pwr5",
    "usage": "5V 电源输出（VBUS）",
    "mux": [],
    "note": "供外部显示模组或扩展板使用，注意限流防短路",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-3",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 3,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与板载 3.3V 域共用，注意外设功耗预算",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-4",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 4,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与板载 3.3V 域共用，注意外设功耗预算",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-5",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 5,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-6",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 6,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-7",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 7,
    "net": "LCD0-D0",
    "socPin": "PB0",
    "ball": "N28",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D0（复用 UART2-TX / SPI2-CS0 / JTAG-MS）",
    "mux": [
      "UART2-TX",
      "SPI2-CS0",
      "JTAG-MS",
      "LCD0-D0",
      "PWM-6",
      "PB-EINT0"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "JTAG",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-8",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 8,
    "net": "LCD0-D1",
    "socPin": "PB1",
    "ball": "N29",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D1（复用 UART2-RX / SPI2-CLK / JTAG-CK）",
    "mux": [
      "UART2-RX",
      "SPI2-CLK",
      "JTAG-CK",
      "LCD0-D1",
      "PWM-7",
      "PB-EINT1"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "JTAG",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-9",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 9,
    "net": "LCD0-D2",
    "socPin": "PD0",
    "ball": "D32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D2（复用 LVDS0-D0P / DSI0-D0P）",
    "mux": [
      "LCD0-D2",
      "LVDS0-D0P",
      "DSI0-D0P",
      "PWM-0",
      "PD-EINT0"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-10",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 10,
    "net": "LCD0-D3",
    "socPin": "PD1",
    "ball": "D33",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D3（复用 LVDS0-D0N / DSI0-D0N）",
    "mux": [
      "LCD0-D3",
      "LVDS0-D0N",
      "DSI0-D0N",
      "PWM-1",
      "PD-EINT1"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-11",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 11,
    "net": "LCD0-D4",
    "socPin": "PD2",
    "ball": "E30",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D4（复用 LVDS0-D1P / DSI0-D1P）",
    "mux": [
      "LCD0-D4",
      "LVDS0-D1P",
      "DSI0-D1P",
      "PWM-2",
      "PD-EINT2"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-12",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 12,
    "net": "LCD0-D5",
    "socPin": "PD3",
    "ball": "E31",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D5（复用 LVDS0-D1N / DSI0-D1N）",
    "mux": [
      "LCD0-D5",
      "LVDS0-D1N",
      "DSI0-D1N",
      "PWM-3",
      "PD-EINT3"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-13",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 13,
    "net": "LCD0-D6",
    "socPin": "PD4",
    "ball": "E32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D6（复用 LVDS0-D2P / DSI0-CKP）",
    "mux": [
      "LCD0-D6",
      "LVDS0-D2P",
      "DSI0-CKP",
      "PWM-4",
      "PD-EINT4"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-14",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 14,
    "net": "LCD0-D7",
    "socPin": "PD5",
    "ball": "E33",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D7（复用 LVDS0-D2N / DSI0-CKN）",
    "mux": [
      "LCD0-D7",
      "LVDS0-D2N",
      "DSI0-CKN",
      "PWM-5",
      "PD-EINT5"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-15",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 15,
    "net": "LCD0-D8",
    "socPin": "PB2",
    "ball": "M31",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D8（复用 UART2-RTS / SPI2-MOSI / JTAG-DO）",
    "mux": [
      "UART2-RTS",
      "SPI2-MOSI",
      "JTAG-DO",
      "LCD0-D8",
      "CAN-TX0",
      "PB-EINT2"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "CAN",
      "JTAG",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-16",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 16,
    "net": "LCD0-D9",
    "socPin": "PB3",
    "ball": "M32",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D9（复用 UART2-CTS / SPI2-MISO / JTAG-DI）",
    "mux": [
      "UART2-CTS",
      "SPI2-MISO",
      "JTAG-DI",
      "LCD0-D9",
      "CAN-RX0",
      "PB-EINT3"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "CAN",
      "JTAG",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-17",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 17,
    "net": "LCD0-D10",
    "socPin": "PD6",
    "ball": "F32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D10（复用 LVDS0-CKP / DSI0-D2P）",
    "mux": [
      "LCD0-D10",
      "LVDS0-CKP",
      "DSI0-D2P",
      "PWM-6",
      "PD-EINT6"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-18",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 18,
    "net": "LCD0-D11",
    "socPin": "PD7",
    "ball": "F33",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D11（复用 LVDS0-CKN / DSI0-D2N）",
    "mux": [
      "LCD0-D11",
      "LVDS0-CKN",
      "DSI0-D2N",
      "PWM-7",
      "PD-EINT7"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-19",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 19,
    "net": "LCD0-D12",
    "socPin": "PD8",
    "ball": "G30",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D12（复用 LVDS0-D3P / DSI0-D3P）",
    "mux": [
      "LCD0-D12",
      "LVDS0-D3P",
      "DSI0-D3P",
      "PWM-8",
      "PD-EINT8"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-20",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 20,
    "net": "LCD0-D13",
    "socPin": "PD9",
    "ball": "G31",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D13（复用 LVDS0-D3N / DSI0-D3N）",
    "mux": [
      "LCD0-D13",
      "LVDS0-D3N",
      "DSI0-D3N",
      "PWM-9",
      "PD-EINT9"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-21",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 21,
    "net": "LCD0-D14",
    "socPin": "PD10",
    "ball": "G32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D14（复用 LVDS1-D0P / DSI1-D0P / SPI1-CS0）",
    "mux": [
      "LCD0-D14",
      "LVDS1-D0P",
      "DSI1-D0P",
      "PWM-10",
      "SPI1-CS0",
      "DBI-CSX",
      "PD-EINT10"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-22",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 22,
    "net": "LCD0-D15",
    "socPin": "PD11",
    "ball": "G33",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D15（复用 LVDS1-D0N / DSI1-D0N / SPI1-CLK）",
    "mux": [
      "LCD0-D15",
      "LVDS1-D0N",
      "DSI1-D0N",
      "PWM-11",
      "SPI1-CLK",
      "DBI-SCLK",
      "PD-EINT11"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-23",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 23,
    "net": "LCD0-D16",
    "socPin": "PB7",
    "ball": "P31",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D16（复用 I2S0-DOUT0 / I2S0-DIN1）",
    "mux": [
      "OWA-IN",
      "I2S0-DOUT0",
      "I2S0-DIN1",
      "LCD0-D16",
      "PWM-11",
      "PB-EINT7"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "I2S/音频",
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-24",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 24,
    "net": "LCD0-D17",
    "socPin": "PB8",
    "ball": "P32",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D17（复用 I2S0-DIN0 / I2S0-DOUT1）",
    "mux": [
      "OWA-OUT",
      "I2S0-DIN0",
      "I2S0-DOUT1",
      "LCD0-D17",
      "PWM-0",
      "PB-EINT8"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "I2S/音频",
      "PWM",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-25",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 25,
    "net": "LCD0-D18",
    "socPin": "PD12",
    "ball": "H31",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D18（复用 LVDS1-D1P / DSI1-D1P / SPI1-MOSI）",
    "mux": [
      "LCD0-D18",
      "LVDS1-D1P",
      "DSI1-D1P",
      "PWM-12",
      "SPI1-MOSI",
      "DBI-SDO",
      "PD-EINT12"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-26",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 26,
    "net": "LCD0-D19",
    "socPin": "PD13",
    "ball": "H32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D19（复用 LVDS1-D1N / DSI1-D1N / SPI1-MISO）",
    "mux": [
      "LCD0-D19",
      "LVDS1-D1N",
      "DSI1-D1N",
      "PWM-13",
      "SPI1-MISO",
      "DBI-SDI",
      "DBI-TE",
      "DBI-DCX",
      "PD-EINT13"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "SPI",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-27",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 27,
    "net": "LCD0-D20",
    "socPin": "PD14",
    "ball": "J29",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D20（复用 LVDS1-D2P / DSI1-CKP / UART3-TX）",
    "mux": [
      "LCD0-D20",
      "LVDS1-D2P",
      "DSI1-CKP",
      "PWM-14",
      "UART3-TX",
      "PD-EINT14"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-28",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 28,
    "net": "LCD0-D21",
    "socPin": "PD15",
    "ball": "J30",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D21（复用 LVDS1-D2N / DSI1-CKN / UART3-RX）",
    "mux": [
      "LCD0-D21",
      "LVDS1-D2N",
      "DSI1-CKN",
      "PWM-15",
      "UART3-RX",
      "PD-EINT15"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-29",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 29,
    "net": "LCD0-D22",
    "socPin": "PD16",
    "ball": "J32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D22（复用 LVDS1-CKP / DSI1-D2P / UART3-RTS）",
    "mux": [
      "LCD0-D22",
      "LVDS1-CKP",
      "DSI1-D2P",
      "PWM-16",
      "UART3-RTS",
      "PD-EINT16"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-30",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 30,
    "net": "LCD0-D23",
    "socPin": "PD17",
    "ball": "J33",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示数据线 LCD0-D23（复用 LVDS1-CKN / DSI1-D2N / UART3-CTS）",
    "mux": [
      "LCD0-D23",
      "LVDS1-CKN",
      "DSI1-D2N",
      "PWM-17",
      "UART3-CTS",
      "PD-EINT17"
    ],
    "note": "3.3V IO；可按设备树切换为 RGB888 / 双路 LVDS / 双路 MIPI DSI 或高速扩展口",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-31",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 31,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-32",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 32,
    "net": "LCD0-PWM",
    "socPin": "PD22",
    "ball": "L31",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示控制/同步信号（LCD0-PWM）",
    "mux": [
      "PWM-1",
      "SPI1-HOLD",
      "DBI-DCX",
      "DBI-WRX",
      "UART2-RTS",
      "UART7-TX",
      "TWI0-SCK",
      "PD-EINT22"
    ],
    "note": "支持 RGB888 / LVDS / MIPI DSI 复用，默认 3.3V（DCDC4）",
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-33",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 33,
    "net": "LCD0-RST",
    "socPin": "PD23",
    "ball": "L32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示控制/同步信号（LCD0-RST）",
    "mux": [
      "PWM-0",
      "SPI1-WP",
      "DBI-TE",
      "UART2-CTS",
      "UART7-RX",
      "TWI0-SDA",
      "PD-EINT23"
    ],
    "note": "支持 RGB888 / LVDS / MIPI DSI 复用，默认 3.3V（DCDC4）",
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-34",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 34,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC1-35",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 35,
    "net": "CTP-INT",
    "socPin": "PB12",
    "ball": "R31",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "电容触摸屏信号（CTP-INT）",
    "mux": [
      "TWI5-SDA",
      "UART7-CTS",
      "SPI1-CLK",
      "PWM-3",
      "PB-EINT12"
    ],
    "note": "位于 PB 域（CLDO3 3.3V），也可复用为 UART7 / SPI1 / PWM",
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-36",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 36,
    "net": "CTP-RST",
    "socPin": "PB11",
    "ball": "R30",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "电容触摸屏信号（CTP-RST）",
    "mux": [
      "TWI5-SCK",
      "UART7-RTS",
      "SPI1-CS0",
      "PWM-2",
      "PB-EINT11"
    ],
    "note": "位于 PB 域（CLDO3 3.3V），也可复用为 UART7 / SPI1 / PWM",
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-37",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 37,
    "net": "CTP-SCK",
    "socPin": "PB13",
    "ball": "R32",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "电容触摸屏信号（CTP-SCK）",
    "mux": [
      "TWI4-SCK",
      "UART7-TX",
      "SPI1-MOSI",
      "PWM-4",
      "PB-EINT13"
    ],
    "note": "位于 PB 域（CLDO3 3.3V），也可复用为 UART7 / SPI1 / PWM",
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-38",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 38,
    "net": "CTP-SDA",
    "socPin": "PB14",
    "ball": "R33",
    "domain": "3.3V (CLDO3)",
    "domainType": "3v3",
    "usage": "电容触摸屏信号（CTP-SDA）",
    "mux": [
      "TWI4-SDA",
      "UART7-RX",
      "SPI1-MISO",
      "PWM-5",
      "PB-EINT14"
    ],
    "note": "位于 PB 域（CLDO3 3.3V），也可复用为 UART7 / SPI1 / PWM",
    "tags": [
      "I2C",
      "PWM",
      "SPI",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-39",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 39,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-40",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 40,
    "net": "LCD0-DE",
    "socPin": "PD19",
    "ball": "K32",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示控制/同步信号（LCD0-DE）",
    "mux": [
      "LCD0-DE",
      "LVDS1-D3N",
      "DSI1-D3N",
      "PWM-19",
      "UART4-RX",
      "PD-EINT19"
    ],
    "note": "支持 RGB888 / LVDS / MIPI DSI 复用，默认 3.3V（DCDC4）",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-41",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 41,
    "net": "LCD0-VSYNC",
    "socPin": "PD21",
    "ball": "L29",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示控制/同步信号（LCD0-VSYNC）",
    "mux": [
      "LCD0-VSYNC",
      "PWM-3",
      "UART2-RX",
      "UART7-CTS",
      "UART4-CTS",
      "PD-EINT21"
    ],
    "note": "支持 RGB888 / LVDS / MIPI DSI 复用，默认 3.3V（DCDC4）",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-42",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 42,
    "net": "LCD0-HSYNC",
    "socPin": "PD20",
    "ball": "L28",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示控制/同步信号（LCD0-HSYNC）",
    "mux": [
      "LCD0-HSYNC",
      "PWM-2",
      "UART2-TX",
      "UART7-RTS",
      "UART4-RTS",
      "PD-EINT20"
    ],
    "note": "支持 RGB888 / LVDS / MIPI DSI 复用，默认 3.3V（DCDC4）",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-43",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 43,
    "net": "LCD0-CLK",
    "socPin": "PD18",
    "ball": "K31",
    "domain": "3.3V (DCDC4)",
    "domainType": "3v3",
    "usage": "显示控制/同步信号（LCD0-CLK）",
    "mux": [
      "LCD0-CLK",
      "LVDS1-D3P",
      "DSI1-D3P",
      "PWM-18",
      "UART4-TX",
      "PD-EINT18"
    ],
    "note": "支持 RGB888 / LVDS / MIPI DSI 复用，默认 3.3V（DCDC4）",
    "tags": [
      "PWM",
      "UART",
      "显示/触摸"
    ]
  },
  {
    "id": "FPC1-44",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 44,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC1-45",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 45,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC1-46",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 46,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC1-47",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 47,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC1-48",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 48,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC1-49",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 49,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC1-50",
    "conn": "FPC1",
    "connLabel": "50-Pin 显示/复用 FPC",
    "pin": 50,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-1",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 1,
    "net": "NC",
    "socPin": "NC",
    "ball": "-",
    "domain": "NC 悬空",
    "domainType": "nc",
    "usage": "悬空未连接（NC）",
    "mux": [],
    "note": "",
    "tags": []
  },
  {
    "id": "FPC2-2",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 2,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与板载 3.3V 域共用，注意外设功耗预算",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-3",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 3,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与板载 3.3V 域共用，注意外设功耗预算",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-4",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 4,
    "net": "DCDC4",
    "socPin": "3V3_DCDC4",
    "ball": "-",
    "domain": "3.3V 电源",
    "domainType": "pwr3",
    "usage": "3.3V 电源输出（AXP717B DCDC4）",
    "mux": [],
    "note": "与板载 3.3V 域共用，注意外设功耗预算",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-5",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 5,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-6",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 6,
    "net": "MCSI0-D0N",
    "socPin": "PK0",
    "ball": "A12",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D0N）",
    "mux": [
      "MCSIA-D0N",
      "PK-EINT0"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-7",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 7,
    "net": "MCSI0-D0P",
    "socPin": "PK1",
    "ball": "B12",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D0P）",
    "mux": [
      "MCSIA-D0P",
      "PK-EINT1"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-8",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 8,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-9",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 9,
    "net": "MCSI0-D1N",
    "socPin": "PK2",
    "ball": "B11",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D1N）",
    "mux": [
      "MCSIA-D1N",
      "PK-EINT2"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-10",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 10,
    "net": "MCSI0-D1P",
    "socPin": "PK3",
    "ball": "C11",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D1P）",
    "mux": [
      "MCSIA-D1P",
      "PK-EINT3"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-11",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 11,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-12",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 12,
    "net": "MCSI0-CKN",
    "socPin": "PK4",
    "ball": "A10",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-CKN）",
    "mux": [
      "MCSIA-CKN",
      "TWI2-SCK",
      "PK-EINT4"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "I2C",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-13",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 13,
    "net": "MCSI0-CKP",
    "socPin": "PK5",
    "ball": "B10",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-CKP）",
    "mux": [
      "MCSIA-CKP",
      "TWI2-SDA",
      "PK-EINT5"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "I2C",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-14",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 14,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-15",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 15,
    "net": "MCSI0-D2N",
    "socPin": "PK6",
    "ball": "E12",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D2N）",
    "mux": [
      "MCSIB-D0N",
      "PK-EINT6"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-16",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 16,
    "net": "MCSI0-D2P",
    "socPin": "PK7",
    "ball": "D12",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D2P）",
    "mux": [
      "MCSIB-D0P",
      "PK-EINT7"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-17",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 17,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-18",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 18,
    "net": "MCSI0-D3N",
    "socPin": "PK8",
    "ball": "E10",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D3N）",
    "mux": [
      "MCSIB-D1N",
      "PK-EINT8"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-19",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 19,
    "net": "MCSI0-D3P",
    "socPin": "PK9",
    "ball": "D10",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-D3P）",
    "mux": [
      "MCSIB-D1P",
      "PK-EINT9"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "摄像头"
    ]
  },
  {
    "id": "FPC2-20",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 20,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-21",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 21,
    "net": "MCSI0-SCK",
    "socPin": "PK10",
    "ball": "E8",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "4-Lane MIPI CSI 差分通道（MCSI0-SCK）",
    "mux": [
      "MCSIB-CKN",
      "TWI3-SCK",
      "PK-EINT10"
    ],
    "note": "PK 域为 1.8V IO（BLDO3），严禁接入 3.3V 电平",
    "tags": [
      "I2C",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-22",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 22,
    "net": "MCSI0-SDA",
    "socPin": "PK11",
    "ball": "D8",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "摄像头 SCCB / I2C 控制总线（MCSI0-SDA）",
    "mux": [
      "MCSIB-CKP",
      "TWI3-SDA",
      "PK-EINT11"
    ],
    "note": "1.8V IO（BLDO3，TWI3），适配 OV13850 等 MIPI 模组",
    "tags": [
      "I2C",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-23",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 23,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-24",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 24,
    "net": "MCSI0-MCLK",
    "socPin": "PK18",
    "ball": "A6",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "摄像头主时钟输出（MCSI0-MCLK）",
    "mux": [
      "MCSID-D0N",
      "MCSI0-MCLK",
      "UART6-TX",
      "NCSI-D2",
      "PK-EINT18"
    ],
    "note": "1.8V IO（BLDO3），典型输出 24 MHz",
    "tags": [
      "UART",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-25",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 25,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-26",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 26,
    "net": "MCSI0-USER",
    "socPin": "PK21",
    "ball": "B5",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "摄像头控制信号（MCSI0-USER）",
    "mux": [
      "MCSID-D1P",
      "MCSI1-MCLK",
      "UART6-CTS",
      "NCSI-D5",
      "PK-EINT21"
    ],
    "note": "1.8V IO（BLDO3），请确认模组控制引脚电平匹配",
    "tags": [
      "UART",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-27",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 27,
    "net": "MCSI0-RSTN",
    "socPin": "PK22",
    "ball": "A4",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "摄像头控制信号（MCSI0-RSTN）",
    "mux": [
      "MCSID-CKN",
      "TWI3-SCK",
      "PWM-6",
      "NCSI-D6",
      "PK-EINT22"
    ],
    "note": "1.8V IO（BLDO3），请确认模组控制引脚电平匹配",
    "tags": [
      "I2C",
      "PWM",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-28",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 28,
    "net": "MCSI0-PWDN",
    "socPin": "PK23",
    "ball": "B4",
    "domain": "1.8V (BLDO3)",
    "domainType": "1v8",
    "usage": "摄像头控制信号（MCSI0-PWDN）",
    "mux": [
      "MCSID-CKP",
      "TWI3-SDA",
      "PWM-7",
      "NCSI-D7",
      "PK-EINT23"
    ],
    "note": "1.8V IO（BLDO3），请确认模组控制引脚电平匹配",
    "tags": [
      "I2C",
      "PWM",
      "摄像头"
    ]
  },
  {
    "id": "FPC2-29",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 29,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  },
  {
    "id": "FPC2-30",
    "conn": "FPC2",
    "connLabel": "30-Pin MIPI CSI FPC",
    "pin": 30,
    "net": "GND",
    "socPin": "GND",
    "ball": "-",
    "domain": "GND",
    "domainType": "gnd",
    "usage": "系统地 GND",
    "mux": [],
    "note": "",
    "tags": [
      "电源/GND"
    ]
  }
];
