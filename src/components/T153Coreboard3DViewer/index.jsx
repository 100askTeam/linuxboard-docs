import React, { useEffect, useRef, useState, useCallback } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../T153Board3DViewer/styles.module.css';

// Camera presets in mm (mCore-T153MX centered at 0,0,0: X,Z in [-15.95..+15.95], Y in [-0.50..+1.72])
const CAMERA_PRESETS = [
  { id: 'iso', label: '三维等轴', pos: [26, 30, 36], target: [0, 0.4, 0] },
  { id: 'top', label: '正面俯视', pos: [0, 62, 4], target: [0, 0.4, 0] },
  { id: 'bottom', label: '背面走线', pos: [0, -62, -4], target: [0, -0.4, 0] },
  { id: 'edge', label: '邮票孔侧视', pos: [-34, 9, 14], target: [-6, 0.5, 2] },
];

// Key hardware focus points (exact mm coordinates on mCore-T153MX)
const FOCUS_ITEMS = [
  { id: 't153', label: 'T153 主控芯片', pos: [-6, 20, 11], target: [-4.8, 1.0, -4.8], info: 'Allwinner T153 MX-BCX · 四核 Cortex-A7 + RISC-V E907（13.0 × 13.0 mm FBGA）' },
  { id: 'ddr4', label: 'DDR4 内存', pos: [14, 20, 10], target: [8.9, 1.0, -4.9], info: '高速 DDR4 颗粒（7.5 × 13.0 mm FBGA · 支持 2GB / 4GB SKU）' },
  { id: 'emmc', label: 'eMMC 存储', pos: [12, 20, 22], target: [7.6, 1.0, 9.0], info: '工业级 eMMC 5.1 存储芯片（13.0 × 11.5 mm FBGA · 支持 32GB / 64GB SKU）' },
  { id: 'pmic', label: 'PMIC 电源阵列', pos: [-16, 15, 22], target: [-8.2, 1.0, 9.8], info: '4 路一体成型功率电感 + 双路降压电源芯片（单路 5V 输入自动生成多路内核/DDR/IO 电源）' },
  { id: 'stamps', label: '晶振与邮票孔', pos: [-28, 11, 4], target: [-13.5, 0.6, -2.5], info: '24 MHz 主晶振 + 32.768 kHz RTC 晶振 · 四边 140-Pin 0.85 mm 沉金邮票孔' },
];

export default function T153Coreboard3DViewer() {
  const wrapRef = useRef(null);
  const mountRef = useRef(null);
  const apiRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [errMsg, setErrMsg] = useState('');
  const [activePreset, setActivePreset] = useState('iso');
  const [activeFocus, setActiveFocus] = useState(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const glbUrl = useBaseUrl('/models/mcore-t153mx.glb?v=3');

  const flyTo = useCallback((pos, target, presetId = null, focusObj = null) => {
    setActivePreset(presetId);
    setActiveFocus(focusObj);
    apiRef.current?.flyTo(pos, target);
  }, []);

  const toggleAutoRotate = useCallback(() => {
    setAutoRotate((prev) => {
      const next = !prev;
      apiRef.current?.setAutoRotate(next);
      return next;
    });
  }, []);

  const toggleWireframe = useCallback(() => {
    setWireframe((prev) => {
      const next = !prev;
      apiRef.current?.setWireframe(next);
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;
    let renderer = null;
    let controls = null;
    let resizeObs = null;
    let themeObs = null;
    let envRT = null;
    let pmrem = null;

    async function init() {
      try {
        const [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
          import('three'),
          import('three/examples/jsm/controls/OrbitControls.js'),
          import('three/examples/jsm/loaders/GLTFLoader.js'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
        ]);
        if (disposed || !container) return;

        const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(isDark() ? 0x0f172a : 0xf6f8fb);

        const w = container.clientWidth || 760;
        const h = container.clientHeight || 460;

        const camera = new THREE.PerspectiveCamera(34, w / h, 0.2, 400);
        camera.position.set(...CAMERA_PRESETS[0].pos);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Studio reflections for metallic gold castellated pads, crystal lids, MLCC end caps
        pmrem = new THREE.PMREMGenerator(renderer);
        envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.85;

        const hemi = new THREE.HemisphereLight(0xffffff, 0x334155, 0.65);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
        keyLight.position.set(35, 55, 40);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 5;
        keyLight.shadow.camera.far = 160;
        const sc = 26;
        keyLight.shadow.camera.left = -sc;
        keyLight.shadow.camera.right = sc;
        keyLight.shadow.camera.top = sc;
        keyLight.shadow.camera.bottom = -sc;
        keyLight.shadow.bias = -0.0004;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.6);
        fillLight.position.set(-35, -30, -30);
        scene.add(fillLight);

        const grid = new THREE.GridHelper(72, 18, 0x94a3b8, 0xcbd5e1);
        grid.position.y = -3.8;
        grid.material.opacity = 0.22;
        grid.material.transparent = true;
        scene.add(grid);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.minDistance = 12;
        controls.maxDistance = 120;
        controls.target.set(...CAMERA_PRESETS[0].target);
        controls.update();

        const root = new THREE.Group();
        root.name = 'mCoreT153MXRoot';
        scene.add(root);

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
            controls.autoRotateSpeed = 1.8;
          },
          setWireframe(flag) {
            root.traverse((obj) => {
              if (obj.isMesh && obj.material) {
                const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                mats.forEach((m) => {
                  if ('wireframe' in m) m.wireframe = flag;
                });
              }
            });
          },
        };

        const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        const gltfLoader = new GLTFLoader();
        gltfLoader.load(
          glbUrl,
          (gltf) => {
            if (disposed) return;
            gltf.scene.traverse((obj) => {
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
            root.add(gltf.scene);
            setLoadPct(100);
            setLoaded(true);
          },
          (xhr) => {
            if (disposed) return;
            if (xhr.total > 0) {
              setLoadPct(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
            }
          },
          (err) => {
            if (disposed) return;
            console.error('[T153Coreboard3DViewer] GLB load error:', err);
            setErrMsg('核心板 3D 模型加载失败，请刷新页面重试。');
          }
        );

        resizeObs = new ResizeObserver(() => {
          if (disposed || !container || !renderer) return;
          const nw = container.clientWidth || 760;
          const nh = container.clientHeight || 460;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        resizeObs.observe(container);

        themeObs = new MutationObserver(() => {
          scene.background = new THREE.Color(isDark() ? 0x0f172a : 0xf6f8fb);
        });
        themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        const animate = () => {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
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
        animate();
      } catch (e) {
        if (!disposed) {
          setErrMsg('当前浏览器环境不支持 WebGL 3D 渲染。');
          console.error('[T153Coreboard3DViewer] init error:', e);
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
  }, [glbUrl]);

  return (
    <section
      ref={wrapRef}
      className={styles.viewerCard}
      aria-label="mCore-T153MX 核心板 3D 结构预览"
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
              <div className={styles.loaderTitle}>正在加载核心板 3D 模型… {loadPct}%</div>
              <div className={styles.progressTrack}>
                <div className={styles.progressBar} style={{ width: `${Math.max(8, loadPct)}%` }} />
              </div>
              <div className={styles.loaderSub}>32.00 × 32.00 mm · 140-Pin 0.85 mm 沉金邮票孔</div>
            </div>
          </div>
        )}

        {errMsg && (
          <div className={styles.overlay} role="alert">
            <div className={styles.loaderBox}>
              <div className={styles.loaderTitle}>{errMsg}</div>
              <div className={styles.loaderSub}>可参考下方封装规格表与 140-Pin 引脚总表。</div>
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

      <div className={styles.focusBar} role="group" aria-label="快速定位核心器件">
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
        <span>核心板 3D 外形：<strong>32.00 × 32.00 × 2.82 mm</strong>（PCB 板厚 1.60 mm · 140-Pin 0.85 mm 邮票孔）</span>
        <span className={styles.hint}>左键旋转 · 右键平移 · 滚轮缩放</span>
      </div>
    </section>
  );
}
