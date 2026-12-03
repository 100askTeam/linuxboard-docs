import React, { useEffect, useRef, useState, useCallback } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Camera presets in mm (board centered at 0,0,0: X in [-48.5..48.5], Y in [-0.8..+0.8], Z in [-38.5..38.5])
const CAMERA_PRESETS = [
  { id: 'iso', label: '三维等轴', pos: [58, 72, 92], target: [0, 2, 0] },
  { id: 'top', label: '正面俯视', pos: [0, 128, 12], target: [0, 0, 0] },
  { id: 'bottom', label: '背面双 4G', pos: [0, -125, -14], target: [0, -2, 0] },
  { id: 'front', label: '前侧接口', pos: [0, 22, 118], target: [0, 4, 24] },
  { id: 'left', label: '左侧总线', pos: [-112, 26, 12], target: [-36, 4, 0] },
];

// Key hardware focus points (exact PCB coordinates relative to board center 48.5, 38.5 mm)
const FOCUS_ITEMS = [
  { id: 'core', label: 'mCore-T153MX 核心板', pos: [-18, 48, 22], target: [-6.65, 2.2, -8.33], info: 'J1 · 32.00×32.00 mm · 140-Pin 0.85 mm 邮票孔核心板' },
  { id: 'eth', label: 'J11/J12 双千兆网口', pos: [30, 32, 82], target: [28.15, 7, 29], info: '双 HR911130C 带变压器 RJ45（伸出前边 +3.08 mm）' },
  { id: 'bus', label: 'J4 工业总线端子', pos: [-82, 34, 6], target: [-42.8, 5, -10.6], info: 'KF2EDGR-3.81-10P · 双 CAN FD + 双 RS485（伸出左边 +2.37 mm）' },
  { id: 'usb', label: 'DC1 / USB2 / USB1', pos: [-22, 28, 86], target: [-20, 6, 32], info: '12V 主供电、立式 Type-C (OTG+UART0)、双层 Type-A Host' },
  { id: '4g', label: '背面双 4G + SIM', pos: [-18, -88, -28], target: [-10, -4, -4], info: '背面 M1/M2 矮型 Mini-PCIe 插槽 + J2/J3 Nano SIM 卡座（距板底约 4.2 mm）' },
];

// Real silkscreen strings extracted from OmniGate-T153 PCB (Top-Left mm)
const TOP_SILKSCREEN = [
  { x: 41.85, y: 12.2, text: 'DshanPi OmniGate', size: 32, bold: true },
  { x: 41.85, y: 49.4, text: 'Embedded IoT Edge Gateway', size: 22 },
  { x: 86.4, y: 57.2, text: 'Ethernet 0', size: 22, bold: true },
  { x: 66.9, y: 57.2, text: 'Ethernet 1', size: 22, bold: true },
  { x: 36.5, y: 61.1, text: 'USB HOST', size: 21, bold: true },
  { x: 23.4, y: 62.6, text: 'OTG+UART0', size: 17 },
  { x: 11.9, y: 65.2, text: 'DC IN', size: 21, bold: true },
  { x: 24.6, y: 9.6, text: 'TF Card', size: 20 },
  { x: 54.8, y: 3.1, text: 'MIPI CSI', size: 20 },
  { x: 73.3, y: 5.5, text: 'WIFI', size: 19 },
  { x: 80.2, y: 4.5, text: '5V', size: 17 },
  { x: 82.8, y: 4.5, text: 'DO', size: 17 },
  { x: 85.4, y: 4.5, text: 'GND', size: 17 },
  { x: 92.2, y: 9.6, text: 'SPI LCD', size: 18 },
  { x: 92.2, y: 26.6, text: 'MIPI DSI', size: 18 },
  { x: 83.2, y: 13.5, text: 'RGB LCD', size: 18 },
  { x: 16.4, y: 28.4, text: 'Speaker', size: 18 },
  { x: 29.9, y: 51.3, text: 'RESET', size: 18 },
  { x: 40.2, y: 51.3, text: 'FEL', size: 18 },
  { x: 51.3, y: 64.2, text: 'LED', size: 18 },
  { x: 9.5, y: 11.2, text: '5V', size: 17 },
  { x: 10.6, y: 14.8, text: 'CAN0_H', size: 16 },
  { x: 10.6, y: 18.6, text: 'CAN0_L', size: 16 },
  { x: 10.6, y: 22.4, text: 'CAN1_H', size: 16 },
  { x: 10.6, y: 26.2, text: 'CAN1_L', size: 16 },
  { x: 10.8, y: 30.0, text: '485_B1', size: 16 },
  { x: 10.8, y: 33.8, text: '485_A1', size: 16 },
  { x: 10.8, y: 37.6, text: '485_B2', size: 16 },
  { x: 10.8, y: 41.4, text: '485_A2', size: 16 },
  { x: 10.0, y: 45.2, text: 'GND', size: 17 },
  { x: 6.2, y: 59.8, text: 'KEY1', size: 16 },
  { x: 6.2, y: 66.4, text: 'KEY2', size: 16 },
  { x: 6.2, y: 73.0, text: 'KEY3', size: 16 },
];

const BOT_SILKSCREEN = [
  { x: 52.5, y: 8.5, text: 'SIM_CARD2', size: 22, bold: true },
  { x: 84.8, y: 8.5, text: 'SIM_CARD1', size: 22, bold: true },
  { x: 42.2, y: 59.8, text: '4G_2 (Mini-PCIe)', size: 23, bold: true },
  { x: 74.5, y: 59.8, text: '4G_1 (Mini-PCIe)', size: 23, bold: true },
];

function createSilkscreenTexture(THREE, items, isBottom = false) {
  const W = 2048;
  const H = Math.round((77 / 97) * W);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(241, 245, 249, 0.92)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const it of items) {
    const cx = (it.x / 97.0) * W;
    const cy = (it.y / 77.0) * H;
    ctx.font = `${it.bold ? '700' : '600'} ${it.size}px "Segoe UI", "PingFang SC", sans-serif`;
    ctx.fillText(it.text, cx, cy);
  }

  // Subtle white outline box around J1 coreboard on top side only
  if (!isBottom) {
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.45)';
    ctx.lineWidth = 3;
    const sx = (25.4 / 97) * W;
    const sy = (13.7 / 77) * H;
    const sw = (32.9 / 97) * W;
    const sh = (32.9 / 77) * H;
    ctx.strokeRect(sx, sy, sw, sh);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createBoardSubstrate(THREE) {
  const group = new THREE.Group();
  group.name = 'PCBSubstrate';

  const BW = 97.0;
  const BH = 77.0;
  const R = 1.5;
  const T = 1.6;
  const hw = BW / 2;
  const hh = BH / 2;

  // Rounded rectangle PCB outline in 2D shape coordinates (shape X = board X, shape Y = -board Z)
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

  // 4× Ø3.80 mm main mounting holes + 4× Ø2.70 mm Mini-PCIe standoff holes
  const holes = [
    { tlx: 3.5, tly: 3.5, r: 1.9, padR: 3.0 },
    { tlx: 93.5, tly: 3.5, r: 1.9, padR: 3.0 },
    { tlx: 3.5, tly: 52.5, r: 1.9, padR: 3.0 },
    { tlx: 93.5, tly: 52.5, r: 1.9, padR: 3.0 },
    { tlx: 10.37, tly: 3.1, r: 1.35, padR: 2.25 },
    { tlx: 34.57, tly: 3.1, r: 1.35, padR: 2.25 },
    { tlx: 42.76, tly: 3.1, r: 1.35, padR: 2.25 },
    { tlx: 66.96, tly: 3.1, r: 1.35, padR: 2.25 },
  ];

  for (const h of holes) {
    const sx = h.tlx - hw;
    const sy = hh - h.tly;
    const p = new THREE.Path();
    p.absarc(sx, sy, h.r, 0, Math.PI * 2, true);
    shape.holes.push(p);
  }

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: T,
    bevelEnabled: false,
    curveSegments: 16,
  });
  // Rotate so shape +Y maps to -Z (Top edge of PCB) and extrude depth along +Y from -0.80 to +0.80
  extrudeGeo.rotateX(-Math.PI / 2);
  extrudeGeo.translate(0, -T / 2, 0);

  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x171b22,
    roughness: 0.42,
    metalness: 0.12,
  });
  const boardMesh = new THREE.Mesh(extrudeGeo, pcbMat);
  boardMesh.castShadow = true;
  boardMesh.receiveShadow = true;
  group.add(boardMesh);

  // ENIG Gold annular rings & through-hole plated barrels
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd9a841,
    roughness: 0.24,
    metalness: 0.92,
  });
  for (const h of holes) {
    const x = h.tlx - hw;
    const z = h.tly - hh;
    const ringGeo = new THREE.RingGeometry(h.r, h.padR, 28);
    const topRing = new THREE.Mesh(ringGeo, goldMat);
    topRing.rotation.x = -Math.PI / 2;
    topRing.position.set(x, T / 2 + 0.025, z);
    group.add(topRing);

    const botRing = new THREE.Mesh(ringGeo, goldMat);
    botRing.rotation.x = Math.PI / 2;
    botRing.position.set(x, -T / 2 - 0.025, z);
    group.add(botRing);

    const barrelGeo = new THREE.CylinderGeometry(h.r - 0.01, h.r - 0.01, T + 0.03, 24, 1, true);
    const barrelMat = goldMat.clone();
    barrelMat.side = THREE.BackSide;
    const barrel = new THREE.Mesh(barrelGeo, barrelMat);
    barrel.position.set(x, 0, z);
    group.add(barrel);
  }

  // J14 3-Pin 2.54 mm gold pads (5V / DO / GND) on top-right edge
  const j14Geo = new THREE.BoxGeometry(1.6, 0.08, 2.6);
  for (const dx of [-2.54, 0, 2.54]) {
    const pad = new THREE.Mesh(j14Geo, goldMat);
    pad.position.set(82.87 - hw + dx, T / 2 + 0.02, 1.72 - hh);
    group.add(pad);
  }

  // Crisp Top & Bottom silkscreen layers
  const topTex = createSilkscreenTexture(THREE, TOP_SILKSCREEN, false);
  const topSilk = new THREE.Mesh(
    new THREE.PlaneGeometry(BW, BH),
    new THREE.MeshBasicMaterial({ map: topTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  topSilk.rotation.x = -Math.PI / 2;
  topSilk.position.y = T / 2 + 0.035;
  group.add(topSilk);

  const botTex = createSilkscreenTexture(THREE, BOT_SILKSCREEN, true);
  const botSilk = new THREE.Mesh(
    new THREE.PlaneGeometry(BW, BH),
    new THREE.MeshBasicMaterial({ map: botTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
  );
  botSilk.rotation.set(Math.PI / 2, 0, Math.PI);
  botSilk.position.y = -T / 2 - 0.035;
  group.add(botSilk);

  return group;
}

export function createCustomModules(THREE) {
  const group = new THREE.Group();
  group.name = 'CustomModules';
  const hw = 97.0 / 2;
  const hh = 77.0 / 2;
  const topY = 0.8;

  // 1. U8 AIC8800D80 Wi-Fi 6 / BT 5 Shielded Module (TL 71.77, 19.00 mm)
  const wifiGroup = new THREE.Group();
  wifiGroup.position.set(71.77 - hw, topY, 19.0 - hh);
  const wifiBase = new THREE.Mesh(
    new THREE.BoxGeometry(12.2, 0.5, 12.2),
    new THREE.MeshStandardMaterial({ color: 0x1b4332, roughness: 0.5, metalness: 0.1 })
  );
  wifiBase.position.y = 0.25;
  wifiGroup.add(wifiBase);

  const wifiShield = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 1.55, 11.4),
    new THREE.MeshStandardMaterial({ color: 0xd4d8de, roughness: 0.26, metalness: 0.88 })
  );
  wifiShield.position.y = 0.5 + 1.55 / 2;
  wifiShield.castShadow = true;
  wifiGroup.add(wifiShield);
  group.add(wifiGroup);

  // 3. U12 TMI32080 8A Sync Buck VQFN-18 (TL 16.07, 41.13 mm)
  const u12 = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.85, 3.5),
    new THREE.MeshStandardMaterial({ color: 0x20242c, roughness: 0.44, metalness: 0.12 })
  );
  u12.position.set(16.07 - hw, topY + 0.425, 41.13 - hh);
  u12.castShadow = true;
  group.add(u12);

  return group;
}

export default function T153Board3DViewer() {
  const glbUrl = useBaseUrl('/models/omnigate-t153-parts.glb?v=2');
  const coreGlbUrl = useBaseUrl('/models/mcore-t153mx.glb?v=3');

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
          scene.background = new THREE.Color(isDark() ? 0x0f1722 : 0xf4f7fb);
        };
        syncBg();

        const width = container.clientWidth || 780;
        const height = container.clientHeight || 480;
        const camera = new THREE.PerspectiveCamera(36, width / height, 0.5, 1000);
        camera.position.set(58, 72, 92);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Studio reflections for brushed stainless RJ45/USB shields & gold pads
        pmrem = new THREE.PMREMGenerator(renderer);
        envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = envRT.texture;

        // Soft balanced studio lighting
        const hemi = new THREE.HemisphereLight(0xffffff, 0x475569, 0.65);
        scene.add(hemi);
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
        keyLight.position.set(70, 120, 85);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 20;
        keyLight.shadow.camera.far = 300;
        const sc = 75;
        keyLight.shadow.camera.left = -sc;
        keyLight.shadow.camera.right = sc;
        keyLight.shadow.camera.top = sc;
        keyLight.shadow.camera.bottom = -sc;
        keyLight.shadow.bias = -0.0005;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.55);
        fillLight.position.set(-80, -60, -70);
        scene.add(fillLight);

        // Subtle engineering reference grid underneath
        const grid = new THREE.GridHelper(180, 18, 0x94a3b8, 0xcbd5e1);
        grid.position.y = -8.2;
        grid.material.opacity = 0.24;
        grid.material.transparent = true;
        scene.add(grid);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.minDistance = 28;
        controls.maxDistance = 260;
        controls.target.set(0, 2, 0);
        controls.update();

        // Root board assembly
        const boardRoot = new THREE.Group();
        boardRoot.name = 'OmniGateT153Root';
        boardRoot.add(createBoardSubstrate(THREE));
        boardRoot.add(createCustomModules(THREE));
        scene.add(boardRoot);

        // Smooth camera flight state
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

        // Load real LCSC CAD baseboard components GLB + full 3D mCore-T153MX coreboard GLB
        const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        const gltfLoader = new GLTFLoader();
        let partsDone = false;
        let coreDone = false;
        const markReady = () => {
          if (partsDone && coreDone) {
            setLoadPct(100);
            setLoaded(true);
          }
        };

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
            partsDone = true;
            markReady();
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
            console.error('[T153Board3DViewer] GLB load error:', err);
          }
        );

        gltfLoader.load(
          coreGlbUrl,
          (gltf) => {
            if (disposed) return;
            const som = gltf.scene;
            som.traverse((obj) => {
              if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
                const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                mats.forEach((m) => {
                  if (m.map) {
                    m.map.anisotropy = maxAniso;
                    m.map.needsUpdate = true;
                  }
                });
              }
            });
            // Seated at J1 center (TL 41.85, 30.17 mm -> -6.65, -8.33 mm), 1.60 mm PCB half-height = 0.80 mm
            som.position.set(41.85 - 48.5, 0.8 + 0.8 + 0.04, 30.17 - 38.5);
            som.rotation.y = -Math.PI / 2;
            boardRoot.add(som);
            coreDone = true;
            markReady();
          },
          undefined,
          (err) => {
            if (disposed) return;
            console.error('[T153Board3DViewer] Coreboard GLB load error:', err);
            coreDone = true;
            markReady();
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
          console.error('[T153Board3DViewer] init error:', e);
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
  }, [glbUrl, coreGlbUrl]);

  return (
    <section
      ref={wrapRef}
      className={styles.viewerCard}
      aria-label="OmniGate-T153 底板 3D 结构预览"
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
              <div className={styles.loaderSub}>97.00 × 77.00 mm · OmniGate-T153 整板 3D 模型</div>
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
        <span>整板 3D 包络：<strong>99.24 × 80.00 × 21.14 mm</strong>（顶面最高 +15.30 mm · 背面最深 -4.24 mm）</span>
        <span className={styles.hint}>左键旋转 · 右键平移 · 滚轮缩放</span>
      </div>
    </section>
  );
}
