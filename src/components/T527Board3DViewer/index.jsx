import React, { useEffect, useRef, useState, useCallback } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Board dimensions: 100.00 x 75.00 mm, corner radius R3.00 mm (centered at 0,0,0: X in [-50..+50], Z in [-37.5..+37.5])
const BOARD_W = 100.0;
const BOARD_H = 75.0;
const BOARD_R = 3.0;
const BOARD_T = 1.6;

const CAMERA_PRESETS = [
  { id: 'iso', label: '三维等轴', pos: [56, 70, 94], target: [0, 3.5, 0] },
  { id: 'top', label: '正面俯视', pos: [0, 134, 10], target: [0, 0, 0] },
  { id: 'bottom', label: '背面扩展', pos: [0, -132, -12], target: [0, -2, 0] },
  { id: 'front', label: '前侧网口视频', pos: [0, 24, 122], target: [0, 6.5, 26] },
  { id: 'topEdge', label: '顶侧 GPIO / OTG', pos: [12, 34, -112], target: [6, 4, -30] },
];

const FOCUS_ITEMS = [
  {
    id: 'soc',
    label: 'T527 SoC + 存储',
    pos: [6, 52, 24],
    target: [2, 2.2, -6],
    info: 'Allwinner T527 (8×A55 + E906 + DSP + 2 TOPS NPU) · LPDDR4/4X · eMMC 5.1',
  },
  {
    id: 'eth',
    label: 'RJ1/RJ2 双千兆网口',
    pos: [30, 30, 86],
    target: [26.3, 7.5, 29],
    info: '双 HR911130A 带变压器千兆 RJ45（伸出前边 +4.61 mm，高 +14.30 mm）',
  },
  {
    id: 'video',
    label: 'HDMI 2.0 + DP + USB 3.0',
    pos: [-10, 30, 92],
    target: [-8, 9, 28],
    info: 'USB2 双层 Type-A (+16.28 mm) · USB1 HDMI 2.0 (+16.24 mm) · U15 DisplayPort (+18.15 mm)',
  },
  {
    id: 'gpio',
    label: '40-Pin 彩色排针 + 1.14" 屏',
    pos: [12, 46, -86],
    target: [10, 4, -22],
    info: 'H1 标准 40-Pin 彩色排针 · USB3 Type-C (OTG+UART0) · TFT1 1.14" IPS 彩屏',
  },
  {
    id: 'back',
    label: '背面 50P / CSI / TF / BIOS',
    pos: [8, -96, -24],
    target: [6, -2.5, -2],
    info: 'FPC1 50-Pin 显示扩展 (-2.00 mm) · FPC2 30-Pin MIPI CSI · SIM1 TF 卡座 · U18 SPI NAND',
  },
];

// Authentic Avaota-A1 color-coded 40-Pin GPIO pin color palette (matching physical DSC04142 board)
const GPIO_PIN_COLORS = {
  pwr5v: 0xc92020,  // Red: Pin 2, 4 (5V)
  pwr3v: 0xe6ad14,  // Amber-Yellow: Pin 1, 17 (3.3V)
  gnd: 0x1b1e23,    // Matte Black: Pin 6, 9, 14, 20, 25, 30, 34, 39 (GND)
  i2c: 0x1c68c4,    // Cobalt Blue: Pin 27, 28 (I2C/STWI1)
  gpio: 0x198944,   // Signal Green: standard 3.3V GPIO
};

function getGpioPinColor(pinNum) {
  if (pinNum === 2 || pinNum === 4) return GPIO_PIN_COLORS.pwr5v;
  if (pinNum === 1 || pinNum === 17) return GPIO_PIN_COLORS.pwr3v;
  if ([6, 9, 14, 20, 25, 30, 34, 39].includes(pinNum)) return GPIO_PIN_COLORS.gnd;
  if (pinNum === 27 || pinNum === 28) return GPIO_PIN_COLORS.i2c;
  return GPIO_PIN_COLORS.gpio;
}

function loadPhotoTexture(THREE, loader, url, maxAniso = 8) {
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function createSoftShadowTexture(THREE) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.12)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function makeRoundedPcbShape(THREE, hw, hh, R, holes) {
  const shape = new THREE.Shape();
  shape.moveTo(-hw + R, -hh);
  shape.lineTo(hw - R, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + R);
  shape.lineTo(hw, hh - R);
  shape.quadraticCurveTo(hw, hh, hw - R, hh);
  shape.lineTo(-hw + R, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - R);
  shape.lineTo(-hw, -hh + R);
  shape.quadraticCurveTo(-hw, -hh, -hw + R, -hh);

  for (const h of holes) {
    const sx = h.tlx - hw;
    const sy = hh - h.tly;
    const p = new THREE.Path();
    p.absarc(sx, sy, h.r, 0, Math.PI * 2, true);
    shape.holes.push(p);
  }
  return shape;
}

function normalizeShapeUVs(geo, hw, hh, flipU = false) {
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i += 1) {
    const sx = pos.getX(i);
    const sy = pos.getY(i);
    const u = flipU ? (hw - sx) / (2 * hw) : (sx + hw) / (2 * hw);
    const v = (sy + hh) / (2 * hh);
    uv[i * 2] = u;
    uv[i * 2 + 1] = v;
  }
  geo.setAttribute('uv', new geo.attributes.position.constructor(uv, 2));
}

export function createT527BoardSubstrate(THREE, texBase = '/models/tex', maxAniso = 8) {
  const group = new THREE.Group();
  group.name = 'AvaotaA1PCBSubstrate';

  const hw = BOARD_W / 2;
  const hh = BOARD_H / 2;
  const R = BOARD_R;
  const T = BOARD_T;

  // Exact CAD mounting holes from Avaota Pi A_100ASK_1.7 (5x M3 Ø3.30/Ø5.00 + 2x Heatsink Ø2.70/Ø3.50)
  const holes = [
    { tlx: 3.12, tly: 3.02, r: 1.65, padR: 2.5 },
    { tlx: 60.68, tly: 3.07, r: 1.65, padR: 2.5 },
    { tlx: 96.9, tly: 3.17, r: 1.65, padR: 2.5 },
    { tlx: 2.9, tly: 72.0, r: 1.65, padR: 2.5 },
    { tlx: 97.05, tly: 71.98, r: 1.65, padR: 2.5 },
    { tlx: 51.28, tly: 11.7, r: 1.35, padR: 1.75 },
    { tlx: 71.48, tly: 42.57, r: 1.35, padR: 1.75 },
  ];

  const shape = makeRoundedPcbShape(THREE, hw, hh, R, holes);

  // 1. Extruded 8-layer FR-4 core body (visible along routed R3.00mm perimeter & hole walls)
  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: T,
    bevelEnabled: false,
    curveSegments: 20,
  });
  extrudeGeo.rotateX(-Math.PI / 2);
  extrudeGeo.translate(0, -T / 2, 0);

  const edgeMat = new THREE.MeshStandardMaterial({
    color: 0x163a28,
    roughness: 0.62,
    metalness: 0.08,
  });
  const boardMesh = new THREE.Mesh(extrudeGeo, edgeMat);
  boardMesh.castShadow = true;
  boardMesh.receiveShadow = true;
  group.add(boardMesh);

  // 2. Photorealistic Top PCB face (sub-mm homography-rectified real studio photo DSC04142)
  const texLoader = new THREE.TextureLoader();
  const topTex = loadPhotoTexture(THREE, texLoader, `${texBase}/t527-pcb-top.jpg?v=4`, maxAniso);
  const topGeo = new THREE.ShapeGeometry(shape, 20);
  normalizeShapeUVs(topGeo, hw, hh, false);
  topGeo.rotateX(-Math.PI / 2);
  const topFace = new THREE.Mesh(
    topGeo,
    new THREE.MeshStandardMaterial({
      map: topTex,
      roughness: 0.44,
      metalness: 0.08,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  topFace.position.y = T / 2 + 0.012;
  topFace.receiveShadow = true;
  group.add(topFace);

  // 3. Photorealistic Bottom PCB face (rendered from 2,099 real CAD tracks + 679 ENIG pads + 1,151 vias)
  const botTex = loadPhotoTexture(THREE, texLoader, `${texBase}/t527-pcb-bot.jpg?v=4`, maxAniso);
  const botGeo = new THREE.ShapeGeometry(shape, 20);
  normalizeShapeUVs(botGeo, hw, hh, true);
  botGeo.rotateX(-Math.PI / 2);
  // Flip triangle winding & normals so face points cleanly toward -Y while keeping all 7 holes in exact world X/Z!
  const idx = botGeo.index;
  if (idx) {
    for (let i = 0; i < idx.count; i += 3) {
      const b = idx.getX(i + 1);
      const c = idx.getX(i + 2);
      idx.setX(i + 1, c);
      idx.setX(i + 2, b);
    }
    idx.needsUpdate = true;
  }
  const nrm = botGeo.attributes.normal;
  for (let i = 0; i < nrm.count; i += 1) {
    nrm.setY(i, -nrm.getY(i));
  }
  nrm.needsUpdate = true;

  const botFace = new THREE.Mesh(
    botGeo,
    new THREE.MeshStandardMaterial({
      map: botTex,
      roughness: 0.42,
      metalness: 0.14,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  botFace.position.y = -T / 2 - 0.012;
  botFace.receiveShadow = true;
  group.add(botFace);

  // 4. Gleaming ENIG Gold annular rings & through-hole plated barrels
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe3b34c,
    roughness: 0.2,
    metalness: 0.94,
  });
  for (const h of holes) {
    const x = h.tlx - hw;
    const z = h.tly - hh;
    const ringGeo = new THREE.RingGeometry(h.r, h.padR, 32);
    const topRing = new THREE.Mesh(ringGeo, goldMat);
    topRing.rotation.x = -Math.PI / 2;
    topRing.position.set(x, T / 2 + 0.028, z);
    group.add(topRing);

    const botRing = new THREE.Mesh(ringGeo, goldMat);
    botRing.rotation.x = Math.PI / 2;
    botRing.position.set(x, -T / 2 - 0.028, z);
    group.add(botRing);

    const barrelGeo = new THREE.CylinderGeometry(h.r - 0.01, h.r - 0.01, T + 0.04, 28, 1, true);
    const barrelMat = goldMat.clone();
    barrelMat.side = THREE.BackSide;
    const barrel = new THREE.Mesh(barrelGeo, barrelMat);
    barrel.position.set(x, 0, z);
    group.add(barrel);
  }

  return group;
}

export function createT527CustomModules(THREE, texBase = '/models/tex', maxAniso = 8) {
  const group = new THREE.Group();
  group.name = 'AvaotaA1StudioDetails';
  const texLoader = new THREE.TextureLoader();

  // Helper to place a real studio-cropped chip/shield top decal flush onto its CAD 3D package
  const addTopDecal = (fname, w, h, x, y, z, matOpts = {}) => {
    const tex = loadPhotoTexture(THREE, texLoader, `${texBase}/${fname}?v=4`, maxAniso);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: matOpts.roughness ?? 0.42,
        metalness: matOpts.metalness ?? 0.15,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  // 1. U14 Allwinner T527 brushed aluminum IHS (real macro photo crop!)
  addTopDecal('t527-chip-soc.jpg', 16.5, 16.5, 11.44, 2.06, -10.64, {
    roughness: 0.28,
    metalness: 0.56,
  });

  // 2. UD1 SKhynix LPDDR4 package top
  addTopDecal('t527-chip-ddr.jpg', 11.1, 14.7, -12.1, 1.73, -9.59, {
    roughness: 0.48,
    metalness: 0.08,
  });

  // 3. U8 SEC eMMC 5.1 package top
  addTopDecal('t527-chip-emmc.jpg', 12.6, 11.1, -10.58, 1.64, 4.86, {
    roughness: 0.48,
    metalness: 0.08,
  });

  // 4. U9 AW869C Wi-Fi 6 + BT 5.4 stamped RF shield
  addTopDecal('t527-chip-wifi.jpg', 11.5, 11.5, -28.46, 2.34, -23.03, {
    roughness: 0.28,
    metalness: 0.68,
  });

  // 5. RJ1 & RJ2 HanRun HR911130A laser-stamped metallic RJ45 roofs (Y_top = 0.80 + 14.30 = 15.10)
  addTopDecal('t527-rj45-top.jpg', 15.6, 21.8, 17.4, 15.14, 30.05, {
    roughness: 0.24,
    metalness: 0.78,
  });
  addTopDecal('t527-rj45-top.jpg', 15.6, 21.8, 35.86, 15.14, 30.07, {
    roughness: 0.24,
    metalness: 0.78,
  });

  // 6. TFT1 1.14" 240x135 IPS display module — flush-seated on PCB (Y_bot = BOARD_T/2 = 0.80 mm)
  // Exact EasyEDA Pro CAD TFT1 footprint: X=[32.01..49.60] (cx=40.805, W=17.59), Z=[-23.30..+7.54] (cz=-7.880, L=30.84)
  const tftGroup = new THREE.Group();
  tftGroup.position.set(40.805, BOARD_T / 2, -7.88);

  // Main ultra-slim dark-anodized LCD metal/polymer chassis sitting 100% flush on the PCB (Y=0.80..1.84 mm)
  const tftChassis = new THREE.Mesh(
    new THREE.BoxGeometry(17.58, 1.04, 30.82),
    new THREE.MeshStandardMaterial({ color: 0x161a20, roughness: 0.36, metalness: 0.3 })
  );
  tftChassis.position.y = 0.52;
  tftChassis.castShadow = true;
  tftChassis.receiveShadow = true;
  tftGroup.add(tftChassis);

  // Stepped black polarizer & tempered IPS glass panel (matches CAD mtl57: X=[32.27..49.30], Z=[-22.38..+4.53])
  const tftGlassBlock = new THREE.Mesh(
    new THREE.BoxGeometry(17.08, 0.24, 27.18),
    new THREE.MeshStandardMaterial({ color: 0x0c1016, roughness: 0.2, metalness: 0.1 })
  );
  tftGlassBlock.position.set(0, 1.16, -1.42);
  tftGlassBlock.castShadow = true;
  tftGlassBlock.receiveShadow = true;
  tftGroup.add(tftGlassBlock);

  // Piano-black specular IPS top glass surface (physical off-state reflective display)
  const tftGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(17.02, 27.12),
    new THREE.MeshPhysicalMaterial({
      color: 0x05080d,
      roughness: 0.06,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.92,
    })
  );
  tftGlass.rotation.x = -Math.PI / 2;
  tftGlass.position.set(0, 1.286, -1.42);
  tftGroup.add(tftGlass);

  // Authentic 1.14" 135x240 active IPS viewport window (14.86 x 24.91 mm)
  const tftViewport = new THREE.Mesh(
    new THREE.PlaneGeometry(14.86, 24.91),
    new THREE.MeshPhysicalMaterial({
      color: 0x090e16,
      roughness: 0.05,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })
  );
  tftViewport.rotation.x = -Math.PI / 2;
  tftViewport.position.set(0, 1.292, -1.52);
  tftGroup.add(tftViewport);

  // Authentic recessed ST7789V COG driver IC glass chin (matches CAD mtl58: Z=[+4.48..+7.02], textured from real DSC04142 macro!)
  const tftChinTex = loadPhotoTexture(THREE, texLoader, `${texBase}/t527-tft-chin.jpg?v=4`, maxAniso);
  const tftChinBase = new THREE.Mesh(
    new THREE.BoxGeometry(17.08, 0.14, 2.98),
    new THREE.MeshStandardMaterial({ color: 0x102033, roughness: 0.25, metalness: 0.18 })
  );
  tftChinBase.position.set(0, 1.11, 13.68);
  tftGroup.add(tftChinBase);

  const tftChinTop = new THREE.Mesh(
    new THREE.PlaneGeometry(17.04, 2.94),
    new THREE.MeshPhysicalMaterial({
      map: tftChinTex,
      roughness: 0.14,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
  );
  tftChinTop.rotation.x = -Math.PI / 2;
  tftChinTop.position.set(0, 1.186, 13.68);
  tftGroup.add(tftChinTop);

  // Tightly folded EMI-shielded dark FPC flex bend at bottom lip (sits flush on PCB, matches DSC04142)
  const tftFpc = new THREE.Mesh(
    new THREE.BoxGeometry(10.2, 0.42, 0.64),
    new THREE.MeshStandardMaterial({ color: 0x261d17, roughness: 0.42, metalness: 0.22 })
  );
  tftFpc.position.set(0.3, 0.21, 15.52);
  tftGroup.add(tftFpc);
  group.add(tftGroup);

  // 7. Authentic Avaota-A1 color-coded 40-Pin GPIO header sleeves (H1: 2×20 @ 2.54mm pitch, TL_X=[6.62..57.42], TL_Y=[0.53..5.53])
  const pinSleeveGeo = new THREE.BoxGeometry(2.44, 2.52, 2.44);
  const matCache = new Map();
  const getSleeveMat = (hex) => {
    if (!matCache.has(hex)) {
      matCache.set(
        hex,
        new THREE.MeshStandardMaterial({
          color: hex,
          roughness: 0.44,
          metalness: 0.04,
        })
      );
    }
    return matCache.get(hex);
  };

  const firstColX = 7.89 - BOARD_W / 2; // Pin 1/2 X in board-centered mm
  const evenRowZ = 1.77 - BOARD_H / 2;  // Top row (Pin 2,4,...,40)
  const oddRowZ = 4.31 - BOARD_H / 2;   // Bottom row (Pin 1,3,...,39)
  const sleeveY = BOARD_T / 2 + 2.52 / 2;

  for (let col = 0; col < 20; col += 1) {
    const px = firstColX + col * 2.54;
    const oddPin = col * 2 + 1;
    const evenPin = col * 2 + 2;

    const oddMesh = new THREE.Mesh(pinSleeveGeo, getSleeveMat(getGpioPinColor(oddPin)));
    oddMesh.position.set(px, sleeveY, oddRowZ);
    oddMesh.castShadow = true;
    oddMesh.receiveShadow = true;
    group.add(oddMesh);

    const evenMesh = new THREE.Mesh(pinSleeveGeo, getSleeveMat(getGpioPinColor(evenPin)));
    evenMesh.position.set(px, sleeveY, evenRowZ);
    evenMesh.castShadow = true;
    evenMesh.receiveShadow = true;
    group.add(evenMesh);
  }

  return group;
}

export default function T527Board3DViewer() {
  const glbUrl = useBaseUrl('/models/avaota-a1-t527-parts.glb?v=4');
  const texBaseUrl = useBaseUrl('/models/tex');

  const wrapRef = useRef(null);
  const mountRef = useRef(null);
  const apiRef = useRef(null);

  const [loadPct, setLoadPct] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [activePreset, setActivePreset] = useState('iso');
  const [activeFocus, setActiveFocus] = useState(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const flyTo = useCallback((pos, target, presetId = null, focusItem = null) => {
    setActivePreset(presetId);
    setActiveFocus(focusItem);
    if (apiRef.current) {
      apiRef.current.flyTo(pos, target);
    }
  }, []);

  const toggleAutoRotate = useCallback(() => {
    setAutoRotate((prev) => {
      const next = !prev;
      if (apiRef.current) apiRef.current.setAutoRotate(next);
      return next;
    });
  }, []);

  const toggleWireframe = useCallback(() => {
    setWireframe((prev) => {
      const next = !prev;
      if (apiRef.current) apiRef.current.setWireframe(next);
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = wrapRef.current;
    if (!el || typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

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
      try {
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
          scene.background = new THREE.Color(isDark() ? 0x0d1520 : 0xf4f7fb);
        };
        syncBg();

        const width = container.clientWidth || 780;
        const height = container.clientHeight || 480;
        const camera = new THREE.PerspectiveCamera(35, width / height, 0.5, 1000);
        camera.position.set(56, 70, 94);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.06;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Full-strength studio HDR reflections for gleaming stainless steel RJ45 / DP / HDMI / USB3 & ENIG gold
        pmrem = new THREE.PMREMGenerator(renderer);
        envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 1.0;

        // Balanced 3-point hardware studio lighting
        const hemi = new THREE.HemisphereLight(0xf8fafc, 0x334155, 0.58);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight(0xfffdf8, 1.38);
        keyLight.position.set(68, 125, 82);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.camera.near = 20;
        keyLight.shadow.camera.far = 300;
        const sc = 78;
        keyLight.shadow.camera.left = -sc;
        keyLight.shadow.camera.right = sc;
        keyLight.shadow.camera.top = sc;
        keyLight.shadow.camera.bottom = -sc;
        keyLight.shadow.bias = -0.0004;
        keyLight.shadow.normalBias = 0.03;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xe0f2fe, 0.72);
        rimLight.position.set(-78, 52, -88);
        scene.add(rimLight);

        const bottomFill = new THREE.DirectionalLight(0xe2e8f0, 0.62);
        bottomFill.position.set(-36, -98, 48);
        scene.add(bottomFill);

        // Soft ambient-occlusion contact shadow + subtle engineering grid underneath
        const shadowPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(148, 118),
          new THREE.MeshBasicMaterial({
            map: createSoftShadowTexture(THREE),
            transparent: true,
            depthWrite: false,
          })
        );
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = -5.6;
        scene.add(shadowPlane);

        const grid = new THREE.GridHelper(190, 19, 0x94a3b8, 0xcbd5e1);
        grid.position.y = -5.8;
        grid.material.opacity = 0.18;
        grid.material.transparent = true;
        scene.add(grid);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.minDistance = 28;
        controls.maxDistance = 270;
        controls.target.set(0, 3.5, 0);
        controls.update();

        const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        const boardRoot = new THREE.Group();
        boardRoot.name = 'AvaotaA1T527Root';
        boardRoot.add(createT527BoardSubstrate(THREE, texBaseUrl, maxAniso));
        boardRoot.add(createT527CustomModules(THREE, texBaseUrl, maxAniso));
        scene.add(boardRoot);

        let anim = null;
        controls.addEventListener('start', () => {
          anim = null;
        });

        apiRef.current = {
          flyTo(pos, target) {
            anim = {
              t: 0,
              fromPos: camera.position.clone(),
              toPos: new THREE.Vector3(...pos),
              fromTgt: controls.target.clone(),
              toTgt: new THREE.Vector3(...target),
            };
          },
          setAutoRotate(flag) {
            controls.autoRotate = flag;
            controls.autoRotateSpeed = 1.6;
          },
          setWireframe(flag) {
            boardRoot.traverse((obj) => {
              if (obj.isMesh && obj.material) {
                const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                mats.forEach((m) => {
                  if ('wireframe' in m) m.wireframe = flag;
                });
              }
            });
          },
        };

        const gltfLoader = new GLTFLoader();
        gltfLoader.load(
          glbUrl,
          (gltf) => {
            if (disposed) return;
            gltf.scene.traverse((obj) => {
              if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
              }
            });
            boardRoot.add(gltf.scene);
            setLoadPct(100);
            setLoaded(true);
          },
          (xhr) => {
            if (disposed) return;
            if (xhr.total > 0) {
              setLoadPct(Math.min(95, Math.round((xhr.loaded / xhr.total) * 95)));
            }
          },
          (err) => {
            if (disposed) return;
            setErrMsg('3D 模型加载失败，请刷新页面重试。');
            console.error('[T527Board3DViewer] GLB load error:', err);
          }
        );

        resizeObs = new ResizeObserver((entries) => {
          if (disposed || !renderer) return;
          const rect = entries[0]?.contentRect;
          if (!rect || rect.width < 10 || rect.height < 10) return;
          camera.aspect = rect.width / rect.height;
          camera.updateProjectionMatrix();
          renderer.setSize(rect.width, rect.height, false);
        });
        resizeObs.observe(container);

        themeObs = new MutationObserver(syncBg);
        themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        const tick = () => {
          if (disposed) return;
          rafId = requestAnimationFrame(tick);
          if (anim) {
            anim.t = Math.min(1, anim.t + 0.055);
            const ease = 1 - Math.pow(1 - anim.t, 3);
            camera.position.lerpVectors(anim.fromPos, anim.toPos, ease);
            controls.target.lerpVectors(anim.fromTgt, anim.toTgt, ease);
            if (anim.t >= 1) anim = null;
          }
          controls.update();
          renderer.render(scene, camera);
        };
        tick();
      } catch (e) {
        if (!disposed) {
          setErrMsg('当前浏览器环境不支持 WebGL 3D 渲染。');
          console.error('[T527Board3DViewer] init error:', e);
        }
      }
    }

    init();

    return () => {
      disposed = true;
      apiRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObs?.disconnect();
      themeObs?.disconnect();
      controls?.dispose();
      envRT?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
    };
  }, [glbUrl, texBaseUrl]);

  return (
    <section
      ref={wrapRef}
      className={styles.viewerCard}
      aria-label="Avaota-A1 T527 开发板 3D 结构预览"
    >
      <div className={styles.toolbar}>
        <div className={styles.presetGroup} role="group" aria-label="预设视角">
          {CAMERA_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`${styles.btn} ${activePreset === p.id ? styles.btnActive : ''}`}
              aria-pressed={activePreset === p.id}
              onClick={() => flyTo(p.pos, p.target, p.id, null)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className={styles.actionGroup} role="group" aria-label="视图控制">
          <button
            type="button"
            className={`${styles.btn} ${autoRotate ? styles.btnActive : ''}`}
            aria-pressed={autoRotate}
            onClick={toggleAutoRotate}
          >
            自动旋转
          </button>
          <button
            type="button"
            className={`${styles.btn} ${wireframe ? styles.btnActive : ''}`}
            aria-pressed={wireframe}
            onClick={toggleWireframe}
          >
            线框网格
          </button>
          <button
            type="button"
            className={styles.btn}
            aria-pressed={isFullscreen}
            onClick={toggleFullscreen}
          >
            {isFullscreen ? '退出全屏' : '全屏查看'}
          </button>
        </div>
      </div>

      <div className={styles.stageWrap}>
        <div ref={mountRef} className={styles.canvasHost} />

        {!loaded && !errMsg && (
          <div className={styles.overlay} role="status" aria-live="polite">
            <div className={styles.loaderBox}>
              <div className={styles.loaderTitle}>正在加载 3D 硬件模型… {loadPct}%</div>
              <div className={styles.progressTrack}>
                <div className={styles.progressBar} style={{ width: `${Math.max(8, loadPct)}%` }} />
              </div>
              <div className={styles.loaderSub}>100.00 × 75.00 mm · Avaota-A1 T527 整板 3D 模型</div>
            </div>
          </div>
        )}

        {errMsg && (
          <div className={styles.overlay} role="alert">
            <div className={styles.loaderBox}>
              <div className={styles.loaderTitle}>{errMsg}</div>
              <div className={styles.loaderSub}>可参考下方 2D 等比机械尺寸图与安装孔坐标表。</div>
            </div>
          </div>
        )}

        {activeFocus && (
          <div className={styles.focusBadge}>
            <strong>{activeFocus.label}</strong>
            <span>{activeFocus.info}</span>
          </div>
        )}
      </div>

      <div className={styles.focusBar} role="group" aria-label="快速定位主要接口">
        <span className={styles.focusLabel}>快速定位：</span>
        {FOCUS_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.chip} ${activeFocus?.id === item.id ? styles.chipActive : ''}`}
            onClick={() => flyTo(item.pos, item.target, null, item)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.statusBar}>
        <span>
          整板 3D 包络：<strong>100.00 × 81.63 × 22.28 mm</strong>（顶面最高 +18.15 mm · 背面最深 -2.53 mm）
        </span>
        <span className={styles.hint}>左键旋转 · 右键平移 · 滚轮缩放</span>
      </div>
    </section>
  );
}
