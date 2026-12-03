import React, { useEffect, useRef, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { createBoardSubstrate, createCustomModules } from '../T153Board3DViewer';
import styles from './styles.module.css';

// Module-level ArrayBuffer cache: each .glb is fetched over HTTP ONLY ONCE,
// then parsed cleanly into each WebGLRenderer context with zero cross-context texture sharing bugs.
const glbBufCache = new Map();
function fetchGlbBuffer(url) {
  if (!glbBufCache.has(url)) {
    glbBufCache.set(
      url,
      fetch(url).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
        return res.arrayBuffer();
      })
    );
  }
  return glbBufCache.get(url);
}
async function loadGlbCached(loader, url) {
  const buf = await fetchGlbBuffer(url);
  return new Promise((resolve, reject) => {
    loader.parse(buf.slice(0), '', (gltf) => resolve(gltf.scene), reject);
  });
}

const STEP_SCENES = {
  // ---- QuickStart (Boot & Flash) ----
  'boot-uart': {
    badge: '3D 演示',
    port: 'USB2 · 串口分线器',
    aria: '第 1 步：插入 USB-C 串口分线器 3D 演示',
    cam: { pos: [-46, 36, 108], target: [-24, 5.2, 52] },
    state: { splitter: 'insert' },
    pins: [
      { label: '白座朝左（面向 DC IN）', pos: [-28.8, 11.4, 54.0], color: '#2563eb' },
      { label: '3-Pin 线束 → 3.3V USB-TTL', pos: [-32.5, 4.8, 72.0], color: '#059669' },
    ],
  },
  'boot-power': {
    badge: '3D 演示',
    port: 'DC1 · 12V 电源',
    aria: '第 3 步：接入 12V 电源上电 3D 演示',
    cam: { pos: [-36, 32, 98], target: [-18, 6.2, 40] },
    state: { splitter: 'seated', dc: 'insert', pwrLed: true },
    pins: [
      { label: 'DC1 · 接 12V 电源', pos: [-35.33, 10.6, 41.0], color: '#dc2626' },
      { label: '左列顶红灯常亮', pos: [0.47, 17.8, 39.5], color: '#ef4444' },
    ],
  },
  'boot-ready': {
    badge: '3D 演示',
    port: '双列 LED 指示灯',
    aria: '进入系统后指示灯状态 3D 演示',
    cam: { pos: [4, 22, 82], target: [2.5, 8.2, 39] },
    state: { splitter: 'seated', dc: 'seated', pwrLed: true, sysLed: true },
    pins: [
      { label: '左列顶红灯常亮 · 右列红→黄→绿循环', pos: [2.8, 18.2, 39.5], color: '#16a34a' },
    ],
  },
  'boot-adb': {
    badge: '3D 演示',
    port: '分线器金属 USB 母口',
    aria: '第 5 步：连接 ADB 数据线 3D 演示',
    cam: { pos: [-4, 28, 104], target: [-22, 5.2, 56] },
    state: { splitter: 'seated', usbTail: 'insert', dc: 'seated', pwrLed: true, sysLed: true },
    pins: [
      { label: '金属 USB 母口 → 电脑 ADB', pos: [-22.68, 11.2, 62.0], color: '#2563eb' },
    ],
  },
  'flash-cable': {
    badge: '3D 演示',
    port: 'USB2 / 分线器 USB 口',
    aria: '第 2 步：连接 USB 数据线 3D 演示',
    cam: { pos: [-32, 30, 102], target: [-23, 5.2, 52] },
    state: { splitter: 'seated', usbTail: 'insert' },
    pins: [
      { label: '分线器 USB 口（或直连 USB2）→ 电脑', pos: [-22.68, 11.2, 62.0], color: '#2563eb' },
    ],
  },
  'flash-fel': {
    badge: '3D 演示',
    port: 'FEL + DC1 / RESET',
    aria: '第 3 步：按住 FEL 并通电或短按 RESET 进入烧录模式 3D 演示',
    cam: { pos: [-30, 58, 86], target: [-18, 4, 24] },
    state: { splitter: 'seated', usbTail: 'seated', dc: 'insert', pwrLed: true, fel: true, rst: true },
    pins: [
      { label: '① 按住右侧 FEL 不松', pos: [-8.3, 11.5, 15.54], color: '#d97706' },
      { label: '② 接 DC1 12V（或短按左侧 RESET）', pos: [-35.33, 10.6, 41.0], color: '#dc2626' },
    ],
  },

  // ---- Peripherals (03-Peripherals/) ----
  'periph-eth': {
    badge: '3D 演示',
    port: 'J11 / J12 · 双千兆网口',
    aria: '双千兆以太网口插线 3D 演示',
    cam: { pos: [30, 30, 106], target: [28, 7.5, 36] },
    state: { rj45: 'insert', pwrLed: true },
    pins: [
      { label: 'J12 · Ethernet 1', pos: [14.5, 18.2, 37.5], color: '#2563eb' },
      { label: 'J11 · Ethernet 0（卡扣朝下插网线）', pos: [41.5, 18.2, 41.0], color: '#059669' },
    ],
  },
  'periph-4g': {
    badge: '3D 演示',
    port: '背面 M1/M2 4G + Nano SIM',
    aria: '背面双 4G Mini-PCIe 与 Nano SIM 安装 3D 演示',
    cam: { pos: [-6, -138, -24], target: [-6, -2, -8] },
    state: { card4g: 'insert', simCard: 'insert' },
    pins: [
      { label: '4G_1（M1）插 Mini-PCIe 模块', pos: [-38.0, -6.5, 18.0], color: '#2563eb' },
      { label: 'SIM_CARD2（J3）插 Nano SIM', pos: [33.0, -3.5, -28.0], color: '#d97706' },
      { label: '4G_2（M2）Mini-PCIe 槽', pos: [19.0, -5.5, 22.0], color: '#64748b' },
    ],
  },
  'periph-wifi': {
    badge: '3D 演示',
    port: 'J10 · Wi-Fi / 蓝牙天线座',
    aria: 'Wi-Fi 6 与蓝牙 5 IPEX 天线安装 3D 演示',
    cam: { pos: [38, 36, -80], target: [20, 2.5, -33] },
    state: { wifiPigtail: 'insert', wifiRing: true },
    pins: [
      { label: 'J10 · 垂直扣紧 IPEX 天线', pos: [26.8, 3.0, -37.5], color: '#d97706' },
      { label: 'AIC8800D80 无线模组', pos: [13.2, 5.2, -26.5], color: '#2563eb' },
    ],
  },
  'periph-can': {
    badge: '3D 演示',
    port: 'J4 · CAN0 ↔ CAN1 回环',
    aria: '左侧绿色端子 CAN0 与 CAN1 回环短接 3D 演示',
    cam: { pos: [-96, 36, -16], target: [-44, 4.2, -18] },
    state: { canLoop: true },
    pins: [
      { label: 'CAN0_H ↔ CAN1_H', pos: [-53.5, 9.5, -20.0], color: '#f97316' },
      { label: 'CAN0_L ↔ CAN1_L', pos: [-53.5, 4.5, -15.5], color: '#0ea5e9' },
    ],
  },
  'periph-rs485': {
    badge: '3D 演示',
    port: 'J4 · RS485-1（/dev/ttyAS5）',
    aria: '左侧绿色端子 RS485-1 接线 3D 演示',
    cam: { pos: [-96, 36, 4], target: [-44, 4.2, -1] },
    state: { rs485Wires: true },
    pins: [
      { label: '485_B1 / 485_A1（RS485-1）', pos: [-53.5, 9.2, -6.6], color: '#f59e0b' },
      { label: 'GND（共地）', pos: [-53.5, 5.5, 6.7], color: '#334155' },
    ],
  },
  'periph-usb-host': {
    badge: '3D 演示',
    port: 'USB1 · 双层 USB Host',
    aria: '前侧双层 USB-A Host 口插 U 盘 3D 演示',
    cam: { pos: [-24, 30, 102], target: [-12, 9.5, 42] },
    state: { usbFlash: 'insert', pwrLed: true },
    pins: [
      { label: 'USB1 双层 Type-A → 接 U 盘 / 外设', pos: [-12.13, 17.5, 42.0], color: '#2563eb' },
    ],
  },
  'periph-tf': {
    badge: '3D 演示',
    port: 'J6 · TF 卡座',
    aria: '后侧 J6 TF 卡插入 3D 演示',
    cam: { pos: [-18, 28, -82], target: [-23.92, 2.2, -37.5] },
    state: { tfCard: 'insert' },
    pins: [
      { label: 'J6 · 插入 TF 卡（金属触点朝下）', pos: [-23.92, 7.6, -31.0], color: '#059669' },
    ],
  },
  'periph-keys': {
    badge: '3D 演示',
    port: '左侧 KEY1 / KEY2 / KEY3',
    aria: '左侧三颗用户按键位置 3D 演示',
    cam: { pos: [-86, 34, 34], target: [-45, 3.5, 28] },
    state: { keyBeacons: true },
    pins: [
      { label: 'KEY1', pos: [-46.6, 10.5, 21.26], color: '#2563eb' },
      { label: 'KEY2', pos: [-44.8, 10.5, 28.03], color: '#059669' },
      { label: 'KEY3', pos: [-44.7, 10.5, 34.78], color: '#d97706' },
    ],
  },
  'periph-spk': {
    badge: '3D 演示',
    port: 'J5 · Speaker 2-Pin 功放座',
    aria: 'J5 扬声器插头自上而下垂直插入 3D 演示',
    cam: { pos: [-44, 34, 16], target: [-32.05, 5.5, -13.57] },
    state: { spkPlug: 'insert' },
    pins: [
      { label: 'J5 · 垂直向下插入（左 + / 右 -）', pos: [-32.05, 13.8, -13.57], color: '#dc2626' },
    ],
  },
};

function makeRoundedStadiumShape(THREE, w, h, r) {
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw - 0.05, hh - 0.05);
  const s = new THREE.Shape();
  s.moveTo(-hw + cr, -hh);
  s.lineTo(hw - cr, -hh);
  s.absarc(hw - cr, -hh + cr, cr, -Math.PI / 2, 0, false);
  s.lineTo(hw, hh - cr);
  s.absarc(hw - cr, hh - cr, cr, 0, Math.PI / 2, false);
  s.lineTo(-hw + cr, hh);
  s.absarc(-hw + cr, hh - cr, cr, Math.PI / 2, Math.PI, false);
  s.lineTo(-hw, -hh + cr);
  s.absarc(-hw + cr, -hh + cr, cr, Math.PI, Math.PI * 1.5, false);
  return s;
}

function createAccessories(THREE) {
  const root = new THREE.Group();

  const matSteel = new THREE.MeshStandardMaterial({ color: 0xd1d8e0, roughness: 0.24, metalness: 0.92 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.25, metalness: 0.92 });
  const matDarkHousing = new THREE.MeshStandardMaterial({ color: 0x1e242d, roughness: 0.44, metalness: 0.12 });
  const matMatteRubber = new THREE.MeshStandardMaterial({ color: 0x151920, roughness: 0.62, metalness: 0.06 });
  const matCable = new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.68, metalness: 0.05 });
  const matWhitePlug = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.36, metalness: 0.04 });

  // 1. AvaotaUART Splitter container (loaded from GLB)
  const splitter = new THREE.Group();
  splitter.position.set(-25.06, 5.44, 40.96);
  root.add(splitter);

  // 2. USB-C Data Plug (tail port of splitter)
  function makeUsbCPlug(curveDx = 5.5) {
    const g = new THREE.Group();
    const tipShape = makeRoundedStadiumShape(THREE, 2.52, 8.28, 1.15);
    const tipGeo = new THREE.ExtrudeGeometry(tipShape, { depth: 6.4, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.08, bevelSegments: 2 });
    tipGeo.translate(0, 0, -5.8);
    g.add(new THREE.Mesh(tipGeo, matSteel));

    const gripShape = makeRoundedStadiumShape(THREE, 5.4, 10.6, 2.1);
    const gripGeo = new THREE.ExtrudeGeometry(gripShape, { depth: 12.2, bevelEnabled: true, bevelThickness: 0.45, bevelSize: 0.35, bevelSegments: 3 });
    gripGeo.translate(0, 0, 0.7);
    g.add(new THREE.Mesh(gripGeo, matDarkHousing));

    const bootCore = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.75, 5.6, 16), matMatteRubber);
    bootCore.rotation.x = Math.PI / 2;
    bootCore.position.set(0, 0, 15.8);
    g.add(bootCore);
    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(1.98 - i * 0.1, 0.24, 8, 18), matMatteRubber);
      rib.position.set(0, 0, 14.0 + i * 1.35);
      g.add(rib);
    }

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 18.2),
      new THREE.Vector3(curveDx * 0.2, -0.3, 25.0),
      new THREE.Vector3(curveDx * 0.65, -1.0, 32.5),
      new THREE.Vector3(curveDx, -1.5, 40.0),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 1.55, 12, false), matCable));
    return g;
  }

  const usbTail = makeUsbCPlug(4.5);
  usbTail.position.set(-22.68, 5.44, 60.71);
  root.add(usbTail);

  // 3. DC5521 12V Plug (exact bore center: -35.33, 4.254, 40.0)
  const dcPlug = new THREE.Group();
  dcPlug.position.set(-35.33, 4.254, 40.0);
  const dcTip = new THREE.Mesh(new THREE.CylinderGeometry(2.68, 2.68, 9.0, 24), matSteel);
  dcTip.rotation.x = Math.PI / 2;
  dcTip.position.set(0, 0, -3.5);
  dcPlug.add(dcTip);
  const dcCollar = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.60, 1.8, 22), matMatteRubber);
  dcCollar.rotation.x = Math.PI / 2;
  dcCollar.position.set(0, 0, 1.7);
  dcPlug.add(dcCollar);
  const dcGrip = new THREE.Mesh(new THREE.CylinderGeometry(3.80, 3.72, 13.4, 24), matDarkHousing);
  dcGrip.rotation.x = Math.PI / 2;
  dcGrip.position.set(0, 0, 9.3);
  dcPlug.add(dcGrip);
  const dcRedRing = new THREE.Mesh(
    new THREE.CylinderGeometry(3.86, 3.86, 1.0, 24),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42, metalness: 0.1 })
  );
  dcRedRing.rotation.x = Math.PI / 2;
  dcRedRing.position.set(0, 0, 3.8);
  dcPlug.add(dcRedRing);
  const dcBoot = new THREE.Mesh(new THREE.CylinderGeometry(2.40, 1.95, 6.0, 16), matMatteRubber);
  dcBoot.rotation.x = Math.PI / 2;
  dcBoot.position.set(0, 0, 18.6);
  dcPlug.add(dcBoot);
  for (let i = 0; i < 3; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(2.28 - i * 0.13, 0.23, 8, 18), matMatteRubber);
    rib.position.set(0, 0, 16.9 + i * 1.4);
    dcPlug.add(rib);
  }
  const dcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 21.4),
    new THREE.Vector3(-0.8, -0.3, 28.0),
    new THREE.Vector3(-3.2, -0.9, 35.5),
    new THREE.Vector3(-8.5, -1.5, 43.0),
  ]);
  dcPlug.add(new THREE.Mesh(new THREE.TubeGeometry(dcCurve, 22, 1.68, 12, false), matCable));
  root.add(dcPlug);

  // 4. Tab-Down RJ45 Patch Plug at J11 Ethernet 0
  // Exact J11 opening: wide body X=[31.9,43.9] (cx=37.90), Y=[5.0,12.2]; lower latch notch X=[35.8,40.0], Y=[1.5,5.0]
  const rj45 = new THREE.Group();
  rj45.position.set(37.90, 8.45, 41.5);
  const rjCrystal = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.20, metalness: 0.10, transparent: true, opacity: 0.80 });
  // Main wide transparent crystal head: X=[-5.5,+5.5] (32.40..43.40), Y=[-3.25,+3.25] (5.20..11.70) — clears lower LEDs & shoulders
  const rjHead = new THREE.Mesh(new THREE.BoxGeometry(11.0, 6.5, 13.5), rjCrystal);
  rjHead.position.set(0, 0, 2.8);
  rj45.add(rjHead);
  // Stepped narrow lower tab neck fitting inside J11's Y=[3,5) step X=[34.5,41.2]
  const rjNeck = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.5, 10.5), rjCrystal);
  rjNeck.position.set(0, -4.0, 3.6);
  rj45.add(rjNeck);
  // 8 gold RJ45 blade contacts on TOP-front edge (Y=+3.28 => world 11.73, mating with J11 top gold spring pins!)
  for (let i = 0; i < 8; i++) {
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 3.2), matGold);
    pin.position.set(-3.5 + i * 1.0, 3.28, -2.2);
    rj45.add(pin);
  }
  // Tab-down spring locking clip on the BOTTOM (width 3.6 inside X=[35.8,40.0], slanted down toward rear +Z to release!)
  const rjLatch = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.95, 10.2), rjCrystal);
  rjLatch.position.set(0, -5.25, 5.4);
  rjLatch.rotation.x = 0.16;
  rj45.add(rjLatch);
  const rjBoot = new THREE.Mesh(new THREE.BoxGeometry(9.8, 7.2, 9.6), matDarkHousing);
  rjBoot.position.set(0, -0.5, 13.8);
  rj45.add(rjBoot);
  const rjCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.5, 18.2),
    new THREE.Vector3(1.2, -1.0, 25.8),
    new THREE.Vector3(4.5, -1.8, 33.8),
  ]);
  rj45.add(new THREE.Mesh(new THREE.TubeGeometry(rjCurve, 18, 2.35, 12, false), matCable));
  root.add(rj45);

  // 5. Underside Full-Size 52-Pin Mini-PCIe 4G Module (30.0 x 50.95 mm) + Nano SIM Card
  // Exact M1 (4G_1) black socket: X=[-41.05,-11.01] (cx=-26.03), slot gap Y=[-4.0,-3.0], cavity Z=[10.45,14.61], key rib X=[-23.52,-22.43]
  // Exact PCB mounting holes M1-L/R: (-38.13, -35.40) and (-13.93, -35.40) => cx=-26.03, pitch=24.20 (±12.10), z=-35.40!
  // Seated card at (-26.03, -3.50, -12.75):
  //   - Rear edge Z = -38.225 (0.275 mm inside PCB edge -38.50)
  //   - Mounting holes at local (±12.10, -22.65) => world (-38.13, -35.40) & (-13.93, -35.40) — 0.00 mm concentric match!
  //   - Gold-finger tab Z = +8.65..+12.725 (strictly inside M1 cavity [10.45, 14.61], zero poke-through!)
  const card4g = new THREE.Group();
  card4g.position.set(-26.03, -3.50, -12.75);

  const mpcieShape = new THREE.Shape();
  // Drawn in 2D (sx, sy); rotateX(+PI/2) maps sx -> +X, sy -> +Z, extrude depth -> -Y
  mpcieShape.moveTo(-14.9, -25.475);
  mpcieShape.lineTo(14.9, -25.475);
  mpcieShape.lineTo(14.9, 21.4);
  // Step inward to 25.0 mm Mini-PCIe edge-finger tab (world X=[-38.53,-13.53], inside M1 inner walls!)
  mpcieShape.lineTo(12.5, 21.4);
  mpcieShape.lineTo(12.5, 25.475);
  // Authentic asymmetric Mini-PCIe key notch matching M1 plastic key rib at world X=[-23.52,-22.43] => sx=[+2.40,+3.70]
  mpcieShape.lineTo(3.7, 25.475);
  mpcieShape.lineTo(3.7, 21.8);
  mpcieShape.lineTo(2.4, 21.8);
  mpcieShape.lineTo(2.4, 25.475);
  mpcieShape.lineTo(-12.5, 25.475);
  mpcieShape.lineTo(-12.5, 21.4);
  mpcieShape.lineTo(-14.9, 21.4);
  mpcieShape.closePath();

  // Punch real Ø2.70 mm mounting through-holes at (±12.10, -22.65) concentric with PCB M1-L / M1-R!
  for (const hx of [-12.1, 12.1]) {
    const hp = new THREE.Path();
    hp.absarc(hx, -22.65, 1.35, 0, Math.PI * 2, true);
    mpcieShape.holes.push(hp);
  }

  const mpcieGeo = new THREE.ExtrudeGeometry(mpcieShape, { depth: 0.90, bevelEnabled: false });
  mpcieGeo.rotateX(Math.PI / 2);
  mpcieGeo.translate(0, 0.45, 0);
  card4g.add(new THREE.Mesh(mpcieGeo, new THREE.MeshStandardMaterial({ color: 0x0f5132, roughness: 0.42, metalness: 0.12 })));

  // Split 18-pin + 8-pin ENIG gold edge-finger banks (avoiding the key notch at sx=[+2.4,+3.7])
  const fingerBank18 = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.96, 3.6), matGold);
  fingerBank18.position.set(-5.15, 0, 23.6);
  card4g.add(fingerBank18);
  const fingerBank8 = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.96, 3.6), matGold);
  fingerBank8.position.set(8.15, 0, 23.6);
  card4g.add(fingerBank8);

  // ENIG gold annular rings around the 2 concentric mounting through-holes on outer (-Y) face
  for (const hx of [-12.1, 12.1]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.35, 2.35, 24), matGold);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(hx, -0.46, -22.65);
    card4g.add(ring);
  }

  // Metallic RF shielding can on outer (-Y) face of 4G card (facing camera)
  const rfCan = new THREE.Mesh(new THREE.BoxGeometry(24.0, 1.8, 29.6), matSteel);
  rfCan.position.set(0, -1.35, 0.4);
  card4g.add(rfCan);

  // 2 miniature gold IPEX antenna jacks (MAIN & AUX) near -Z edge
  for (const ax of [-7.5, 7.5]) {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.05, 14), matGold);
    port.position.set(ax, -0.95, -18.2);
    card4g.add(port);
  }
  root.add(card4g);

  // Exact SIM_CARD2 (J3) cage: X=[0.10,12.51] (cx=6.31), Y=[-2.11,-0.82], Z=[-37.63,-23.95] (open mouth at -Z=-37.63)
  // Authentic Nano SIM (9.0 mm wide x 12.2 mm long x 0.58 mm thick, chamfered front corner) at (6.31, -1.52, -31.5)
  // Seated bounds: X=[1.81,10.81], Y=[-1.81,-1.23], Z=[-37.6,-25.4] — strictly inside cage X, Y, Z with zero clipping!
  const simCard = new THREE.Group();
  simCard.position.set(6.31, -1.52, -31.5);
  const simShape = new THREE.Shape();
  simShape.moveTo(-4.5, -6.1);
  simShape.lineTo(4.5, -6.1);
  simShape.lineTo(4.5, 4.1);
  simShape.lineTo(2.5, 6.1); // iconic Nano SIM 45° chamfered front corner
  simShape.lineTo(-4.5, 6.1);
  simShape.closePath();
  const simGeo = new THREE.ExtrudeGeometry(simShape, { depth: 0.56, bevelEnabled: false });
  simGeo.rotateX(Math.PI / 2);
  simGeo.translate(0, 0.28, 0);
  simCard.add(new THREE.Mesh(simGeo, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.34, metalness: 0.05 })));
  const simChip = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.60, 7.6), matGold);
  simChip.position.set(-0.3, 0, 0.4);
  simCard.add(simChip);
  root.add(simCard);

  // 6. Wi-Fi IPEX Snap Connector + Coaxial Pigtail (snaps vertically onto J10 at 24.85, 1.50, -36.52)
  const wifiPigtail = new THREE.Group();
  wifiPigtail.position.set(24.85, 2.1, -36.52);
  const ipexCap = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 1.5, 18), matGold);
  wifiPigtail.add(ipexCap);
  const ipexNeck = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 3.0), matGold);
  ipexNeck.position.set(0, 0.1, -2.0);
  wifiPigtail.add(ipexNeck);
  const coaxCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.1, -3.2),
    new THREE.Vector3(0.5, 1.2, -9.5),
    new THREE.Vector3(3.5, 2.8, -16.5),
    new THREE.Vector3(9.5, 3.8, -22.5),
  ]);
  wifiPigtail.add(new THREE.Mesh(new THREE.TubeGeometry(coaxCurve, 20, 0.62, 10, false), matCable));
  root.add(wifiPigtail);

  const wifiRing = new THREE.Mesh(
    new THREE.RingGeometry(2.6, 3.8, 32),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
  );
  wifiRing.rotation.x = -Math.PI / 2;
  wifiRing.position.set(24.85, 1.6, -36.52);
  root.add(wifiRing);

  // 7. CAN0 <-> CAN1 Loopback Jumper Wires on J4 (x=-50.74, y=4.29; CAN0_H=-23.7, CAN0_L=-19.9, CAN1_H=-16.1, CAN1_L=-12.3)
  const canLoop = new THREE.Group();
  const makeBusCurve = (zA, zB, outX, liftY, colorHex) => {
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.45, metalness: 0.05 });
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-49.8, 4.29, zA),
      new THREE.Vector3(-50.74 - outX * 0.65, 4.29 + liftY * 0.6, zA),
      new THREE.Vector3(-50.74 - outX, 4.29 + liftY, (zA + zB) * 0.5),
      new THREE.Vector3(-50.74 - outX * 0.65, 4.29 + liftY * 0.6, zB),
      new THREE.Vector3(-49.8, 4.29, zB),
    ]);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.68, 10, false), mat);
    // Tiny silver ferrule tips
    const g = new THREE.Group();
    g.add(mesh);
    for (const zEnd of [zA, zB]) {
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 2.2, 10), matSteel);
      tip.rotation.z = Math.PI / 2;
      tip.position.set(-50.8, 4.29, zEnd);
      g.add(tip);
    }
    return g;
  };
  canLoop.add(makeBusCurve(-23.95, -16.33, 13.5, 4.5, 0xf97316)); // CAN0_H <-> CAN1_H (Orange)
  canLoop.add(makeBusCurve(-20.14, -12.52, 9.5, 1.2, 0x0ea5e9));  // CAN0_L <-> CAN1_L (Sky Blue)
  root.add(canLoop);

  // 8. RS485-1 3-Wire Harness exiting J4 (485_B1=-8.71, 485_A1=-4.90, GND=+6.53)
  const rs485Wires = new THREE.Group();
  const makeBusLead = (zPin, colorHex, endZ) => {
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.46, metalness: 0.05 });
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-49.8, 4.29, zPin),
      new THREE.Vector3(-58.0, 4.4, zPin),
      new THREE.Vector3(-66.0, 3.8, (zPin + endZ) * 0.5),
      new THREE.Vector3(-75.0, 2.6, endZ),
    ]);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.72, 10, false), mat));
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.2, 10), matSteel);
    tip.rotation.z = Math.PI / 2;
    tip.position.set(-50.8, 4.29, zPin);
    g.add(tip);
    return g;
  };
  rs485Wires.add(makeBusLead(-8.71, 0xfacc15, -4.5)); // 485_B1 (Yellow)
  rs485Wires.add(makeBusLead(-4.90, 0xf97316, -2.5)); // 485_A1 (Orange)
  rs485Wires.add(makeBusLead(6.53, 0x1e293b, 0.5));   // GND (Black)
  root.add(rs485Wires);

  // 9. USB-A Flash Drive inserting into top slot of USB1 (-12.13, 12.32, 41.03)
  const usbFlash = new THREE.Group();
  usbFlash.position.set(-12.13, 12.32, 41.03);
  const uBlade = new THREE.Mesh(new THREE.BoxGeometry(11.8, 4.3, 11.5), matSteel);
  uBlade.position.set(0, 0, -4.5);
  usbFlash.add(uBlade);
  const uBodyShape = makeRoundedStadiumShape(THREE, 15.2, 6.8, 1.8);
  const uBodyGeo = new THREE.ExtrudeGeometry(uBodyShape, { depth: 24.0, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.3, bevelSegments: 2 });
  uBodyGeo.translate(0, 0, 1.4);
  usbFlash.add(new THREE.Mesh(uBodyGeo, new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.34, metalness: 0.65 })));
  const uRing = new THREE.Mesh(new THREE.BoxGeometry(15.6, 7.2, 1.4), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 }));
  uRing.position.set(0, 0, 2.4);
  usbFlash.add(uRing);
  root.add(usbFlash);

  // 10. High-Detail MicroSD / TF Card aligned strictly inside J6 silver roof (cx=-23.92, X=[-29.54,-18.29], Y_roof=2.29, Z=[-35.73,-30.28])
  const tfCard = new THREE.Group();
  tfCard.position.set(-23.92, 1.64, -38.05);

  // Authentic asymmetric stepped MicroSD 2D shape (width 10.50 mm strictly inside 11.25 mm J6 cage, length 15.0 mm)
  // Local z: +7.5 (front insertion edge) .. -7.5 (rear pull lip), x: -5.25 .. +5.25
  const tfShape = new THREE.Shape();
  tfShape.moveTo(-4.75, -7.5);
  tfShape.lineTo(4.75, -7.5);
  tfShape.quadraticCurveTo(5.25, -7.5, 5.25, -7.0);
  tfShape.lineTo(5.25, -1.3);
  // Iconic MicroSD stepped locking notch & narrower front section
  tfShape.lineTo(4.50, -0.5);
  tfShape.lineTo(4.50, 0.8);
  tfShape.lineTo(5.25, 1.5);
  tfShape.lineTo(5.25, 2.3);
  tfShape.lineTo(4.25, 3.3);
  tfShape.lineTo(4.25, 7.0);
  tfShape.quadraticCurveTo(4.25, 7.5, 3.75, 7.5);
  tfShape.lineTo(-4.75, 7.5);
  tfShape.quadraticCurveTo(-5.25, 7.5, -5.25, 7.0);
  tfShape.lineTo(-5.25, -7.0);
  tfShape.quadraticCurveTo(-5.25, -7.5, -4.75, -7.5);

  const tfGeo = new THREE.ExtrudeGeometry(tfShape, {
    depth: 0.64,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  tfGeo.rotateX(Math.PI / 2);
  tfGeo.translate(0, 0.32, 0);
  const tfMatDark = new THREE.MeshStandardMaterial({ color: 0x161a22, roughness: 0.38, metalness: 0.08 });
  tfCard.add(new THREE.Mesh(tfGeo, tfMatDark));

  // Raised beveled fingernail pull-lip ridge along rear edge (z = -7.5 .. -5.8)
  const lipShape = makeRoundedStadiumShape(THREE, 10.1, 1.5, 0.35);
  const lipGeo = new THREE.ExtrudeGeometry(lipShape, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
  lipGeo.rotateX(Math.PI / 2);
  lipGeo.translate(0, 0.62, -6.55);
  tfCard.add(new THREE.Mesh(lipGeo, tfMatDark));

  // Crisp 512x768 procedural printed MicroSDXC label texture on top (+Y) face
  // With rotation (-PI/2, 0, PI): canvas top = +Z (into J6), bottom = -Z (rear lip), left = +X (screen left from -Z)
  const tfCanvas = document.createElement('canvas');
  tfCanvas.width = 512;
  tfCanvas.height = 768;
  const tctx = tfCanvas.getContext('2d');
  // Upper dark titanium charcoal band (front half entering J6)
  tctx.fillStyle = '#1f2530';
  tctx.fillRect(0, 0, 512, 768);
  // Rich satin crimson-red lower band (rear half visible outside J6)
  const redGrad = tctx.createLinearGradient(0, 410, 512, 768);
  redGrad.addColorStop(0, '#dc2626');
  redGrad.addColorStop(1, '#991b1b');
  tctx.fillStyle = redGrad;
  tctx.fillRect(0, 412, 512, 356);
  // Fine silver-white separator accent line
  tctx.fillStyle = '#e2e8f0';
  tctx.fillRect(0, 406, 512, 7);

  // Upper charcoal band: 64GB microSDXC U3 A2 V30
  tctx.fillStyle = '#f8fafc';
  tctx.font = '900 92px "Segoe UI", Arial, sans-serif';
  tctx.textAlign = 'left';
  tctx.fillText('64GB', 46, 152);
  tctx.fillStyle = '#cbd5e1';
  tctx.font = '700 40px "Segoe UI", Arial, sans-serif';
  tctx.fillText('microSDXC  I', 46, 224);
  tctx.strokeStyle = '#f8fafc';
  tctx.lineWidth = 5;
  tctx.strokeRect(46, 276, 82, 66);
  tctx.fillStyle = '#f8fafc';
  tctx.font = '900 44px "Segoe UI", Arial, sans-serif';
  tctx.fillText('U3', 58, 325);
  tctx.fillText('A2', 156, 325);
  tctx.fillText('V30', 246, 325);

  // Lower crimson band: 100ASK Industrial PRO
  tctx.fillStyle = '#ffffff';
  tctx.font = '900 66px "Segoe UI", Arial, sans-serif';
  tctx.fillText('100ASK', 46, 536);
  tctx.fillStyle = 'rgba(255,255,255,0.9)';
  tctx.font = '700 36px "Segoe UI", Arial, sans-serif';
  tctx.fillText('Industrial PRO', 46, 608);

  const tfTex = new THREE.CanvasTexture(tfCanvas);
  tfTex.colorSpace = THREE.SRGBColorSpace;
  tfTex.anisotropy = 8;
  const tfLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6, 11.4),
    new THREE.MeshStandardMaterial({ map: tfTex, roughness: 0.34, metalness: 0.08 })
  );
  tfLabel.rotation.set(-Math.PI / 2, 0, Math.PI);
  tfLabel.position.set(-0.35, 0.42, 0.15);
  tfCard.add(tfLabel);

  // 8 gleaming ENIG gold MicroSD contact pads on the UNDERSIDE (-Y face, proving contacts face down!)
  for (let i = 0; i < 8; i++) {
    const px = -4.2 + i * 1.10;
    const padLen = i === 3 ? 3.5 : 2.9; // Pin 4 (VDD) is physically longer on real MicroSD cards
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, padLen), matGold);
    pad.position.set(px, -0.40, 5.2 + (padLen - 2.9) * 0.4);
    tfCard.add(pad);
  }
  root.add(tfCard);

  // 11. J5 Speaker Vertical Top-Entry 2-Pin White Plug (drops along -Y into J5 cavity at -32.05, 4.6, -13.57)
  const spkPlug = new THREE.Group();
  spkPlug.position.set(-32.05, 4.6, -13.57);
  const spkBody = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.4, 2.5), matWhitePlug);
  spkPlug.add(spkBody);
  // Subtle top lip collar on plug
  const spkCollar = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.9, 2.9), matWhitePlug);
  spkCollar.position.set(0, 1.85, 0);
  spkPlug.add(spkCollar);
  const spkRedCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.68, 2.2, 0),
    new THREE.Vector3(-0.9, 6.2, 0.2),
    new THREE.Vector3(-2.6, 10.6, 1.8),
    new THREE.Vector3(-5.8, 13.6, 4.2),
  ]);
  const spkBlkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.68, 2.2, 0),
    new THREE.Vector3(0.9, 6.0, 0.2),
    new THREE.Vector3(-0.8, 10.4, 1.8),
    new THREE.Vector3(-4.0, 13.4, 4.2),
  ]);
  spkPlug.add(new THREE.Mesh(new THREE.TubeGeometry(spkRedCurve, 18, 0.42, 8, false), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })));
  spkPlug.add(new THREE.Mesh(new THREE.TubeGeometry(spkBlkCurve, 18, 0.42, 8, false), matCable));
  root.add(spkPlug);

  // 12. Press Beacons (FEL1, AP_RST1, and KEY1 / KEY2 / KEY3)
  function makePressBeacon(colorHex, scale = 1.0) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6 * scale, 3.6 * scale, 32),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.2;
    g.add(ring);

    const arrowMat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.45, roughness: 0.3 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.9 * scale, 3.6 * scale, 16), arrowMat);
    cone.rotation.x = Math.PI;
    cone.position.y = 6.2 * scale;
    g.add(cone);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.75 * scale, 0.75 * scale, 3.6 * scale, 12), arrowMat);
    stem.position.y = 9.6 * scale;
    g.add(stem);
    return { group: g, ring, cone, stem, scale };
  }

  const felBeacon = makePressBeacon(0xf59e0b, 1.0);
  felBeacon.group.position.set(-8.3, 1.0, 15.54);
  root.add(felBeacon.group);

  const rstBeacon = makePressBeacon(0xef4444, 1.0);
  rstBeacon.group.position.set(-18.58, 1.0, 15.54);
  root.add(rstBeacon.group);

  // Side-pushing beacons pointing +X into KEY1 / KEY2 / KEY3 along left edge
  const keyBeacons = [
    { z: 21.26, color: 0x2563eb },
    { z: 28.03, color: 0x059669 },
    { z: 34.78, color: 0xd97706 },
  ].map(({ z, color }) => {
    const b = makePressBeacon(color, 0.78);
    b.group.position.set(-49.2, 3.4, z);
    b.group.rotation.z = -Math.PI / 2;
    root.add(b.group);
    return b;
  });

  // 13. Conformal 3.00 mm LED Emitters
  function makeGlowTexture(rgbStr) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 0.92)');
    g.addColorStop(0.24, `rgba(${rgbStr}, 0.78)`);
    g.addColorStop(0.55, `rgba(${rgbStr}, 0.24)`);
    g.addColorStop(1.0, `rgba(${rgbStr}, 0.0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeLedEmitter(x, y, lensHex, hotHex, glowRgb) {
    const g = new THREE.Group();
    g.position.set(x, y, 39.314);
    const shellMat = new THREE.MeshBasicMaterial({ color: lensHex, transparent: true, opacity: 0.94 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.55, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), shellMat);
    dome.rotation.x = Math.PI / 2;
    g.add(dome);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.80, 24, 1, true), shellMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.40;
    g.add(barrel);
    const die = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 12), new THREE.MeshBasicMaterial({ color: hotHex }));
    die.position.z = 0.92;
    g.add(die);
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(glowRgb),
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
      })
    );
    halo.position.z = 1.45;
    halo.scale.set(6.8, 6.8, 1);
    g.add(halo);
    g.visible = false;
    return g;
  }

  const ledLeftRed = makeLedEmitter(0.466, 13.530, 0xff2a20, 0xffe4df, '255, 48, 36');
  const ledRightRed = makeLedEmitter(5.164, 13.530, 0xff2a20, 0xffe4df, '255, 48, 36');
  const ledRightYellow = makeLedEmitter(5.164, 8.450, 0xffd01a, 0xfff8cf, '255, 208, 26');
  const ledRightGreen = makeLedEmitter(5.164, 3.369, 0x1ee85a, 0xdfffe8, '34, 232, 92');
  root.add(ledLeftRed, ledRightRed, ledRightYellow, ledRightGreen);

  return {
    root, splitter, usbTail, dcPlug, rj45, card4g, simCard, wifiPigtail, wifiRing,
    canLoop, rs485Wires, usbFlash, tfCard, spkPlug, felBeacon, rstBeacon, keyBeacons,
    ledLeftRed, ledRightRed, ledRightYellow, ledRightGreen,
  };
}

export function T153Step3DScene({ step = 'boot-uart' }) {
  const cfg = STEP_SCENES[step] || STEP_SCENES['boot-uart'];
  const [loaded, setLoaded] = useState(false);

  const cardRef = useRef(null);
  const mountRef = useRef(null);
  const pinRefs = useRef([]);
  const apiRef = useRef(null);

  const glbUrl = useBaseUrl('/models/omnigate-t153-parts.glb?v=2');
  const coreGlbUrl = useBaseUrl('/models/mcore-t153mx.glb?v=3');
  const splitterGlbUrl = useBaseUrl('/models/avaota-uart-splitter.glb?v=1');

  useEffect(() => {
    const container = mountRef.current;
    const cardEl = cardRef.current;
    if (!container || !cardEl || typeof window === 'undefined') return undefined;

    let disposed = false;
    let inView = true;
    let rafId = 0;
    let renderer = null;
    let controls = null;
    let resizeObs = null;
    let visObs = null;
    let themeObs = null;
    let pmrem = null;
    let envRT = null;
    let startTime = performance.now();

    async function init() {
      const [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
      ]);
      if (disposed || !container) return;

      const scene = new THREE.Scene();
      const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';
      const syncBg = () => {
        scene.background = new THREE.Color(isDark() ? 0x0f1722 : 0xf4f7fb);
      };
      syncBg();

      const w = container.clientWidth || 720;
      const h = container.clientHeight || 320;
      const camera = new THREE.PerspectiveCamera(34, w / h, 0.5, 900);
      camera.position.set(...cfg.cam.pos);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;

      const isBottomView = cfg.cam.pos[1] < 0;
      scene.add(new THREE.HemisphereLight(0xffffff, isBottomView ? 0x94a3b8 : 0x475569, isBottomView ? 1.15 : 0.72));
      const key = new THREE.DirectionalLight(0xffffff, 1.45);
      key.position.set(60, isBottomView ? -110 : 110, isBottomView ? -70 : 90);
      key.castShadow = !isBottomView;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -75;
      key.shadow.camera.right = 75;
      key.shadow.camera.top = 75;
      key.shadow.camera.bottom = -75;
      key.shadow.bias = -0.0005;
      scene.add(key);

      const fill = new THREE.DirectionalLight(0xdbeafe, isBottomView ? 0.95 : 0.65);
      fill.position.set(-70, isBottomView ? -60 : -40, isBottomView ? 60 : -60);
      scene.add(fill);

      const grid = new THREE.GridHelper(180, 18, 0x94a3b8, 0xcbd5e1);
      grid.position.y = cfg.cam.pos[1] < 0 ? 12.0 : -8.2;
      grid.material.opacity = 0.20;
      grid.material.transparent = true;
      scene.add(grid);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 26;
      controls.maxDistance = 220;
      controls.target.set(...cfg.cam.target);
      controls.update();

      const boardRoot = new THREE.Group();
      boardRoot.add(createBoardSubstrate(THREE));
      boardRoot.add(createCustomModules(THREE));
      const acc = createAccessories(THREE);
      boardRoot.add(acc.root);
      scene.add(boardRoot);

      let anim = null;
      controls.addEventListener('start', () => {
        anim = null;
      });
      apiRef.current = {
        resetCam() {
          anim = {
            t: 0,
            fromPos: camera.position.clone(),
            toPos: new THREE.Vector3(...cfg.cam.pos),
            fromTgt: controls.target.clone(),
            toTgt: new THREE.Vector3(...cfg.cam.target),
          };
        },
      };

      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const loader = new GLTFLoader();
      const needsSplitter = Boolean(cfg.state.splitter);
      const [partsProto, coreProto, splitterProto] = await Promise.all([
        loadGlbCached(loader, glbUrl),
        loadGlbCached(loader, coreGlbUrl),
        needsSplitter ? loadGlbCached(loader, splitterGlbUrl) : Promise.resolve(null),
      ]);
      if (disposed) return;

      const prepScene = (obj) => {
        obj.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            mats.forEach((m) => {
              if (m?.map) {
                m.map.anisotropy = maxAniso;
                m.map.needsUpdate = true;
              }
            });
          }
        });
        return obj;
      };

      boardRoot.add(prepScene(partsProto));

      const som = prepScene(coreProto);
      som.position.set(41.85 - 48.5, 0.8 + 0.8 + 0.04, 30.17 - 38.5);
      som.rotation.y = -Math.PI / 2;
      boardRoot.add(som);

      if (splitterProto) {
        acc.splitter.add(prepScene(splitterProto));
      }
      startTime = performance.now();
      setLoaded(true);

      resizeObs = new ResizeObserver((entries) => {
        if (disposed || !renderer) return;
        const r = entries[0]?.contentRect;
        if (!r || r.width < 10 || r.height < 10) return;
        camera.aspect = r.width / r.height;
        camera.updateProjectionMatrix();
        renderer.setSize(r.width, r.height, false);
      });
      resizeObs.observe(container);

      visObs = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: '120px' }
      );
      visObs.observe(cardEl);

      themeObs = new MutationObserver(syncBg);
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      const projVec = new THREE.Vector3();
      const slideK = (elapsed) => {
        const cyc = (elapsed * 0.001) % 2.8;
        return cyc < 1.1 ? 1 - Math.pow(1 - cyc / 1.1, 3) : 1.0;
      };
      const applyAxisSlide = (obj, modeStr, axis, baseVal, travel, elapsed) => {
        if (!modeStr || modeStr === 'hidden') {
          obj.visible = false;
          return;
        }
        obj.visible = true;
        obj.position[axis] = modeStr === 'insert' ? baseVal + (1 - slideK(elapsed)) * travel : baseVal;
      };

      const st = cfg.state;
      const tick = (now) => {
        if (disposed) return;
        rafId = requestAnimationFrame(tick);
        if (!inView) return;

        if (anim) {
          anim.t = Math.min(1, anim.t + 0.06);
          const e = 1 - Math.pow(1 - anim.t, 3);
          camera.position.lerpVectors(anim.fromPos, anim.toPos, e);
          controls.target.lerpVectors(anim.fromTgt, anim.toTgt, e);
          if (anim.t >= 1) anim = null;
        }
        controls.update();

        const elapsed = Math.max(0, now - startTime);
        applyAxisSlide(acc.splitter, st.splitter, 'z', 40.96, 14.0, elapsed);
        applyAxisSlide(acc.usbTail, st.usbTail, 'z', 60.71, 14.0, elapsed);
        applyAxisSlide(acc.dcPlug, st.dc, 'z', 40.0, 14.0, elapsed);
        applyAxisSlide(acc.rj45, st.rj45, 'z', 41.5, 14.0, elapsed);
        applyAxisSlide(acc.card4g, st.card4g, 'z', -12.75, -12.5, elapsed);
        applyAxisSlide(acc.simCard, st.simCard, 'z', -31.5, -10.0, elapsed);
        applyAxisSlide(acc.wifiPigtail, st.wifiPigtail, 'y', 2.1, 8.5, elapsed);
        applyAxisSlide(acc.usbFlash, st.usbFlash, 'z', 41.03, 14.0, elapsed);
        applyAxisSlide(acc.tfCard, st.tfCard, 'z', -38.05, -7.5, elapsed);
        applyAxisSlide(acc.spkPlug, st.spkPlug, 'y', 4.6, 8.5, elapsed);

        acc.canLoop.visible = Boolean(st.canLoop);
        acc.rs485Wires.visible = Boolean(st.rs485Wires);

        const pulse = 0.5 + 0.5 * Math.sin(now * 0.006);
        acc.wifiRing.visible = Boolean(st.wifiRing);
        if (st.wifiRing) {
          acc.wifiRing.scale.setScalar(0.9 + pulse * 0.28);
        }

        acc.felBeacon.group.visible = Boolean(st.fel);
        if (st.fel) {
          acc.felBeacon.ring.scale.setScalar(0.92 + pulse * 0.25);
          const drop = 1.6 * pulse;
          acc.felBeacon.cone.position.y = 5.4 + drop;
          acc.felBeacon.stem.position.y = 9.1 + drop;
        }
        acc.rstBeacon.group.visible = Boolean(st.rst);
        if (st.rst) {
          const p2 = 0.5 + 0.5 * Math.sin(now * 0.008 + 1.4);
          acc.rstBeacon.ring.scale.setScalar(0.92 + p2 * 0.25);
          acc.rstBeacon.cone.position.y = 5.4 + 1.8 * p2;
          acc.rstBeacon.stem.position.y = 9.1 + 1.8 * p2;
        }

        const keyPhase = Math.floor((now / 700) % 3);
        acc.keyBeacons.forEach((b, idx) => {
          b.group.visible = Boolean(st.keyBeacons);
          if (st.keyBeacons) {
            const active = idx === keyPhase;
            const kDrop = active ? 1.5 * pulse : 0.0;
            b.ring.scale.setScalar(active ? 1.0 + 0.22 * pulse : 0.85);
            b.cone.position.y = 4.8 + kDrop;
            b.stem.position.y = 7.6 + kDrop;
          }
        });

        acc.ledLeftRed.visible = Boolean(st.pwrLed);
        if (st.sysLed) {
          const ledPhase = Math.floor((now / 650) % 3);
          acc.ledRightRed.visible = ledPhase === 0;
          acc.ledRightYellow.visible = ledPhase === 1;
          acc.ledRightGreen.visible = ledPhase === 2;
        } else {
          acc.ledRightRed.visible = false;
          acc.ledRightYellow.visible = false;
          acc.ledRightGreen.visible = false;
        }

        renderer.render(scene, camera);

        const rect = container.getBoundingClientRect();
        const cw = rect.width || container.clientWidth || 720;
        const ch = rect.height || container.clientHeight || 320;
        for (let i = 0; i < cfg.pins.length; i++) {
          const el = pinRefs.current[i];
          const p = cfg.pins[i];
          if (!el || !p) continue;
          projVec.set(p.pos[0], p.pos[1], p.pos[2]).project(camera);
          if (projVec.z > 1) {
            el.style.opacity = '0';
          } else {
            const sx = (projVec.x * 0.5 + 0.5) * cw;
            const sy = (-projVec.y * 0.5 + 0.5) * ch;
            const halfW = (el.offsetWidth || 140) / 2 + 12;
            const clampedX = Math.max(halfW, Math.min(cw - halfW, sx));
            const clampedY = Math.max(36, Math.min(ch - 46, sy));
            el.style.opacity = '1';
            el.style.left = `${clampedX.toFixed(1)}px`;
            el.style.top = `${clampedY.toFixed(1)}px`;
          }
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    init();

    return () => {
      disposed = true;
      apiRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObs?.disconnect();
      visObs?.disconnect();
      themeObs?.disconnect();
      controls?.dispose();
      envRT?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
    };
  }, [glbUrl, coreGlbUrl, splitterGlbUrl, step]);

  return (
    <div ref={cardRef} className={styles.sceneCard} aria-label={cfg.aria}>
      <div className={styles.sceneStage}>
        <div ref={mountRef} className={styles.canvasHost} />

        <div className={styles.topTag}>
          <span>{cfg.badge}</span>
          <span className={styles.topTagPort}>{cfg.port}</span>
        </div>

        {loaded && (
          <div className={styles.pinLayer}>
            {cfg.pins.map((p, idx) => (
              <div
                key={`${step}-${idx}`}
                ref={(el) => {
                  pinRefs.current[idx] = el;
                }}
                className={styles.pinBadge}
              >
                <span className={styles.pinDot} style={{ background: p.color }} />
                <span>{p.label}</span>
              </div>
            ))}
          </div>
        )}

        {!loaded && (
          <div className={styles.overlay} role="status">
            <div className={styles.loaderBox}>
              <div className={styles.loaderTitle}>正在加载 3D 视图…</div>
              <div className={styles.progressTrack}>
                <div className={styles.progressBar} style={{ width: '65%' }} />
              </div>
            </div>
          </div>
        )}

        <div className={styles.stageControls}>
          <span className={styles.stageHint}>拖动旋转 / 滚轮缩放</span>
          <button
            type="button"
            className={styles.resetCamBtn}
            onClick={() => apiRef.current?.resetCam()}
          >
            复位视角
          </button>
        </div>
      </div>
    </div>
  );
}

export default T153Step3DScene;
