import React, { useEffect, useRef, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { createT527BoardSubstrate, createT527CustomModules } from '../T527Board3DViewer';
import styles from './styles.module.css';

// Module-level GLB ArrayBuffer cache (HTTP fetched once across all 3D scene cards on the page)
const glbBufCache = new Map();
function fetchGlbBuffer(url) {
  if (!glbBufCache.has(url)) {
    glbBufCache.set(
      url,
      fetch(url).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
        return res.arrayBuffer();
      }),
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

// Exact Avaota-A1 v1.7 3D coordinates (Board centered: X in [-50..+50], Z in [-37.5..+37.5], topY=+0.8)
const STEP_SCENES = {
  'boot-uart': {
    badge: '3D 演示',
    port: 'USB3 (OTG) · 串口分线器 / H1 排针',
    aria: '插入 USB-C 串口分线器到顶部 USB3 OTG 口 3D 演示',
    cam: { pos: [52, 46, -112], target: [24, 4.0, -40] },
    state: { splitter: 'insert' },
    pins: [
      { label: 'USB3 · 白座朝上插入分线器', pos: [35.65, 19.0, -54], color: '#0284c7' },
      { label: '或直连 H1 Pin 6 / 8 / 10', pos: [-24.0, 18.0, -34.5], color: '#059669' },
    ],
  },
  'boot-power': {
    badge: '3D 演示',
    port: 'DC1 · 12V@2A 主供电',
    aria: '接入前侧 DC1 12V 电源适配器 3D 演示',
    cam: { pos: [-54, 34, 96], target: [-28, 5.5, 22] },
    state: { dc: 'insert', pwrLed: true },
    pins: [
      { label: 'DC1 · 接入 12V@2A 电源适配器', pos: [-36.2, 12.5, 38.0], color: '#dc2626' },
      { label: 'LED1 · PWR 电源灯常亮', pos: [-32.71, 6.5, -13.14], color: '#10b981' },
    ],
  },
  'boot-ready': {
    badge: '3D 演示',
    port: 'LED2–5 彩灯 + 1.14" IPS 屏',
    aria: '系统启动就绪：RGB 彩灯与板载 1.14 英寸彩屏 3D 演示',
    cam: { pos: [12, 68, 92], target: [4, 4.0, 4] },
    state: { dc: 'seated', pwrLed: true, rgbLeds: true, tftGlow: true },
    pins: [
      { label: 'LED2–5 · 4× WS2812B (PH19)', pos: [-46.46, 9.5, 24.3], color: '#ec4899' },
      { label: 'TFT1 · 1.14" IPS 状态屏', pos: [40.8, 8.5, -7.9], color: '#0284c7' },
    ],
  },
  'boot-adb': {
    badge: '3D 演示',
    port: 'USB3 / 分线器 USB-C 口',
    aria: '通过顶部 Type-C 口连接主机 ADB 调试 3D 演示',
    cam: { pos: [46, 36, -108], target: [34, 4.5, -48] },
    state: { splitter: 'seated', usbTail: 'insert', dc: 'seated', pwrLed: true },
    pins: [
      { label: '白色 3-Pin 座朝上 · 底面尾部 USB-C 接电脑 ADB / FEL', pos: [35.65, 12.0, -62.0], color: '#0284c7' },
    ],
  },
  'flash-cable': {
    badge: '3D 演示',
    port: 'USB3 (OTG) · 烧录数据线',
    aria: '连接 USB-C 数据线到顶部 USB3 OTG 口 3D 演示',
    cam: { pos: [48, 36, -104], target: [34, 4.5, -44] },
    state: { usbDirect: 'insert' },
    pins: [
      { label: 'USB3 (OTG) · 连接电脑 USB 口', pos: [35.65, 10.5, -46.0], color: '#0284c7' },
    ],
  },
  'flash-fel': {
    badge: '3D 演示',
    port: 'FEL1 + DC1 / RESET1',
    aria: '按住 FEL 键并通电或短按 RESET 进入全志刷机模式 3D 演示',
    cam: { pos: [-54, 62, 62], target: [-24, 4.0, 6] },
    state: { usbDirect: 'seated', dc: 'insert', pwrLed: true, fel: true, rst: true },
    pins: [
      { label: '① 按住下方 FEL 键不松', pos: [-22.42, 11.5, 2.91], color: '#d97706' },
      { label: '② 接 DC1 12V（或短按中间 RESET）', pos: [-36.2, 12.5, 36.0], color: '#dc2626' },
    ],
  },
  'periph-eth': {
    badge: '3D 演示',
    port: 'RJ1 (ETH0) / RJ2 (ETH1)',
    aria: '前侧双千兆以太网口插网线 3D 演示',
    cam: { pos: [52, 32, 92], target: [26, 7.5, 46] },
    state: { rj45: 'insert', pwrLed: true },
    pins: [
      { label: 'RJ1 · ETH0 (GMAC0)', pos: [12.0, 22.0, 34.0], color: '#059669' },
      { label: 'RJ2 · ETH1 (GMAC1)', pos: [40.0, 17.5, 42.0], color: '#0284c7' },
    ],
  },
  'periph-wifi': {
    badge: '3D 演示',
    port: 'RF1 IPEX 天线座 + U9 AW869C',
    aria: '左上角 IPEX 外接天线扣紧安装 3D 演示',
    cam: { pos: [-62, 42, -74], target: [-32, 3.5, -24] },
    state: { wifiPigtail: 'insert', wifiRing: true },
    pins: [
      { label: 'RF1 · 垂直向下扣紧 IPEX 天线', pos: [-40.86, 11.5, -26.66], color: '#d97706' },
      { label: 'U9 · AW869C Wi-Fi 6 / BT 5.4', pos: [-28.46, 6.5, -23.03], color: '#0f766e' },
    ],
  },
  'periph-can': {
    badge: '3D 演示',
    port: 'CN3 · 2-Pin 1.25mm 立贴 CAN 接口',
    aria: '右侧边缘 CN3 立贴 CAN 接口从上往下垂直插线 3D 演示',
    cam: { pos: [92, 42, 44], target: [46, 7.5, 16] },
    state: { canPlug: 'insert' },
    pins: [
      { label: 'CN3 · 垂直插入 CAN（Pin 1 CANH / Pin 2 CANL）', pos: [47.56, 20.5, 14.97], color: '#ea580c' },
    ],
  },
  'periph-display': {
    badge: '3D 演示',
    port: 'HDMI 2.0 (左) + DP (右) + 1.14" 屏',
    aria: '前侧 HDMI 2.0 与 DisplayPort 接线与板载 1.14 英寸彩屏 3D 演示',
    cam: { pos: [-22, 38, 106], target: [8, 8.5, 22] },
    state: { hdmiPlug: 'insert', tftGlow: true },
    pins: [
      { label: 'USB1 · HDMI 2.0 (4K@60 · 左)', pos: [-13.5, 21.0, 44.0], color: '#0284c7' },
      { label: 'U15 · DisplayPort (2.5K@60 · 右)', pos: [8.5, 28.5, 34.0], color: '#7c3aed' },
      { label: 'TFT1 · 板载 1.14" IPS', pos: [41.5, 13.5, -8.0], color: '#059669' },
    ],
  },
  'periph-usb-host': {
    badge: '3D 演示',
    port: 'USB2 · 双层 USB 3.0 / 2.0',
    aria: '前侧双层 USB-A Host 口插 U 盘 3D 演示',
    cam: { pos: [-40, 32, 98], target: [-20, 12.5, 45] },
    state: { usbFlash: 'insert', pwrLed: true },
    pins: [
      { label: 'USB2 · 双层 Type-A（USB 3.0 + USB 2.0）', pos: [-20.95, 22.0, 41.0], color: '#0f766e' },
    ],
  },
  'periph-tf': {
    badge: '3D 演示',
    port: '背面 SIM1 · MicroSD / TF 卡座',
    aria: '开发板背面 SIM1 TF 卡插入 3D 演示',
    cam: { pos: [64, -66, -52], target: [45, -1.8, -21] },
    state: { tfCard: 'insert' },
    pins: [
      { label: '背面 SIM1 · 插入 TF 卡（金手指朝向 PCB）', pos: [37.0, -9.5, -12.0], color: '#059669' },
    ],
  },
  'periph-audio-led': {
    badge: '3D 演示',
    port: 'CN2 3.5mm + WS2812B + CGQ1 IR',
    aria: '顶部 3.5mm 音频口、左侧 RGB 彩灯与右侧红外接收器 3D 演示',
    cam: { pos: [38, 62, -92], target: [8, 4.0, -4] },
    state: { audioPlug: 'insert', rgbLeds: true, irBeacon: true },
    pins: [
      { label: 'CN2 · 3.5mm 耳机与麦克风', pos: [22.26, 11.5, -42.0], color: '#0284c7' },
      { label: 'LED2–5 · 4× WS2812B', pos: [-46.46, 9.0, 24.3], color: '#ec4899' },
      { label: 'CGQ1 · 38 kHz 红外接收', pos: [46.85, 9.5, 23.84], color: '#d97706' },
    ],
  },
};

function createAccessories(THREE) {
  const root = new THREE.Group();
  const matSteel = new THREE.MeshStandardMaterial({ color: 0xd1d8e0, roughness: 0.24, metalness: 0.9 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.25, metalness: 0.9 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x1e242d, roughness: 0.44, metalness: 0.12 });
  const matCable = new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.68, metalness: 0.05 });
  const matWhite = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.36, metalness: 0.04 });
  const matBlue = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.38, metalness: 0.1 });

  // 1. AvaotaUART Splitter (mounted on top-edge USB3 slot center X=35.65, Y=2.45, front lip Z=-38.65)
  const splitter = new THREE.Group();
  splitter.position.set(35.65, 2.45, -37.95);
  splitter.rotation.set(0, Math.PI, 0);
  root.add(splitter);

  function makeStadiumShape(w, h) {
    const s = new THREE.Shape();
    const r = Math.min(w, h) / 2;
    const straight = Math.max(0.01, (w - 2 * r) / 2);
    s.absarc(straight, 0, r, -Math.PI / 2, Math.PI / 2, false);
    s.absarc(-straight, 0, r, Math.PI / 2, (Math.PI * 3) / 2, false);
    s.closePath();
    return s;
  }

  // Shared PBR materials & textures for Studio-grade USB Type-C plug + braided cable
  const matTypeCSteel = new THREE.MeshStandardMaterial({
    color: 0xdde3eb,
    roughness: 0.18,
    metalness: 0.94,
  });
  const matTypeCTrim = new THREE.MeshStandardMaterial({
    color: 0xb8c4d4,
    roughness: 0.24,
    metalness: 0.88,
  });
  const matTypeCHood = new THREE.MeshPhysicalMaterial({
    color: 0x262e3a,
    roughness: 0.34,
    metalness: 0.38,
    clearcoat: 0.32,
    clearcoatRoughness: 0.28,
  });
  const matTypeCBoot = new THREE.MeshStandardMaterial({
    color: 0x161b23,
    roughness: 0.62,
    metalness: 0.06,
  });
  const matTypeCInner = new THREE.MeshStandardMaterial({
    color: 0x0f141c,
    roughness: 0.72,
    metalness: 0.1,
  });

  // Subtle woven braided-nylon jacket texture for realistic USB-C data cable
  let matTypeCCable = new THREE.MeshPhysicalMaterial({
    color: 0x1a202c,
    roughness: 0.56,
    metalness: 0.08,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
  });
  let usbCIconTex = null;
  if (typeof document !== 'undefined') {
    const bc = document.createElement('canvas');
    bc.width = 128;
    bc.height = 128;
    const bctx = bc.getContext('2d');
    if (bctx) {
      bctx.fillStyle = '#181e28';
      bctx.fillRect(0, 0, 128, 128);
      bctx.strokeStyle = '#2d3748';
      bctx.lineWidth = 4;
      for (let i = -128; i < 256; i += 14) {
        bctx.beginPath();
        bctx.moveTo(i, 0);
        bctx.lineTo(i + 128, 128);
        bctx.stroke();
        bctx.beginPath();
        bctx.moveTo(i + 128, 0);
        bctx.lineTo(i, 128);
        bctx.stroke();
      }
      bctx.strokeStyle = 'rgba(255,255,255,0.06)';
      bctx.lineWidth = 1.5;
      for (let i = -128; i < 256; i += 14) {
        bctx.beginPath();
        bctx.moveTo(i + 3, 0);
        bctx.lineTo(i + 131, 128);
        bctx.stroke();
      }
    }
    const braidTex = new THREE.CanvasTexture(bc);
    braidTex.wrapS = THREE.RepeatWrapping;
    braidTex.wrapT = THREE.RepeatWrapping;
    braidTex.repeat.set(20, 3);
    braidTex.colorSpace = THREE.SRGBColorSpace;
    braidTex.anisotropy = 8;
    matTypeCCable = new THREE.MeshStandardMaterial({
      map: braidTex,
      roughness: 0.64,
      metalness: 0.06,
    });

    // Crisp laser-etched USB trident symbol for top & bottom faces of Type-C plug shell
    const ic = document.createElement('canvas');
    ic.width = 256;
    ic.height = 256;
    const ictx = ic.getContext('2d');
    if (ictx) {
      ictx.clearRect(0, 0, 256, 256);
      ictx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
      ictx.fillStyle = 'rgba(226, 232, 240, 0.72)';
      ictx.lineWidth = 10;
      ictx.lineCap = 'round';
      ictx.lineJoin = 'round';
      // Center stem (bottom circle -> top arrowhead)
      ictx.beginPath();
      ictx.arc(128, 206, 16, 0, Math.PI * 2);
      ictx.fill();
      ictx.beginPath();
      ictx.moveTo(128, 192);
      ictx.lineTo(128, 56);
      ictx.stroke();
      // Top arrow triangle
      ictx.beginPath();
      ictx.moveTo(128, 32);
      ictx.lineTo(110, 62);
      ictx.lineTo(146, 62);
      ictx.closePath();
      ictx.fill();
      // Left branch -> circle
      ictx.beginPath();
      ictx.moveTo(128, 160);
      ictx.quadraticCurveTo(84, 146, 84, 114);
      ictx.lineTo(84, 96);
      ictx.stroke();
      ictx.beginPath();
      ictx.arc(84, 86, 12, 0, Math.PI * 2);
      ictx.fill();
      // Right branch -> square
      ictx.beginPath();
      ictx.moveTo(128, 138);
      ictx.quadraticCurveTo(172, 124, 172, 92);
      ictx.lineTo(172, 78);
      ictx.stroke();
      ictx.fillRect(160, 58, 24, 24);
    }
    usbCIconTex = new THREE.CanvasTexture(ic);
    usbCIconTex.colorSpace = THREE.SRGBColorSpace;
    usbCIconTex.anisotropy = 8;
  }

  // Reusable Type-C extruded geometries (exact slim USB-IF Type-C stadium profile, clears splitter UART wires)
  const usbcTipOuter = makeStadiumShape(8.05, 2.26);
  const usbcTipInner = makeStadiumShape(7.35, 1.56);
  usbcTipOuter.holes.push(usbcTipInner);
  const usbcTipGeo = new THREE.ExtrudeGeometry(usbcTipOuter, {
    depth: 6.55,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.06,
    bevelSegments: 3,
    curveSegments: 16,
  });
  const usbcCavityBackGeo = new THREE.ExtrudeGeometry(makeStadiumShape(7.3, 1.52), {
    depth: 0.9,
    bevelEnabled: false,
    curveSegments: 12,
  });
  const usbcStepCollarGeo = new THREE.ExtrudeGeometry(makeStadiumShape(8.7, 3.1), {
    depth: 1.45,
    bevelEnabled: true,
    bevelThickness: 0.24,
    bevelSize: 0.25,
    bevelSegments: 4,
    curveSegments: 16,
  });
  const usbcTrimRingGeo = new THREE.ExtrudeGeometry(makeStadiumShape(9.4, 3.7), {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.22,
    bevelSegments: 3,
    curveSegments: 16,
  });
  const usbcHoodGeo = new THREE.ExtrudeGeometry(makeStadiumShape(9.5, 3.6), {
    depth: 10.6,
    bevelEnabled: true,
    bevelThickness: 0.72,
    bevelSize: 0.55,
    bevelSegments: 6,
    curveSegments: 18,
  });
  const usbcRearCapGeo = new THREE.ExtrudeGeometry(makeStadiumShape(7.4, 3.0), {
    depth: 1.35,
    bevelEnabled: true,
    bevelThickness: 0.4,
    bevelSize: 0.35,
    bevelSegments: 4,
    curveSegments: 14,
  });

  // 2. Studio-grade USB Type-C cable plug (used for both splitter tail & direct USB3)
  function makeUsbCPlug() {
    const g = new THREE.Group();

    // 2a. Hollow seamless stadium-profile stainless USB-C male shell (z = 0 .. +6.7)
    const tip = new THREE.Mesh(usbcTipGeo, matTypeCSteel);
    tip.position.z = 0.0;
    g.add(tip);

    // Recessed dark cavity backing + subtle gold contact strip inside hollow shell
    const cavityBack = new THREE.Mesh(usbcCavityBackGeo, matTypeCInner);
    cavityBack.position.z = 0.3;
    g.add(cavityBack);
    const contactStrip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 2.8), matGold);
    contactStrip.position.set(0, 0, 2.2);
    g.add(contactStrip);

    // Subtle retention latch indents on top & bottom of stainless shell
    [-2.05, 2.05].forEach((ix) => {
      [1.18, -1.18].forEach((iy) => {
        const dimple = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.85), matTypeCBoot);
        dimple.position.set(ix, iy, 3.6);
        g.add(dimple);
      });
    });

    // 2b. Stepped dark elastomer front collar & chamfered brushed-aluminum trim ring (z = -2.3 .. 0.0)
    const stepCollar = new THREE.Mesh(usbcStepCollarGeo, matTypeCBoot);
    stepCollar.position.z = -1.7;
    g.add(stepCollar);

    const trimRing = new THREE.Mesh(usbcTrimRingGeo, matTypeCTrim);
    trimRing.position.z = -2.35;
    g.add(trimRing);

    // 2c. Contoured pill-profile anodized charcoal aluminum/PC hood (z = -13.6 .. -2.4, outer ~10.6 x 4.7 mm)
    const hood = new THREE.Mesh(usbcHoodGeo, matTypeCHood);
    hood.position.z = -13.3;
    g.add(hood);

    // Crisp laser-etched USB trident symbol on top (+Y) & bottom (-Y) faces (reversible Type-C!)
    if (usbCIconTex) {
      const iconMat = new THREE.MeshStandardMaterial({
        map: usbCIconTex,
        transparent: true,
        roughness: 0.4,
        metalness: 0.3,
        depthWrite: false,
      });
      const topIcon = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), iconMat);
      topIcon.rotation.set(-Math.PI / 2, 0, Math.PI);
      topIcon.position.set(0, 2.38, -7.6);
      g.add(topIcon);

      const botIcon = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), iconMat);
      botIcon.rotation.set(Math.PI / 2, 0, 0);
      botIcon.position.set(0, -2.38, -7.6);
      g.add(botIcon);
    }

    // Fine anti-slip tactile grip ribs near rear of hood
    for (let r = 0; r < 3; r += 1) {
      const rz = -11.7 + r * 1.02;
      [2.36, -2.36].forEach((ry) => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 0.4), matTypeCBoot);
        rib.position.set(0, ry, rz);
        g.add(rib);
      });
    }

    // Rear transition shoulder cap (z = -15.1 .. -13.3)
    const rearCap = new THREE.Mesh(usbcRearCapGeo, matTypeCBoot);
    rearCap.position.z = -14.95;
    g.add(rearCap);

    // 2d. Tapered 4-ring flexible strain-relief sleeve (z = -22.2 .. -14.8)
    const srCore = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.56, 7.4, 24), matTypeCBoot);
    srCore.rotation.x = Math.PI / 2;
    srCore.position.z = -18.5;
    g.add(srCore);

    for (let k = 0; k < 4; k += 1) {
      const t = k / 3;
      const rad = 2.06 - t * 0.38;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.24, 12, 24), matTypeCHood);
      ring.position.z = -15.65 - k * 1.6;
      g.add(ring);
    }

    // 2e. High-segment braided USB-C cable exiting collinearly along -Z then curving naturally away
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -21.8),
      new THREE.Vector3(0, 0, -27.5),
      new THREE.Vector3(-1.8, -0.35, -34.5),
      new THREE.Vector3(-6.8, -1.1, -43.0),
      new THREE.Vector3(-14.5, -2.2, -52.0),
      new THREE.Vector3(-23.5, -3.5, -60.5),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 52, 1.6, 20, false), matTypeCCable));

    // Rounded end-cap on cable tip so grazing angles never reveal a hollow tube
    const endCap = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 12), matTypeCBoot);
    endCap.position.set(-23.5, -3.5, -60.5);
    g.add(endCap);

    return g;
  }
  // Splitter rotated Z=-90deg puts white 3-Pin UART socket UP (+Y) and tail female USB-C cavity DOWN at world Y = 2.45 - 2.38 = 0.07, lip Z = -57.70
  const usbTail = makeUsbCPlug();
  usbTail.position.set(35.65, 0.07, -58.3);
  root.add(usbTail);

  // Direct USB-C into board USB3 (Y=2.45, front lip Z=-38.65)
  const usbDirect = makeUsbCPlug();
  usbDirect.position.set(35.65, 2.45, -39.2);
  root.add(usbDirect);

  // 3. DC 12V Barrel Plug (DC1 exact circular bore & center pin: X=-36.20, Y=4.30, front face Z=+37.50)
  const dcPlug = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 8.6, 24), matSteel);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -4.3;
  dcPlug.add(barrel);
  const dcBody = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.3, 14.0, 24), matDark);
  dcBody.rotation.x = Math.PI / 2;
  dcBody.position.z = 7.0;
  dcPlug.add(dcBody);
  const dcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 14),
    new THREE.Vector3(-4, -0.5, 24),
    new THREE.Vector3(-12, -1.5, 34),
  ]);
  dcPlug.add(new THREE.Mesh(new THREE.TubeGeometry(dcCurve, 16, 1.85, 12, false), matCable));
  dcPlug.position.set(-36.2, 4.3, 38.2);
  root.add(dcPlug);

  // 4. Studio-grade Cat6 RJ45 Plugs (RJ1 X=17.17, RJ2 X=35.45, cavity center Y=8.9, front face Z=+42.12)
  // HR911130A has 8 gold pins on TOP (+Y) and locking clip notch on BOTTOM (-Y).
  const rj45Group = new THREE.Group();
  const matCrystal = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    transparent: true,
    opacity: 0.46,
    roughness: 0.08,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });
  const matCrystalSolid = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.72,
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 0.85,
  });
  const matGoldPin = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.18,
    metalness: 0.94,
  });
  const t568bColors = [0xfdba74, 0xea580c, 0x86efac, 0x2563eb, 0x93c5fd, 0x16a34a, 0xd6b89c, 0x78350f];
  const t568bMats = t568bColors.map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.52, metalness: 0.04 }),
  );

  function makeRoundedRectShape(w, h, r) {
    const s = new THREE.Shape();
    const hw = w / 2;
    const hh = h / 2;
    const rr = Math.min(r, hw - 0.05, hh - 0.05);
    s.moveTo(-hw + rr, -hh);
    s.lineTo(hw - rr, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + rr);
    s.lineTo(hw, hh - rr);
    s.quadraticCurveTo(hw, hh, hw - rr, hh);
    s.lineTo(-hw + rr, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - rr);
    s.lineTo(-hw, -hh + rr);
    s.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
    return s;
  }

  const bootShellGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(10.0, 6.4, 1.8), {
    depth: 10.6,
    bevelEnabled: true,
    bevelThickness: 1.15,
    bevelSize: 0.85,
    bevelSegments: 5,
    curveSegments: 10,
  });
  const bootCollarGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(9.4, 6.0, 1.5), {
    depth: 1.8,
    bevelEnabled: true,
    bevelThickness: 0.45,
    bevelSize: 0.45,
    bevelSegments: 4,
    curveSegments: 8,
  });
  const crystalBodyGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(10.6, 5.8, 0.7), {
    depth: 11.4,
    bevelEnabled: true,
    bevelThickness: 0.35,
    bevelSize: 0.25,
    bevelSegments: 3,
    curveSegments: 6,
  });

  [
    { rx: 17.17, bootHex: 0x0f766e, jacketHex: 0x115e59, gripHex: 0x0a4845, dir: -1 },
    { rx: 35.45, bootHex: 0x1d4ed8, jacketHex: 0x1e40af, gripHex: 0x173188, dir: 1 },
  ].forEach(({ rx, bootHex, jacketHex, gripHex, dir }) => {
    const plug = new THREE.Group();
    const matBoot = new THREE.MeshPhysicalMaterial({
      color: bootHex,
      roughness: 0.38,
      metalness: 0.05,
      clearcoat: 0.28,
      clearcoatRoughness: 0.35,
    });
    const matGrip = new THREE.MeshStandardMaterial({
      color: gripHex,
      roughness: 0.58,
      metalness: 0.04,
    });
    const matJacket = new THREE.MeshPhysicalMaterial({
      color: jacketHex,
      roughness: 0.44,
      metalness: 0.04,
      clearcoat: 0.2,
      clearcoatRoughness: 0.4,
    });

    // 1. Clear polycarbonate crystal RJ45 housing (z = -11.4 .. 0)
    const crystal = new THREE.Mesh(crystalBodyGeo, matCrystal);
    crystal.position.z = -11.4;
    plug.add(crystal);

    // Inner rear wire-guide insert block (gives refractive depth inside clear crystal)
    const wireGuide = new THREE.Mesh(new THREE.BoxGeometry(9.2, 4.4, 4.0), matCrystalSolid);
    wireGuide.position.set(0, -0.1, -2.5);
    plug.add(wireGuide);

    // 2. 8 gold-plated brass contact blades on TOP (+Y) + dielectric divider fins
    for (let i = 0; i < 8; i += 1) {
      const px = -3.57 + i * 1.02;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 5.4), matGoldPin);
      blade.position.set(px, 2.95, -8.3);
      plug.add(blade);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 10.6, 10), t568bMats[i]);
      wire.rotation.x = Math.PI / 2;
      wire.position.set(px, 0.15, -5.2);
      plug.add(wire);
    }

    // 3. Bottom locking clip / spring latch (slots into HR911130A's bottom T-notch)
    const latchArm = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.72, 11.4), matCrystalSolid);
    latchArm.position.set(0, -3.55, -4.4);
    latchArm.rotation.x = 0.11;
    plug.add(latchArm);
    const latchStep = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.85, 2.2), matCrystalSolid);
    latchStep.position.set(0, -3.55, -5.8);
    plug.add(latchStep);

    // 4. Front molded collar & contoured snagless ergonomic boot (z = 0.2 .. 13.8)
    const collar = new THREE.Mesh(bootCollarGeo, matGrip);
    collar.position.z = 0.2;
    plug.add(collar);

    const boot = new THREE.Mesh(bootShellGeo, matBoot);
    boot.position.z = 2.0;
    plug.add(boot);

    // Snagless bottom lip arching over the rear of the locking clip
    const snagHood = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.35, 4.6), matBoot);
    snagHood.position.set(0, -3.65, 2.4);
    snagHood.rotation.x = -0.18;
    plug.add(snagHood);

    // 3 recessed tactile finger-grip ridges on top & bottom of boot
    for (let g = 0; g < 3; g += 1) {
      const gz = 5.4 + g * 2.1;
      const topRidge = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.35, 0.85), matGrip);
      topRidge.position.set(0, 4.02, gz);
      plug.add(topRidge);
      const botRidge = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.35, 0.85), matGrip);
      botRidge.position.set(0, -4.02, gz);
      plug.add(botRidge);
    }

    // 5. Tapered 5-ring flexible strain-relief tail (z = 13.6 .. 25.4)
    const tailCore = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 3.65, 11.6, 24), matGrip);
    tailCore.rotation.x = Math.PI / 2;
    tailCore.position.z = 19.2;
    plug.add(tailCore);

    for (let r = 0; r < 5; r += 1) {
      const t = r / 4;
      const rz = 14.8 + r * 2.15;
      const rad = 3.72 - t * 0.72;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.42, 12, 24), matBoot);
      ring.position.z = rz;
      plug.add(ring);
    }

    // 6. Smooth high-segment Cat6 PVC jacket cable curving naturally away
    const cCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 24.4),
      new THREE.Vector3(0, -0.1, 31.5),
      new THREE.Vector3(dir * 3.8, -1.0, 41.0),
      new THREE.Vector3(dir * 10.5, -2.5, 53.0),
    ]);
    plug.add(new THREE.Mesh(new THREE.TubeGeometry(cCurve, 36, 2.65, 20, false), matJacket));

    plug.position.set(rx, 8.9, 43.2);
    rj45Group.add(plug);
  });
  root.add(rj45Group);

  // 5. Wi-Fi IPEX Antenna Pigtail (RF1 exact gold coaxial ring: X=-41.51, Y_top=2.07, Z=-26.67)
  const wifiPigtail = new THREE.Group();
  const ipexCap = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 1.4, 16), matGold);
  ipexCap.position.y = 0.7;
  wifiPigtail.add(ipexCap);
  const coaxCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.0, 0),
    new THREE.Vector3(-4, 1.4, -5),
    new THREE.Vector3(-12, 1.9, -14),
    new THREE.Vector3(-18, 2.4, -26),
  ]);
  wifiPigtail.add(new THREE.Mesh(new THREE.TubeGeometry(coaxCurve, 18, 0.65, 8, false), matCable));
  wifiPigtail.position.set(-41.51, 2.05, -26.67);
  root.add(wifiPigtail);

  const wifiRing = new THREE.Mesh(
    new THREE.RingGeometry(6.8, 8.2, 32),
    new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
  );
  wifiRing.rotation.x = -Math.PI / 2;
  wifiRing.position.set(-28.46, 2.6, -23.03);
  root.add(wifiRing);

  // 6. Vertical Top-Entry CAN 2-Pin MX1.25 Plug (CN3 0533980271 vertical shroud inner cavity: X=47.56, rim Y=5.52, Z=14.97)
  const canPlug = new THREE.Group();
  const matNylon = new THREE.MeshPhysicalMaterial({
    color: 0xf7f4ec,
    roughness: 0.34,
    metalness: 0.02,
    clearcoat: 0.12,
  });
  const matNylonDark = new THREE.MeshStandardMaterial({ color: 0xded9cb, roughness: 0.45, metalness: 0.02 });
  const matCanH = new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.42, metalness: 0.04, clearcoat: 0.16 });
  const matCanL = new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, roughness: 0.42, metalness: 0.04, clearcoat: 0.16 });

  // Lower mating skirt sliding straight DOWN inside CN3 shroud (2.37 x 3.06 mm inner cavity -> 2.18 x 2.86 mm)
  const canSkirt = new THREE.Mesh(new THREE.BoxGeometry(2.18, 3.35, 2.86), matNylon);
  canSkirt.position.y = -1.65;
  canPlug.add(canSkirt);

  // Upper molded MX1.25 housing resting flush on CN3 rim (Y=5.52 -> local y=0..3.9)
  const canUpper = new THREE.Mesh(new THREE.BoxGeometry(2.78, 3.9, 3.68), matNylon);
  canUpper.position.y = 1.95;
  canPlug.add(canUpper);

  // Polarity friction rib + side grip flanges + 2 visible crimped metal terminal windows
  const canRib = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.1, 1.45), matNylonDark);
  canRib.position.set(1.48, 1.85, 0);
  canPlug.add(canRib);
  [-1.92, 1.92].forEach((fz) => {
    const flange = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 0.36), matNylonDark);
    flange.position.set(0, 3.15, fz);
    canPlug.add(flange);
  });
  [-0.625, 0.625].forEach((pz) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.35, 0.72), matSteel);
    win.position.set(1.28, 1.7, pz);
    canPlug.add(win);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.7, 12), matNylonDark);
    collar.position.set(0, 4.15, pz);
    canPlug.add(collar);
  });

  // Twisted CANH (Orange) & CANL (Sky Blue) pair exiting straight UP (+Y) then curving smoothly outward (+X)
  const w1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 4.2, -0.625),
    new THREE.Vector3(0.4, 7.6, -0.625),
    new THREE.Vector3(3.6, 11.2, 0.45),
    new THREE.Vector3(9.8, 12.2, -0.55),
    new THREE.Vector3(17.5, 10.6, 0.5),
    new THREE.Vector3(24.5, 8.2, -0.35),
  ]);
  const w2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 4.2, 0.625),
    new THREE.Vector3(0.4, 7.6, 0.625),
    new THREE.Vector3(3.6, 10.6, -0.45),
    new THREE.Vector3(9.8, 11.8, 0.55),
    new THREE.Vector3(17.5, 11.2, -0.5),
    new THREE.Vector3(24.5, 8.5, 0.35),
  ]);
  canPlug.add(new THREE.Mesh(new THREE.TubeGeometry(w1, 32, 0.44, 14, false), matCanH));
  canPlug.add(new THREE.Mesh(new THREE.TubeGeometry(w2, 32, 0.44, 14, false), matCanL));
  canPlug.position.set(47.56, 5.52, 14.97);
  root.add(canPlug);

  // 7. Studio-grade Vertical HDMI 2.0 Plug (USB1 exact vertical D-cavity: X=-6.95, Y=9.625, front lip Z=+41.90)
  // Chamfered narrow side faces -X, flat wide wall faces +X; hollow gold barrel clears both spring tabs & inner tongue.
  const hdmiPlug = new THREE.Group();
  const matHdmiGold = new THREE.MeshStandardMaterial({ color: 0xe6b83a, roughness: 0.22, metalness: 0.92 });
  const matHdmiShell = new THREE.MeshPhysicalMaterial({
    color: 0x222936,
    roughness: 0.36,
    metalness: 0.42,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
  });
  const matHdmiGrip = new THREE.MeshStandardMaterial({ color: 0x151a22, roughness: 0.62, metalness: 0.08 });
  const matHdmiTrim = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.26, metalness: 0.85 });

  // 7a. Hollow vertical D-shaped gold Type-A metal barrel (z = -7.6 .. +0.3 -> seated world Z = 35.5 .. 43.4)
  const hdmiOuterPts = [
    [1.58, -6.2],
    [1.58, 6.2],
    [-0.48, 6.2],
    [-0.68, 5.45],
    [-1.58, 4.25],
    [-1.58, -4.25],
    [-0.68, -5.45],
    [-0.48, -6.2],
  ];
  const hdmiInnerPts = [
    [1.22, -5.82],
    [1.22, 5.82],
    [-0.28, 5.82],
    [-0.54, 5.2],
    [-1.28, 4.1],
    [-1.28, -4.1],
    [-0.54, -5.2],
    [-0.28, -5.82],
  ];
  const hdmiBarrelShape = new THREE.Shape();
  hdmiOuterPts.forEach(([x, y], i) => (i === 0 ? hdmiBarrelShape.moveTo(x, y) : hdmiBarrelShape.lineTo(x, y)));
  hdmiBarrelShape.closePath();
  const hdmiHolePath = new THREE.Path();
  hdmiInnerPts.forEach(([x, y], i) => (i === 0 ? hdmiHolePath.moveTo(x, y) : hdmiHolePath.lineTo(x, y)));
  hdmiHolePath.closePath();
  hdmiBarrelShape.holes.push(hdmiHolePath);

  const hdmiBarrelGeo = new THREE.ExtrudeGeometry(hdmiBarrelShape, { depth: 7.9, bevelEnabled: false });
  const hdmiBarrel = new THREE.Mesh(hdmiBarrelGeo, matHdmiGold);
  hdmiBarrel.position.z = -7.6;
  hdmiPlug.add(hdmiBarrel);

  // Inner recessed dark insulator backing inside gold barrel rear (clear of receptacle tongue at z=-3.23)
  const hdmiInnerBackShape = new THREE.Shape();
  hdmiInnerPts.forEach(([x, y], i) => (i === 0 ? hdmiInnerBackShape.moveTo(x, y) : hdmiInnerBackShape.lineTo(x, y)));
  hdmiInnerBackShape.closePath();
  const hdmiInnerBack = new THREE.Mesh(
    new THREE.ExtrudeGeometry(hdmiInnerBackShape, { depth: 0.6, bevelEnabled: false }),
    matHdmiGrip,
  );
  hdmiInnerBack.position.z = -0.4;
  hdmiPlug.add(hdmiInnerBack);

  // 7b. Front beveled gunmetal step-collar & metallic trim ring (z = +0.2 .. +2.5)
  const hdmiCollarGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(4.2, 13.4, 0.9), {
    depth: 1.5,
    bevelEnabled: true,
    bevelThickness: 0.35,
    bevelSize: 0.45,
    bevelSegments: 3,
    curveSegments: 8,
  });
  const hdmiCollar = new THREE.Mesh(hdmiCollarGeo, matHdmiGrip);
  hdmiCollar.position.z = 0.35;
  hdmiPlug.add(hdmiCollar);

  const hdmiTrimGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(4.8, 14.0, 1.0), {
    depth: 0.75,
    bevelEnabled: true,
    bevelThickness: 0.18,
    bevelSize: 0.28,
    bevelSegments: 3,
    curveSegments: 8,
  });
  const hdmiTrim = new THREE.Mesh(hdmiTrimGeo, matHdmiTrim);
  hdmiTrim.position.z = 2.05;
  hdmiPlug.add(hdmiTrim);

  // 7c. Slim contoured anodized aluminum hood (outer 6.0 x 15.4 mm -> world Y=[1.92..17.32], completely above PCB)
  const hdmiHoodGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(4.4, 13.8, 1.15), {
    depth: 9.8,
    bevelEnabled: true,
    bevelThickness: 0.9,
    bevelSize: 0.8,
    bevelSegments: 5,
    curveSegments: 10,
  });
  const hdmiHood = new THREE.Mesh(hdmiHoodGeo, matHdmiShell);
  hdmiHood.position.z = 3.1;
  hdmiPlug.add(hdmiHood);

  // Tactile vertical finger-grip ridges on left & right flat faces of HDMI hood
  for (let g = 0; g < 3; g += 1) {
    const gz = 6.2 + g * 1.95;
    [-3.02, 3.02].forEach((gx) => {
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 9.6, 0.72), matHdmiGrip);
      grip.position.set(gx, 0, gz);
      hdmiPlug.add(grip);
    });
  }

  // 7d. Tapered 4-ring flexible strain-relief boot + smooth braided-look matte HDMI 2.0 cable
  const hdmiTailCore = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.95, 8.8, 22), matHdmiGrip);
  hdmiTailCore.rotation.x = Math.PI / 2;
  hdmiTailCore.position.z = 17.6;
  hdmiPlug.add(hdmiTailCore);
  for (let r = 0; r < 4; r += 1) {
    const t = r / 3;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.02 - t * 0.52, 0.34, 12, 22), matHdmiShell);
    ring.position.z = 14.3 + r * 1.95;
    hdmiPlug.add(ring);
  }
  const hdmiCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 21.8),
    new THREE.Vector3(-0.6, -0.2, 28.5),
    new THREE.Vector3(-3.2, -1.2, 37.5),
    new THREE.Vector3(-7.8, -2.6, 48.0),
  ]);
  hdmiPlug.add(new THREE.Mesh(new THREE.TubeGeometry(hdmiCurve, 32, 2.35, 18, false), matCable));
  hdmiPlug.position.set(-6.95, 9.625, 43.1);
  root.add(hdmiPlug);

  // 8. Studio-grade Anodized-Metal USB 3.0 Flash Drive (USB2 upper blue slot: X=-20.95, Y=13.30, front lip Z=+41.90)
  // Hollow stainless Type-A sleeve (0 collisions with spring tabs) + lower-half SuperSpeed blue tongue + unibody shell + keyring loop.
  const usbFlash = new THREE.Group();
  const matUsbSteel = new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.2, metalness: 0.94 });
  const matUsbBlue = new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.34, metalness: 0.06, clearcoat: 0.25 });
  const matUsbBody = new THREE.MeshPhysicalMaterial({
    color: 0x115e59,
    roughness: 0.28,
    metalness: 0.64,
    clearcoat: 0.38,
    clearcoatRoughness: 0.24,
  });
  const matUsbAccent = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.28 });
  const matUsbRing = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.24, metalness: 0.88 });
  const matUsbLed = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.35,
    roughness: 0.2,
  });

  // 8a. Hollow stainless USB-A sleeve (11.1 x 4.1 mm outer, 0.42 mm wall -> 0 hits with USB2 spring tabs & upper tongue)
  const usbSleeveShape = makeRoundedRectShape(11.1, 4.1, 0.35);
  const usbSleeveHole = makeRoundedRectShape(10.26, 3.26, 0.2);
  usbSleeveShape.holes.push(usbSleeveHole);
  const usbSleeve = new THREE.Mesh(
    new THREE.ExtrudeGeometry(usbSleeveShape, { depth: 9.8, bevelEnabled: false }),
    matUsbSteel,
  );
  usbSleeve.position.z = -9.3;
  usbFlash.add(usbSleeve);

  // Two iconic stamped square retention cutouts on top & bottom of stainless USB-A sleeve
  [-3.05, 3.05].forEach((cx) => {
    [2.06, -2.06].forEach((cy) => {
      const hole = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 2.0), matUsbAccent);
      hole.position.set(cx, cy, -4.6);
      usbFlash.add(hole);
    });
  });

  // SuperSpeed USB 3.0 blue insulator tongue seated in LOWER half (clears USB2's upper receptacle tongue)
  const usbTongue = new THREE.Mesh(new THREE.BoxGeometry(9.9, 1.35, 8.8), matUsbBlue);
  usbTongue.position.set(0, -0.88, -4.6);
  usbFlash.add(usbTongue);
  [-3.4, -1.15, 1.15, 3.4].forEach((px) => {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 5.2), matGold);
    pad.position.set(px, -0.17, -4.9);
    usbFlash.add(pad);
  });

  // 8b. Front dark-graphite step shoulder collar (z = +0.3 .. +2.5)
  const usbCollar = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(12.2, 5.1, 1.1), {
      depth: 1.7,
      bevelEnabled: true,
      bevelThickness: 0.35,
      bevelSize: 0.45,
      bevelSegments: 4,
      curveSegments: 10,
    }),
    matUsbAccent,
  );
  usbCollar.position.z = 0.5;
  usbFlash.add(usbCollar);

  // 8c. Sculpted brushed-teal anodized aluminum unibody flash drive shell (z = +2.4 .. +24.8, outer 15.2 x 6.8 mm)
  const usbShell = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeRoundedRectShape(13.4, 5.0, 1.65), {
      depth: 20.6,
      bevelEnabled: true,
      bevelThickness: 1.0,
      bevelSize: 0.9,
      bevelSegments: 6,
      curveSegments: 14,
    }),
    matUsbBody,
  );
  usbShell.position.z = 3.2;
  usbFlash.add(usbShell);

  // Recessed matte-charcoal ergonomic side grip tracks + crisp cyan activity LED bar
  [-7.58, 7.58].forEach((sx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.3, 15.8), matUsbAccent);
    rail.position.set(sx, 0, 13.5);
    usbFlash.add(rail);
  });
  const usbLedBar = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 0.85), matUsbLed);
  usbLedBar.position.set(0, 3.42, 22.3);
  usbFlash.add(usbLedBar);

  // High-DPI laser-etched brushed-aluminum top faceplate graphic (portrait oriented for crisp front-3/4 legibility)
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 768;
    const ctx = c.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 768);
      grad.addColorStop(0, '#0f6a64');
      grad.addColorStop(0.45, '#15837b');
      grad.addColorStop(1, '#0d544f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 768);
      // Subtle brushed-metal micro grain
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.lineWidth = 2;
      for (let x = 0; x < 512; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 768);
        ctx.stroke();
      }
      // Subtle machined border inset
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 4;
      ctx.strokeRect(26, 26, 460, 716);
      // SuperSpeed USB 3.0 badge
      ctx.fillStyle = '#e2f8f5';
      ctx.textAlign = 'center';
      ctx.font = '700 54px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('100ASK', 256, 175);
      // Divider groove
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(96, 215, 320, 4);
      // USB 3.0 pill
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(108, 268, 296, 86);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 52px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('USB 3.0', 256, 330);
      // SuperSpeed subtext & capacity
      ctx.fillStyle = 'rgba(226,248,245,0.88)';
      ctx.font = '600 34px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('SUPERSPEED', 256, 445);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 94px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('64GB', 256, 595);
      ctx.fillStyle = 'rgba(226,248,245,0.62)';
      ctx.font = '600 28px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('5 Gbps · Type-A', 256, 668);
    }
    const usbTex = new THREE.CanvasTexture(c);
    usbTex.colorSpace = THREE.SRGBColorSpace;
    usbTex.anisotropy = 8;
    const usbLabel = new THREE.Mesh(
      new THREE.PlaneGeometry(11.6, 17.4),
      new THREE.MeshPhysicalMaterial({
        map: usbTex,
        roughness: 0.3,
        metalness: 0.42,
        clearcoat: 0.35,
      }),
    );
    usbLabel.rotation.x = -Math.PI / 2;
    usbLabel.position.set(0, 3.43, 12.6);
    usbFlash.add(usbLabel);
  }

  // 8d. Integrated sculpted metallic keyring / lanyard loop at rear (hollow D-ring in XZ plane, z = +24.2 .. +31.4)
  const loopOuter = new THREE.Shape();
  loopOuter.moveTo(-5.8, 0);
  loopOuter.lineTo(5.8, 0);
  loopOuter.lineTo(5.8, 2.2);
  loopOuter.absarc(0, 2.2, 5.8, 0, Math.PI, false);
  loopOuter.closePath();
  const loopInner = new THREE.Path();
  loopInner.moveTo(-3.3, 0.8);
  loopInner.lineTo(3.3, 0.8);
  loopInner.lineTo(3.3, 2.2);
  loopInner.absarc(0, 2.2, 3.3, 0, Math.PI, false);
  loopInner.closePath();
  loopOuter.holes.push(loopInner);
  const usbLoop = new THREE.Mesh(
    new THREE.ExtrudeGeometry(loopOuter, {
      depth: 2.8,
      bevelEnabled: true,
      bevelThickness: 0.45,
      bevelSize: 0.35,
      bevelSegments: 4,
      curveSegments: 16,
    }),
    matUsbRing,
  );
  usbLoop.rotation.x = Math.PI / 2;
  usbLoop.position.set(0, 1.4, 24.4);
  usbFlash.add(usbLoop);

  usbFlash.position.set(-20.95, 13.3, 42.9);
  root.add(usbFlash);

  // 9. Studio-grade MicroSDXC / TF Card (Back SIM1 slot: X=[37.8..49.23], Y=-1.64, Z=-21.15)
  // Authentic ISO MicroSD silhouette (15.0 x 11.0 mm with narrow front nose, 45deg notch, locking hook, raised pull-lip & 8 gold pads).
  const tfCard = new THREE.Group();
  const matTfBody = new THREE.MeshPhysicalMaterial({
    color: 0x171b24,
    roughness: 0.42,
    metalness: 0.06,
    clearcoat: 0.16,
  });
  const matTfLip = new THREE.MeshPhysicalMaterial({
    color: 0xb91c1c,
    roughness: 0.38,
    metalness: 0.08,
    clearcoat: 0.22,
  });
  const matTfPad = new THREE.MeshStandardMaterial({ color: 0xf5be36, roughness: 0.18, metalness: 0.94 });

  // Build authentic MicroSD 2D contour in XY plane (X: -7.5 leading nose -> +7.5 trailing edge, Y: -5.5..+5.5 -> mapped to Z via Rx(+pi/2))
  // Latch notch on +Z side (matching SIM1's push-push latch housing at Z=-15..-12)
  const tfOutline = new THREE.Shape();
  tfOutline.moveTo(-7.5, -5.5); // front-left leading corner
  tfOutline.lineTo(7.5, -5.5); // rear-left corner
  tfOutline.lineTo(7.5, 5.5); // rear-right corner
  tfOutline.lineTo(1.2, 5.5); // trailing wide edge
  tfOutline.lineTo(0.85, 4.7); // push-push lock hook notch recess
  tfOutline.lineTo(-0.35, 4.7);
  tfOutline.lineTo(-0.7, 5.5); // small lock barb
  tfOutline.lineTo(-1.35, 5.5);
  tfOutline.lineTo(-2.65, 4.2); // iconic 45deg MicroSD chamfer step
  tfOutline.lineTo(-7.5, 4.2); // narrow 9.7mm leading nose
  tfOutline.closePath();

  const tfMain = new THREE.Mesh(
    new THREE.ExtrudeGeometry(tfOutline, {
      depth: 0.54,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 2,
    }),
    matTfBody,
  );
  // Rx(+pi/2) maps shape (x, y, z_extrude) -> world (x, -z_extrude, y); shift y=+0.27 so card thickness spans [-0.32..+0.32]
  tfMain.rotation.x = Math.PI / 2;
  tfMain.position.y = 0.27;
  tfCard.add(tfMain);

  // Raised ergonomic fingernail extraction pull-lip along trailing outer edge (+X = +5.6..+7.55, sits cleanly outside SIM1)
  const tfPullLip = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.94, 10.9), matTfLip);
  tfPullLip.position.set(6.58, -0.14, 0);
  tfCard.add(tfPullLip);

  // 8 authentic gold-plated MicroSD contact fingers facing PCB (+Y face) near leading nose (-X)
  const pinLengths = [3.1, 3.1, 3.7, 3.1, 3.1, 3.7, 3.1, 3.1];
  for (let i = 0; i < 8; i += 1) {
    const pz = -4.25 + i * 1.1;
    const plen = pinLengths[i];
    const pad = new THREE.Mesh(new THREE.BoxGeometry(plen, 0.05, 0.74), matTfPad);
    pad.position.set(-7.1 + plen * 0.5, 0.34, pz);
    tfCard.add(pad);
  }

  // High-DPI two-tone printed MicroSDXC top label facing outward (-Y, directly toward back camera)
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 360;
    const ctx = c.getContext('2d');
    if (ctx) {
      // Left 35% (trailing +X pull edge) crimson red; Right 65% (leading -X slot edge) obsidian matte black
      ctx.fillStyle = '#181c26';
      ctx.fillRect(0, 0, 512, 360);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, 178, 360);
      // Warm metallic gold divider stripe
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(178, 0, 16, 360);
      // Subtle grip grooves on left red pull zone
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(28, 36, 14, 288);
      ctx.fillRect(54, 36, 14, 288);
      // Brand text rotated cleanly along the crimson red band (clear of gold stripe at x=178)
      ctx.save();
      ctx.translate(132, 180);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 38px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('100ASK', 0, 0);
      ctx.restore();
      // Main specs on dark obsidian face
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 44px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('microSD', 216, 98);
      ctx.fillStyle = '#f59e0b';
      ctx.font = '800 32px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('XC I', 402, 98);
      // Big 64GB capacity callout
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 84px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('64GB', 216, 206);
      // U3 / V30 / A2 rating badges
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 4;
      ctx.strokeRect(218, 240, 54, 54);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 34px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('3', 236, 280);
      ctx.fillStyle = '#fbbf24';
      ctx.font = '800 38px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('V30', 292, 282);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('A2', 378, 282);
      // Insertion direction arrow pointing right (toward -X / into SIM1 slot!)
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.beginPath();
      ctx.moveTo(458, 152);
      ctx.lineTo(486, 178);
      ctx.lineTo(458, 204);
      ctx.closePath();
      ctx.fill();
    }
    const tfTex = new THREE.CanvasTexture(c);
    tfTex.colorSpace = THREE.SRGBColorSpace;
    tfTex.anisotropy = 8;
    const tfLabel = new THREE.Mesh(
      new THREE.PlaneGeometry(11.6, 8.2),
      new THREE.MeshStandardMaterial({ map: tfTex, roughness: 0.42, metalness: 0.08 }),
    );
    // Maps canvas left->right (+u) to -X (into slot), bottom->top (+v) to -Z (upright), normal to -Y (toward back camera)
    tfLabel.rotation.set(Math.PI / 2, 0, Math.PI);
    tfLabel.position.set(-0.3, -0.34, -0.55);
    tfCard.add(tfLabel);
  }

  tfCard.position.set(47.2, -1.64, -21.15);
  root.add(tfCard);

  // 10. 3.5mm Audio Jack Plug (Top CN2 exact bore: X=22.22, Y=3.24, front lip Z=-39.51)
  const audioPlug = new THREE.Group();
  const trrs = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 10.5, 16), matGold);
  trrs.rotation.x = Math.PI / 2;
  trrs.position.z = 5.25;
  audioPlug.add(trrs);
  const aBody = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.1, 13.0, 18), matDark);
  aBody.rotation.x = Math.PI / 2;
  aBody.position.z = -6.5;
  audioPlug.add(aBody);
  audioPlug.position.set(22.22, 3.24, -40.0);
  root.add(audioPlug);

  // 11. Status LEDs & Interactive Beacons
  const pwrLed = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0x22c55e }),
  );
  pwrLed.position.set(-32.71, 1.8, -13.14);
  root.add(pwrLed);

  const rgbGroup = new THREE.Group();
  const rgbMeshes = [19.9, 22.86, 25.81, 28.76].map((z) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
    );
    m.position.set(-46.46, 2.2, z);
    rgbGroup.add(m);
    return m;
  });
  root.add(rgbGroup);

  const makeBeacon = (x, y, z, color) => {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 4.0, 24),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    g.add(ring);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(1.3, 12, 12), new THREE.MeshBasicMaterial({ color }));
    dot.position.y = 1.6;
    g.add(dot);
    g.position.set(x, y, z);
    root.add(g);
    return g;
  };
  const felBeacon = makeBeacon(-22.42, 3.8, 2.91, 0xf59e0b);
  const rstBeacon = makeBeacon(-22.42, 3.8, -4.56, 0xef4444);
  const irBeacon = makeBeacon(46.85, 5.6, 23.84, 0xf59e0b);

  const tftGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(14.86, 24.91),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.24, side: THREE.DoubleSide }),
  );
  tftGlow.rotation.x = -Math.PI / 2;
  tftGlow.position.set(40.805, 2.11, -9.40);
  root.add(tftGlow);

  return {
    root,
    splitter,
    usbTail,
    usbDirect,
    dcPlug,
    rj45Group,
    wifiPigtail,
    wifiRing,
    canPlug,
    hdmiPlug,
    usbFlash,
    tfCard,
    audioPlug,
    pwrLed,
    rgbGroup,
    rgbMeshes,
    felBeacon,
    rstBeacon,
    irBeacon,
    tftGlow,
  };
}

export function T527Step3DScene({ step = 'boot-uart' }) {
  const cfg = STEP_SCENES[step] || STEP_SCENES['boot-uart'];
  const boardGlbUrl = useBaseUrl('/models/avaota-a1-t527-parts.glb?v=4');
  const texBaseUrl = useBaseUrl('/models/tex');
  const splitterGlbUrl = useBaseUrl('/models/avaota-uart-splitter.glb');

  const mountRef = useRef(null);
  const pinElsRef = useRef([]);
  const resetRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === 'undefined') return undefined;

    let disposed = false;
    let rafId = 0;
    let renderer = null;
    let controls = null;
    let resizeObs = null;
    let themeObs = null;
    let pmrem = null;
    let envRT = null;

    async function init() {
      const [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
      ]);
      if (disposed) return;

      const scene = new THREE.Scene();
      const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';
      const syncBg = () => {
        scene.background = new THREE.Color(isDark() ? 0x0f1722 : 0xf4f7fb);
      };
      syncBg();

      const w = container.clientWidth || 680;
      const h = container.clientHeight || 320;
      const camera = new THREE.PerspectiveCamera(36, w / h, 0.5, 900);
      camera.position.set(...cfg.cam.pos);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 1.0;

      scene.add(new THREE.HemisphereLight(0xf8fafc, 0x334155, 0.58));
      const key = new THREE.DirectionalLight(0xfffdf8, 1.38);
      key.position.set(65, 115, 80);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xe0f2fe, 0.68);
      rim.position.set(-72, 48, -82);
      scene.add(rim);
      const fill = new THREE.DirectionalLight(0xe2e8f0, 0.62);
      fill.position.set(-40, -90, 45);
      scene.add(fill);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 30;
      controls.maxDistance = 240;
      controls.target.set(...cfg.cam.target);
      controls.update();

      resetRef.current = () => {
        camera.position.set(...cfg.cam.pos);
        controls.target.set(...cfg.cam.target);
        controls.update();
      };

      const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const boardRoot = new THREE.Group();
      boardRoot.add(createT527BoardSubstrate(THREE, texBaseUrl, maxAniso));
      boardRoot.add(createT527CustomModules(THREE, texBaseUrl, maxAniso));
      scene.add(boardRoot);

      const acc = createAccessories(THREE);
      scene.add(acc.root);

      const loader = new GLTFLoader();
      const [partsScene, splitterScene] = await Promise.all([
        loadGlbCached(loader, boardGlbUrl),
        cfg.state.splitter ? loadGlbCached(loader, splitterGlbUrl).catch(() => null) : Promise.resolve(null),
      ]);
      if (disposed) return;

      boardRoot.add(partsScene);
      if (splitterScene) {
        // Load T527-specific blue ENIG PCB textures matching AvaotaUART CostDown (without altering shared GLB)
        const texLoader = new THREE.TextureLoader();
        const prepSplitterTex = (url) => {
          const t = texLoader.load(url);
          t.flipY = false;
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = maxAniso;
          return t;
        };
        const splitterTopTex = prepSplitterTex(`${texBaseUrl}/t527-splitter-uart-top.jpg?v=2`);
        const splitterBotTex = prepSplitterTex(`${texBaseUrl}/t527-splitter-usbc-bottom.jpg?v=2`);
        const matGreenTop = new THREE.MeshStandardMaterial({ map: splitterTopTex, roughness: 0.34, metalness: 0.08 });
        const matGreenBot = new THREE.MeshStandardMaterial({ map: splitterBotTex, roughness: 0.34, metalness: 0.08 });
        const matRawFr4 = new THREE.MeshStandardMaterial({ color: 0x8e8d60, roughness: 0.62, metalness: 0.04 });

        // Rotate splitter Z=-90deg so white 3-Pin UART socket faces UP (+Y) as required by SBU1/SBU2 polarity,
        // while keeping the front USB-C male tongue centered on USB3 (Y=2.45) and tail female USB-C on bottom (Y=0.07).
        splitterScene.rotation.z = -Math.PI / 2;
        splitterScene.traverse((obj) => {
          if (!obj.isMesh) return;
          const mname = obj.material?.name || '';
          if (mname.startsWith('Wire')) {
            // Hide GLB wires whose baked droop would point upward after 180deg flip
            obj.visible = false;
          } else if (mname === 'PCB_UART_UV') {
            obj.material = matGreenTop;
          } else if (mname === 'PCB_USBC_UV') {
            obj.material = matGreenBot;
          } else if (mname === 'FR4_GreenEdge') {
            obj.material = matRawFr4;
          }
        });
        acc.splitter.add(splitterScene);

        // Add naturally draping 3-color UART wires exiting the top white JST plug (clear of bottom usbTail plug)
        // Viewed from back (-Z looking +Z): left (x0=-2.54) = Yellow, middle (x0=0) = Black, right (x0=+2.54) = Red
        const wireSpecs = [
          { x0: 2.54, xEnd: 1.8, color: 0xc71a1a }, // Right: Red
          { x0: 0.0, xEnd: 0.0, color: 0x16191f }, // Middle: Black
          { x0: -2.54, xEnd: -1.8, color: 0xebb80f }, // Left: Yellow
        ];
        wireSpecs.forEach(({ x0, xEnd, color }) => {
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(x0, 2.85, 23.35),
            new THREE.Vector3(x0 - 1.2, 2.7, 29.0),
            new THREE.Vector3(xEnd - 5.0, 1.45, 36.5),
            new THREE.Vector3(xEnd - 11.5, -0.75, 45.0),
          ]);
          const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.52, metalness: 0.05 });
          acc.splitter.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.54, 10, false), mat));
        });
      }
      setLoaded(true);

      // Visibility based on scene state
      const st = cfg.state;
      acc.splitter.visible = Boolean(st.splitter);
      acc.usbTail.visible = Boolean(st.usbTail);
      acc.usbDirect.visible = Boolean(st.usbDirect);
      acc.dcPlug.visible = Boolean(st.dc);
      acc.rj45Group.visible = Boolean(st.rj45);
      acc.wifiPigtail.visible = Boolean(st.wifiPigtail);
      acc.wifiRing.visible = Boolean(st.wifiRing);
      acc.canPlug.visible = Boolean(st.canPlug);
      acc.hdmiPlug.visible = Boolean(st.hdmiPlug);
      acc.usbFlash.visible = Boolean(st.usbFlash);
      acc.tfCard.visible = Boolean(st.tfCard);
      acc.audioPlug.visible = Boolean(st.audioPlug);
      acc.pwrLed.visible = Boolean(st.pwrLed);
      acc.rgbGroup.visible = Boolean(st.rgbLeds);
      acc.felBeacon.visible = Boolean(st.fel);
      acc.rstBeacon.visible = Boolean(st.rst);
      acc.irBeacon.visible = Boolean(st.irBeacon);
      acc.tftGlow.visible = Boolean(st.tftGlow);

      resizeObs = new ResizeObserver((entries) => {
        if (disposed || !renderer) return;
        const r = entries[0]?.contentRect;
        if (!r || r.width < 10 || r.height < 10) return;
        camera.aspect = r.width / r.height;
        camera.updateProjectionMatrix();
        renderer.setSize(r.width, r.height, false);
      });
      resizeObs.observe(container);

      themeObs = new MutationObserver(syncBg);
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      const t0 = performance.now();
      const projVec = new THREE.Vector3();
      const pinDefs = cfg.pins || [];

      const tick = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(tick);
        const sec = (performance.now() - t0) / 1000;
        const cycle = (sec % 2.8) / 2.8;
        const slide = cycle < 0.55 ? 1 - Math.pow(1 - cycle / 0.55, 3) : 1;
        const offset = (1 - slide) * 16.0;

        if (st.splitter === 'insert') acc.splitter.position.z = -37.95 - offset;
        if (st.usbTail === 'insert') acc.usbTail.position.z = -58.3 - offset;
        if (st.usbDirect === 'insert') acc.usbDirect.position.z = -39.2 - offset;
        if (st.dc === 'insert') acc.dcPlug.position.z = 38.2 + offset;
        if (st.rj45 === 'insert') acc.rj45Group.position.z = offset;
        if (st.wifiPigtail === 'insert') acc.wifiPigtail.position.y = 2.05 + offset * 0.7;
        if (st.canPlug === 'insert') acc.canPlug.position.y = 5.52 + offset * 0.72;
        if (st.hdmiPlug === 'insert') acc.hdmiPlug.position.z = 43.1 + offset;
        if (st.usbFlash === 'insert') acc.usbFlash.position.z = 42.9 + offset;
        if (st.tfCard === 'insert') acc.tfCard.position.x = 47.2 + offset * 0.8;
        if (st.audioPlug === 'insert') acc.audioPlug.position.z = -40.0 - offset;

        const pulse = 1 + 0.18 * Math.sin(sec * 5.0);
        if (st.fel) acc.felBeacon.scale.setScalar(pulse);
        if (st.rst) acc.rstBeacon.scale.setScalar(1 + 0.18 * Math.sin(sec * 5.0 + 1.4));
        if (st.irBeacon) acc.irBeacon.scale.setScalar(pulse);
        if (st.wifiRing) acc.wifiRing.scale.setScalar(1 + 0.1 * Math.sin(sec * 4.0));
        if (st.tftGlow) acc.tftGlow.material.opacity = 0.14 + 0.12 * Math.sin(sec * 3.0);
        if (st.rgbLeds) {
          acc.rgbMeshes.forEach((m, i) => {
            m.material.color.setHSL(((sec * 0.25 + i * 0.2) % 1), 0.9, 0.58);
          });
        }

        controls.update();
        renderer.render(scene, camera);

        // Project 3D callout badges to 2D overlay with automatic 2D anti-overlap separation across 360deg orbits
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        const projected = [];
        pinDefs.forEach((p, idx) => {
          const el = pinElsRef.current[idx];
          if (!el) return;
          projVec.set(...p.pos).project(camera);
          if (projVec.z > 1) {
            el.style.opacity = '0';
            return;
          }
          const bw = el.offsetWidth || 150;
          const bh = el.offsetHeight || 26;
          const halfW = bw * 0.5 + 10;
          const sx = Math.max(halfW, Math.min(cw - halfW, (projVec.x * 0.5 + 0.5) * cw));
          const sy = Math.max(bh + 14, Math.min(ch - 34, (-projVec.y * 0.5 + 0.5) * ch));
          projected.push({ el, sx, sy, bw, bh });
        });
        projected.sort((a, b) => a.sy - b.sy);
        for (let pass = 0; pass < 3; pass += 1) {
          for (let i = 0; i < projected.length; i += 1) {
            for (let j = i + 1; j < projected.length; j += 1) {
              const a = projected[i];
              const b = projected[j];
              const horizOverlap = Math.abs(a.sx - b.sx) < (a.bw + b.bw) * 0.5 + 8;
              const minVert = (a.bh + b.bh) * 0.5 + 6;
              if (horizOverlap && b.sy - a.sy < minVert) {
                const push = (minVert - (b.sy - a.sy)) * 0.52;
                a.sy = Math.max(a.bh + 14, a.sy - push);
                b.sy = Math.min(ch - 34, Math.max(a.sy + minVert, b.sy + push));
              }
            }
          }
        }
        projected.forEach(({ el, sx, sy }) => {
          el.style.opacity = '1';
          el.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, -100%)`;
        });
      };
      tick();
    }

    init().catch((err) => console.error('[T527QuickStart3DGuide]', err));

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObs?.disconnect();
      themeObs?.disconnect();
      controls?.dispose();
      envRT?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
    };
  }, [step, boardGlbUrl, splitterGlbUrl, cfg]);

  return (
    <div className={styles.sceneCard} role="region" aria-label={cfg.aria}>
      <div className={styles.sceneStage}>
        <div ref={mountRef} className={styles.canvasHost} />

        <div className={styles.topTag}>
          <span>{cfg.badge}</span>
          <span className={styles.topTagPort}>{cfg.port}</span>
        </div>

        <div className={styles.pinLayer}>
          {(cfg.pins || []).map((p, idx) => (
            <div
              key={p.label}
              ref={(el) => {
                pinElsRef.current[idx] = el;
              }}
              className={styles.pinBadge}
              style={{ opacity: loaded ? 1 : 0 }}
            >
              <span className={styles.pinDot} style={{ background: p.color }} />
              <span>{p.label}</span>
            </div>
          ))}
        </div>

        {!loaded && (
          <div className={styles.overlay} role="status" aria-live="polite">
            <div className={styles.loaderBox}>
              <div className={styles.loaderTitle}>正在加载 Avaota-A1 3D 场景…</div>
              <div className={styles.progressTrack}>
                <div className={styles.progressBar} style={{ width: '65%' }} />
              </div>
            </div>
          </div>
        )}

        <div className={styles.stageControls}>
          <span className={styles.stageHint}>可拖拽 360° 旋转 · 滚轮缩放</span>
          <button
            type="button"
            className={styles.resetCamBtn}
            onClick={() => resetRef.current?.()}
          >
            重置视角
          </button>
        </div>
      </div>
    </div>
  );
}

export default T527Step3DScene;
