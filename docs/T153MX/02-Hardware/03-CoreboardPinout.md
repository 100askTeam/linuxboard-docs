---
sidebar_position: 3
sidebar_label: 140-Pin 引脚定义与复用总表
description: mCore-T153MX 核心板全部 140 个邮票孔引脚完整定义、芯片球号、默认 IO 电平与芯片全功能复用总表。
hide_table_of_contents: true
---

import T153PinoutTable from '@site/src/components/T153PinoutTable';
import { CoreboardFootprintDiagram } from '@site/src/components/T153HardwareDiagrams';

# mCore-T153MX 140-Pin 引脚定义与复用总表

完整 140-Pin 邮票孔定义、T153MX 球号、默认 IO 电源域与复用功能检索表（支持筛选与 CSV 导出）。

:::warning 命名提示
核心板原理图沿用历史兼容网络名（例如 `RGMII_0_*` 对应芯片实际引脚为 `PJ0–PJ15` 3.3V），设计底板请以表中 **「T153MX 引脚 / 球号」「默认 IO 电源域」「芯片复用功能」** 为准。
:::

## 1. 四边邮票孔分布

<CoreboardFootprintDiagram />

## 2. 140-Pin 完整定义表

<T153PinoutTable />

<details>
<summary>常用外设默认引脚速查（OmniGate 底板分配参考）</summary>

| 外设 | 底板采用引脚 | 核心板 Pin | 电源域 | 备注 |
| --- | --- | --- | --- | --- |
| **UART0 调试口** | `PB9` (TX) / `PB10` (RX) | 7, 8 | 3.3V 固定 | 建议固定保留 |
| **GMAC0 千兆网口 0** | `PA4–PA19` + `PJ2` (RST) | 49–61, 91–94, 125 | `PA` 1.8V | 可改配至 `PJ0–PJ15` (3.3V) |
| **GMAC1 千兆网口 1** | `PG0–PG15` + `PJ3` (RST) | 9–24, 121 | `PG` 3.3V | 独立第二路 RGMII |
| **双路 CAN FD** | CAN0 `PJ12/13`；CAN1 `PJ14/15` | 126–127, 118, 113 | `PJ` 3.3V | 支持复用至 `PB`/`PD`/`PG` |
| **双路 RS485** | RS485-1 `PJ0/1` (UART5)；RS485-2 `PJ4/5` (UART7) | 123–124, 116–117 | `PJ` 3.3V | `UART7` 与蓝牙互斥 |
| **MIPI DSI 4-Lane** | `PD0–PD9` + `PD22/23` | 35–46 | `PD` 1.8V | 使用 DSI 须保持 1.8V |
| **MIPI CSI 双 2-Lane** | `PK0–PK11` + `PE3/4` + `PA21/22` | 71–82, 64, 98, 54, 90 | 1.8V | `VCC_PK`/`VCC_PE` 须保持 1.8V |
| **TF 卡 (SDC0)** | `PF0–PF5` + `PF6` (DET) | 102–108 | `PF` 1.8V | 信号 1.8V，供电 3.3V |
| **USB0 / USB1** | USB0 85/86；USB1 83/84 | 83–86 | 3.3V | USB0 供 FEL/ADB |

</details>
