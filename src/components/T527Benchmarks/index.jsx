import React, { useEffect, useId, useRef, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const VPU_DATA = [
  {
    label: '720p H.264 硬件编码',
    sub: 'libvencoder · 180f 实机流',
    fps: 200.9,
    detail: '0.896s / 180f · High@4.1',
    fillClass: 'fillAmber',
  },
  {
    label: '1080p H.265 硬解',
    sub: '1920×1080 · omxhevcvideodec',
    fps: 188.8,
    detail: '0.636s / 120f · CPU 2.6%',
    fillClass: 'fillTeal',
  },
  {
    label: '1080p H.264 硬解',
    sub: '1920×1080 · omxh264dec',
    fps: 169.3,
    detail: '0.709s / 120f · CPU 4.2%',
    fillClass: 'fillTeal',
  },
  {
    label: '4K H.265 纯硬解',
    sub: '3840×2160 · libvdecoder',
    fps: 71.8,
    detail: '6.686s / 480f · CPU ~2.0%',
    fillClass: 'fillBlue',
  },
  {
    label: '4K H.264 硬解',
    sub: '3840×2160 · omxh264dec',
    fps: 48.5,
    detail: '2.472s / 120f · CPU 2.2%',
    fillClass: 'fillBlue',
  },
  {
    label: '4K H.265 零拷贝播放',
    sub: 'DMA-BUF → Mali-G57 EGL (1080p)',
    fps: 42.9,
    detail: '11.190s / 480f · CPU 2.5%',
    fillClass: 'fillEmerald',
  },
  {
    label: '4K H.264 实屏播放',
    sub: '3840×2160 → xvimagesink',
    fps: 35.0,
    detail: '3.428s / 120f · CPU 11.4%',
    fillClass: 'fillEmerald',
  },
  {
    label: '1080p H.264 硬编',
    sub: 'demoVencoder -f 0 · 6 Mbps',
    fps: 61.2,
    detail: '0.163s / 10f · CPU 6.2%',
    fillClass: 'fillAmber',
  },
  {
    label: '4K H.264 硬编',
    sub: 'demoVencoder · 12 Mbps',
    fps: 17.5,
    detail: '0.286s / 5f · CPU 6.2%',
    fillClass: 'fillAmber',
  },
];

const VIPLITE_PURE_NPU = [
  {
    label: 'MobileNetV2 分类',
    sub: 'mobilenet_v2.nb · 224×224 · Pool 1.15 MB',
    fps: 345.8,
    detail: '均值 2.89 ms · 最小 2.75 ms',
    fillClass: 'fillTeal',
  },
  {
    label: 'YOLOv3 目标检测',
    sub: '4.0.0_Beta.nb · 640×384 YUV · Pool 2.80 MB',
    fps: 87.4,
    detail: '均值 11.45 ms · 最小 11.34 ms',
    fillClass: 'fillPurple',
  },
  {
    label: 'YOLOv5s 目标检测',
    sub: 'yolov5s-sim-640.nb · 640×640 · Pool 6.75 MB',
    fps: 16.8,
    detail: '均值 59.56 ms · 最小 59.37 ms',
    fillClass: 'fillBlue',
  },
];

const GPU_DATA = [
  { label: 'effect2d', sub: '2D 卷积后处理', fps: 507, ms: '1.972 ms' },
  { label: 'bump', sub: '法线凹凸贴图', fps: 478, ms: '2.092 ms' },
  { label: 'texture', sub: '线性纹理采样', fps: 431, ms: '2.320 ms' },
  { label: 'pulsar', sub: '多光源混合渲染', fps: 430, ms: '2.326 ms' },
  { label: 'build', sub: 'VBO 顶点构建', fps: 426, ms: '2.347 ms' },
  { label: 'shading', sub: 'Gouraud 着色器', fps: 376, ms: '2.660 ms' },
  { label: 'ideas', sub: '复杂组合 3D 场景', fps: 277, ms: '3.610 ms' },
];

const NPU_MODELS = [
  {
    title: 'YOLOv3 目标检测',
    model: '4.0.0_Beta.nb · 1.49 MB · 640×384 YUV',
    avgMs: '45.5 ms',
    minMs: '44.4 ms',
    cpu: '9.4%',
    runs: [44.4, 44.8, 44.9, 45.2, 48.4],
    dets: [
      { name: '目标 #1', score: 0.500 },
      { name: '目标 #2', score: 0.467 },
      { name: '目标 #3', score: 0.424 },
    ],
    note: '含模型加载 + VIPCore 推理 + 后处理完整进程耗时',
  },
  {
    title: '人脸检测 + 5 关键点',
    model: 'face_det_v4.0.0_T527.nb · 1.35 MB · 480×480 RGB',
    avgMs: '152.8 ms',
    minMs: '147.0 ms',
    cpu: '10.3%',
    runs: [147.0, 153.2, 154.5, 154.8, 154.7],
    dets: [
      { name: '人脸 #1', score: 0.820 },
      { name: '人脸 #2', score: 0.820 },
      { name: '人脸 #3', score: 0.787 },
    ],
    note: '含 JPEG 软解 + 缩放 + 2.08 MB 内存池初始化 + NPU 推理',
  },
];

const THERMAL_DATA = [
  { name: 'CPU 小核簇', zone: 'cpul_thermal_zone', temp: 47.3 },
  { name: 'CPU 大核簇', zone: 'cpub_thermal_zone', temp: 47.0 },
  { name: 'Mali-G57 GPU', zone: 'gpu_thermal_zone', temp: 45.7 },
  { name: 'VIP9000 NPU', zone: 'npu_thermal_zone', temp: 45.7 },
  { name: 'LPDDR4X 内存', zone: 'ddr_thermal_zone', temp: 47.1 },
  { name: 'AXP PMIC 供电', zone: 'axp2202-usb', temp: 49.7 },
];

const SUMMARY_ROWS = [
  { unit: 'Mali-G57 GPU', item: 'glmark2-es2 (7 场景 X11)', metric: '综合 417 分 · 峰值 507 FPS', cpu: '10.9%', status: '通过' },
  { unit: 'VIP9000 NPU', item: 'YOLOv3 (640×384, 5 轮均值)', metric: '45.5 ms (最小 44.4 ms)', cpu: '9.4%', status: '通过' },
  { unit: 'VIP9000 NPU', item: 'FaceDet+5pt (480×480, 5 轮)', metric: '152.8 ms (检出 3 人脸)', cpu: '10.3%', status: '通过' },
  { unit: 'CedarX VPU', item: '4K H.265 纯硬解 (480 帧)', metric: '71.8 FPS (6.69 s)', cpu: '~2.0%', status: '通过' },
  { unit: 'CedarX VPU', item: '4K H.264 纯硬解 (120 帧)', metric: '48.5 FPS (2.47 s)', cpu: '2.2%', status: '通过' },
  { unit: 'CedarX + EGL', item: '4K H.265 DMA-BUF 零拷贝播放', metric: '42.9 FPS (1080p 全屏)', cpu: '2.5%', status: '通过' },
  { unit: 'CedarX VPU', item: '1080p / 4K H.264 硬编码', metric: '61.2 / 17.5 FPS (含 YUV I/O)', cpu: '6.2%', status: '通过' },
];

const TABS = [
  { id: 'vpu', label: '4K / 1080p 视频编解码' },
  { id: 'gpu', label: 'Mali-G57 GPU 渲染' },
  { id: 'npu', label: 'VIP9000 NPU 推理' },
  { id: 'thermal', label: '温控与全项汇总' },
];

export function T527ComputeBenchmarks() {
  const uid = useId();
  const [active, setActive] = useState('vpu');
  const tabRefs = useRef([]);
  const panelRefs = useRef({});

  // Apply true hidden="until-found" attribute on inactive panels (React coerces hidden prop to boolean)
  useEffect(() => {
    for (const t of TABS) {
      const el = panelRefs.current[t.id];
      if (!el) continue;
      if (active === t.id) {
        el.removeAttribute('hidden');
      } else {
        el.setAttribute('hidden', 'until-found');
      }
    }
  }, [active]);

  // Sync tab selection if browser find-in-page reveals a hidden="until-found" panel
  useEffect(() => {
    const cleanups = [];
    for (const t of TABS) {
      const el = panelRefs.current[t.id];
      if (!el) continue;
      const handler = () => setActive(t.id);
      el.addEventListener('beforematch', handler);
      cleanups.push(() => el.removeEventListener('beforematch', handler));
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const onTabKeyDown = (e, idx) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActive(TABS[next].id);
    const btn = tabRefs.current[next];
    if (btn) {
      btn.focus();
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const maxVpuFps = 215;
  const maxGpuFps = 540;
  const summaryCaptionId = `${uid}-summary-cap`;

  return (
    <section className={styles.benchRoot} aria-label="T527-AvaotaA1 异构算力实测看板">
      <div className={styles.benchHeader}>
        <div className={styles.benchHeaderLeft}>
          <div className={styles.benchTitleRow}>
            <span className={styles.benchBadge}>实机实测</span>
            <h3 className={styles.benchTitle}>T527-AvaotaA1 异构加速基准数据看板</h3>
          </div>
          <span className={styles.benchMeta}>
            Linux 5.15.147 aarch64 · Buildroot 2022.05 · 4 GB LPDDR4X · CMA 64 MB
          </span>
        </div>
        <div className={styles.envPills}>
          <span className={styles.envPill}>Mali-G57 Panfrost</span>
          <span className={styles.envPill}>VIPCore 696 MHz</span>
          <span className={styles.envPill}>CedarX OMX</span>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Mali-G57 GPU 峰值</span>
          <span className={`${styles.kpiValue} ${styles.kpiValueTeal}`}>507 FPS</span>
          <span className={styles.kpiSub}>glmark2-es2 7 场景 417 分 · CPU 10.9%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>VIP9000 NPU 推理</span>
          <span className={`${styles.kpiValue} ${styles.kpiValuePurple}`}>45.5 ms</span>
          <span className={styles.kpiSub}>YOLOv3 640×384 单次运行均值 · CPU 9.4%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>4K H.265 硬件解码</span>
          <span className={`${styles.kpiValue} ${styles.kpiValueBlue}`}>71.8 FPS</span>
          <span className={styles.kpiSub}>3840×2160 纯硬解 · 零拷贝播放 CPU 2.5%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>满载核心温度</span>
          <span className={`${styles.kpiValue} ${styles.kpiValueAmber}`}>47.3 ℃</span>
          <span className={styles.kpiSub}>板载 FAN 口小风扇 · GPU / NPU 45.7 ℃</span>
        </div>
      </div>

      {/* Single-row accessible tablist */}
      <div
        role="tablist"
        aria-label="异构算力测试维度切换"
        className={styles.tabList}
      >
        {TABS.map((t, idx) => {
          const selected = active === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[idx] = el; }}
              id={`${uid}-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={styles.tabBtn}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: VPU 4K / 1080p */}
      <div
        ref={(el) => { panelRefs.current.vpu = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-vpu`}
        tabIndex={active === 'vpu' ? 0 : undefined}
        hidden={active !== 'vpu'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <p className={styles.sectionIntro}>
            通过 <code>gst-launch-1.0</code>（全志 OpenMAX <code>omxh264dec</code> / <code>omxhevcvideodec</code>）与 <code>demoVencoder</code> 测得 720p / 1080p / 4K 编解码吞吐；纯硬解阶段 8 核 CPU 占用 <strong>2.1%–4.2%</strong>（红色虚线为 30 / 60 FPS 参考线）。
          </p>
          <div className={styles.barChartWrap}>
            {VPU_DATA.map((row) => {
              const pct = Math.min(100, (row.fps / maxVpuFps) * 100);
              return (
                <div key={row.label} className={styles.barRow}>
                  <div className={styles.barLabelCol}>
                    <span className={styles.barLabel}>{row.label}</span>
                    <span className={styles.barSubLabel}>{row.sub}</span>
                  </div>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div className={styles.refLine} style={{ left: `${(30 / maxVpuFps) * 100}%` }} title="30 FPS 实时线" />
                    <div className={styles.refLine} style={{ left: `${(60 / maxVpuFps) * 100}%` }} title="60 FPS 实时线" />
                    <div
                      className={`${styles.barFill} ${styles[row.fillClass]}`}
                      style={{ width: `${pct.toFixed(1)}%` }}
                    />
                  </div>
                  <div className={styles.barMetricCol}>
                    <span className={styles.metricPrimary}>{row.fps.toFixed(1)} FPS</span>
                    <span className={styles.metricSecondary}>{row.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.legendBar}>
            <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#0f766e' }} />1080p 纯硬解</span>
            <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#2563eb' }} />4K 纯硬解</span>
            <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#059669' }} />4K X11 实屏播放</span>
            <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#d97706' }} />H.264 硬件编码</span>
            <span className={styles.legendItem}>虚线：30 FPS / 60 FPS 实时门槛</span>
          </div>
        </div>
      </div>

      {/* Tab 2: GPU */}
      <div
        ref={(el) => { panelRefs.current.gpu = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-gpu`}
        tabIndex={active === 'gpu' ? 0 : undefined}
        hidden={active !== 'gpu'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <p className={styles.sectionIntro}>
            在默认 X11 桌面（<code>DISPLAY=:0</code>，800×600 窗口）实跑 <code>glmark2-es2</code> 7 个典型 3D/着色器场景，<code>GL_RENDERER</code> 确认为 <strong>Mali-G57 (Panfrost)</strong>（OpenGL ES 3.1 / Mesa 22.2.2），综合得分 <strong>417</strong>，CPU 占用仅 <strong>10.9%</strong>。
          </p>
          <div className={styles.barChartWrap}>
            {GPU_DATA.map((row) => {
              const pct = Math.min(100, (row.fps / maxGpuFps) * 100);
              return (
                <div key={row.label} className={styles.barRow}>
                  <div className={styles.barLabelCol}>
                    <span className={styles.barLabel}>{row.label}</span>
                    <span className={styles.barSubLabel}>{row.sub}</span>
                  </div>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div
                      className={`${styles.barFill} ${styles.fillTeal}`}
                      style={{ width: `${pct.toFixed(1)}%` }}
                    />
                  </div>
                  <div className={styles.barMetricCol}>
                    <span className={styles.metricPrimary}>{row.fps} FPS</span>
                    <span className={styles.metricSecondary}>FrameTime {row.ms}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab 3: NPU */}
      <div
        ref={(el) => { panelRefs.current.npu = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-npu`}
        tabIndex={active === 'npu' ? 0 : undefined}
        hidden={active !== 'npu'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <p className={styles.sectionIntro}>
            板端开机自动加载 <code>vipcore.ko</code>（<code>/dev/vipcore</code>，工作频率 <strong>696 MHz / VF3</strong>，VIPLite 1.13.0）。下方为两个 Tina SDK 实装 <code>.nb</code> 量化模型连续 5 轮实测的完整进程耗时与检出置信度：
          </p>
          <div className={styles.npuGrid}>
            {NPU_MODELS.map((m) => (
              <div key={m.title} className={styles.npuCard}>
                <div className={styles.npuHead}>
                  <div>
                    <h4 className={styles.npuTitle}>{m.title}</h4>
                    <span className={styles.npuModel}>{m.model}</span>
                  </div>
                  <span className={styles.npuLatencyBadge}>均值 {m.avgMs}</span>
                </div>

                <div className={styles.runsWrap}>
                  <span className={styles.runsCaption}>
                    连续 5 轮完整耗时（最小 {m.minMs} · CPU 占用 {m.cpu}）
                  </span>
                  <div className={styles.runDotsRow}>
                    {m.runs.map((val, i) => (
                      <div key={i} className={styles.runChip}>
                        <span className={styles.runChipLabel}>#{i + 1}</span>
                        {val.toFixed(1)}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.detList}>
                  <span className={styles.runsCaption}>实测检出目标与置信度</span>
                  {m.dets.map((d) => (
                    <div key={d.name} className={styles.detItem}>
                      <span>{d.name}</span>
                      <div className={styles.detTrack} aria-hidden="true">
                        <div className={styles.detFill} style={{ width: `${(d.score * 100).toFixed(1)}%` }} />
                      </div>
                      <span className={styles.detVal}>{d.score.toFixed(3)}</span>
                    </div>
                  ))}
                </div>

                <span className={styles.barSubLabel}>{m.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab 4: Thermal & Full Summary */}
      <div
        ref={(el) => { panelRefs.current.thermal = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-thermal`}
        tabIndex={active === 'thermal' ? 0 : undefined}
        hidden={active !== 'thermal'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <p className={styles.sectionIntro}>
            连续完成 GPU、NPU 与 1080p/4K 编解码测试后（室温、接板载 <code>FAN</code> 接口小风扇），读取 <code>/sys/class/thermal/thermal_zone*</code> 各温区温度（均在 <strong>50 ℃</strong> 以内）：
          </p>
          <div className={styles.thermalGrid}>
            {THERMAL_DATA.map((z) => (
              <div key={z.zone} className={styles.thermalCard}>
                <div className={styles.thermalHead}>
                  <span className={styles.thermalName}>{z.name}</span>
                  <span className={styles.thermalTemp}>{z.temp.toFixed(1)} ℃</span>
                </div>
                <div className={styles.thermalTrack} aria-hidden="true">
                  <div className={styles.thermalFill} style={{ width: `${Math.min(100, (z.temp / 85) * 100).toFixed(1)}%` }} />
                </div>
                <span className={styles.thermalFoot}>{z.zone} · 满载余量 {(85 - z.temp).toFixed(1)} ℃</span>
              </div>
            ))}
          </div>

          <div className={styles.tableSection}>
            <div tabIndex={0} role="region" aria-labelledby={summaryCaptionId} className={styles.tableWrapper}>
              <table className={styles.dataTable}>
                <caption id={summaryCaptionId}>全项异构算力实机验证汇总表（#80 固件实测）</caption>
                <thead>
                  <tr>
                    <th scope="col">计算单元</th>
                    <th scope="col">测试项目</th>
                    <th scope="col">实测指标</th>
                    <th scope="col">CPU 占用</th>
                    <th scope="col">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {SUMMARY_ROWS.map((r) => (
                    <tr key={`${r.unit}-${r.item}`}>
                      <th scope="row">{r.unit}</th>
                      <td>{r.item}</td>
                      <td>{r.metric}</td>
                      <td>{r.cpu}</td>
                      <td><span className={styles.statusPass}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Hardware Acceleration Dataflow Pipeline SVG Diagram
 */
export function T527MediaPipelineDiagram() {
  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 960 310"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-accel-pipeline-title"
      >
        <title id="t527-accel-pipeline-title">T527-AvaotaA1 GPU、NPU 与 4K 视频硬件加速数据通路图</title>
        <defs>
          <marker id="t527-pl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748b" />
          </marker>
        </defs>

        {/* Row 1: GPU */}
        <rect x="16" y="18" width="188" height="74" rx="10" className={styles.svgCard} />
        <rect x="28" y="30" width="44" height="20" rx="5" className={styles.svgBadgeTeal} />
        <text x="50" y="44" textAnchor="middle" className={styles.svgBadgeText}>GPU</text>
        <text x="80" y="44" className={styles.svgTitle}>应用 / UI 渲染</text>
        <text x="28" y="66" className={styles.svgMono}>glmark2-es2 / OpenGL ES</text>
        <text x="28" y="81" className={styles.svgSub}>Xorg :0 / DRM-KMS</text>

        <line x1="204" y1="55" x2="254" y2="55" className={styles.svgWire} markerEnd="url(#t527-pl-arr)" />

        <rect x="260" y="18" width="248" height="74" rx="10" className={styles.svgCardTeal} />
        <text x="276" y="42" className={styles.svgTitle}>Mesa 22.2 Panfrost + DRM</text>
        <text x="276" y="61" className={styles.svgMono}>/dev/dri/card0 · renderD128</text>
        <text x="276" y="79" className={styles.svgSub}>OpenGL ES 3.1 硬件渲染管线</text>

        <line x1="508" y1="55" x2="558" y2="55" className={styles.svgWire} markerEnd="url(#t527-pl-arr)" />

        <rect x="564" y="18" width="380" height="74" rx="10" className={styles.svgCard} />
        <text x="580" y="42" className={styles.svgTitle}>Mali-G57 硬件加速 → 双屏合成输出</text>
        <text x="580" y="61" className={styles.svgMono}>507 FPS 峰值 · 综合 417 分 · CPU 10.9%</text>
        <text x="580" y="79" className={styles.svgSub}>4 路独立 Video PLL：HDMI 2.0 / DP / MIPI DSI 独立时钟</text>

        {/* Row 2: NPU */}
        <rect x="16" y="118" width="188" height="74" rx="10" className={styles.svgCard} />
        <rect x="28" y="130" width="44" height="20" rx="5" className={styles.svgBadgePurple} />
        <text x="50" y="144" textAnchor="middle" className={styles.svgBadgeText}>NPU</text>
        <text x="80" y="144" className={styles.svgTitle}>AI 模型输入</text>
        <text x="28" y="166" className={styles.svgMono}>.nb 量化模型 + YUV/RGB</text>
        <text x="28" y="181" className={styles.svgSub}>npu_detect_test / face</text>

        <line x1="204" y1="155" x2="254" y2="155" className={styles.svgWire} markerEnd="url(#t527-pl-arr)" />

        <rect x="260" y="118" width="248" height="74" rx="10" className={styles.svgCardPurple} />
        <text x="276" y="142" className={styles.svgTitle}>VIPLite 1.13 + vipcore.ko</text>
        <text x="276" y="161" className={styles.svgMono}>/dev/vipcore · IRQ 111 · 696 MHz</text>
        <text x="276" y="179" className={styles.svgSub}>libVIPlite.so / libVIPuser.so (VF3)</text>

        <line x1="508" y1="155" x2="558" y2="155" className={styles.svgWire} markerEnd="url(#t527-pl-arr)" />

        <rect x="564" y="118" width="380" height="74" rx="10" className={styles.svgCard} />
        <text x="580" y="142" className={styles.svgTitle}>VIP9000 2 TOPS 实时推理输出</text>
        <text x="580" y="161" className={styles.svgMono}>YOLOv3 45.5 ms · FaceDet+5pt 152.8 ms</text>
        <text x="580" y="179" className={styles.svgSub}>CPU 仅 9.4%–10.3% · 满载温度 45.7 ℃</text>

        {/* Row 3: VPU */}
        <rect x="16" y="218" width="188" height="74" rx="10" className={styles.svgCard} />
        <rect x="28" y="230" width="44" height="20" rx="5" className={styles.svgBadgeBlue} />
        <text x="50" y="244" textAnchor="middle" className={styles.svgBadgeText}>VPU</text>
        <text x="80" y="244" className={styles.svgTitle}>4K 视频流</text>
        <text x="28" y="266" className={styles.svgMono}>H.265 / H.264 / Raw YUV</text>
        <text x="28" y="281" className={styles.svgSub}>GStreamer / demoVencoder</text>

        <line x1="204" y1="255" x2="254" y2="255" className={styles.svgWire} markerEnd="url(#t527-pl-arr)" />

        <rect x="260" y="218" width="248" height="74" rx="10" className={styles.svgCardBlue} />
        <text x="276" y="242" className={styles.svgTitle}>CedarX OMX + Video Engine</text>
        <text x="276" y="261" className={styles.svgMono}>/dev/cedar_dev · omxh264/hevcdec</text>
        <text x="276" y="279" className={styles.svgSub}>DMA-Heap 零拷贝硬编解码引擎</text>

        <line x1="508" y1="255" x2="558" y2="255" className={styles.svgWire} markerEnd="url(#t527-pl-arr)" />

        <rect x="564" y="218" width="380" height="74" rx="10" className={styles.svgCard} />
        <text x="580" y="242" className={styles.svgTitle}>4K 硬件解码播放 + H.264 硬件编码</text>
        <text x="580" y="261" className={styles.svgMono}>4K H.265 纯硬解 71.8 FPS · 零拷贝 42.9 FPS</text>
        <text x="580" y="279" className={styles.svgSub}>DMA-BUF → Mali-G57 EGL 播放 (CPU 2.5%) · H.264 硬件编码</text>
      </svg>
      <figcaption className={styles.caption}>图：T527-AvaotaA1 实测验证的 GPU / NPU / CedarX 4K 视频硬件加速数据通路</figcaption>
    </figure>
  );
}

/**
 * CN2 (PJ-327A0-SMT / C381135) v1.7 Hardware Wiring Errata Comparison Diagram
 */
export function Cn2AudioPinoutErrata() {
  const rows = [
    { pin: 'Pin 4', depth: '1.60 mm (Sleeve 第4段)', v17: 'HS-MIC', std: 'HS-MIC (CTIA 麦克风)', ok: true },
    { pin: 'Pin 3', depth: '2.60 mm (Ring 2 地线环)', v17: 'HP-DET ❌ (高阻未接地)', std: 'HPOUTFB → R122 → GND', ok: false },
    { pin: 'Pin 5', depth: '5.20 mm (Ring 1 中环)', v17: 'HPOUTL (左右声道反)', std: 'HPOUTR (标准右声道)', ok: false },
    { pin: 'Pin 2', depth: '9.50 mm (Tip 最尖端)', v17: 'HPOUTR (左右声道反)', std: 'HPOUTL (标准左声道)', ok: false },
    { pin: 'Pin 6', depth: '11.10 mm (常闭检测开关)', v17: 'HPOUTFB → GND ❌ (插上即断)', std: 'HP-DET (插入检测)', ok: false },
  ];

  return (
    <figure className={styles.diagramFrame}>
      <svg
        viewBox="0 0 940 315"
        className={styles.svg}
        role="img"
        aria-labelledby="t527-cn2-errata-title"
      >
        <title id="t527-cn2-errata-title">Avaota-A1 v1.7 CN2 (PJ-327A0-SMT / C381135) 音频座引脚勘误对比图</title>

        {/* Left Header: Physical Jack Order */}
        <rect x="16" y="14" width="276" height="284" rx="12" className={styles.svgCard} />
        <text x="154" y="38" textAnchor="middle" className={styles.svgTitle}>PJ-327A0-SMT (C381135) 物理触点</text>
        <text x="154" y="55" textAnchor="middle" className={styles.svgSub}>插头方向：自上而下（口部 → 尖端 → 开关）</text>

        {/* Middle: v1.7 Actual PCB */}
        <rect x="310" y="14" width="300" height="284" rx="12" className={styles.svgCardRed} />
        <rect x="390" y="24" width="140" height="22" rx="6" className={styles.svgBadgeRed} />
        <text x="460" y="39" textAnchor="middle" className={styles.svgBadgeText}>v1.7 当前 PCB 实接</text>
        <text x="460" y="59" textAnchor="middle" className={styles.svgErrText}>Pin 3 ↔ Pin 6 地线与检测脚接反</text>

        {/* Right: Corrected Standard CTIA */}
        <rect x="628" y="14" width="296" height="284" rx="12" className={styles.svgCardGreen} />
        <rect x="706" y="24" width="140" height="22" rx="6" className={styles.svgBadgeGreen} />
        <text x="776" y="39" textAnchor="middle" className={styles.svgBadgeText}>修正后标准 CTIA 接法</text>
        <text x="776" y="59" textAnchor="middle" className={styles.svgOkText}>立体声原唱与耳机麦克风全通</text>

        {rows.map((r, idx) => {
          const y = 74 + idx * 43;
          return (
            <g key={r.pin}>
              {/* Physical column */}
              <rect x="28" y={y} width="252" height="34" rx="7" className={styles.svgCard} />
              <text x="40" y={y + 21} className={styles.svgTitle}>{r.pin}</text>
              <text x="90" y={y + 21} className={styles.svgMono}>{r.depth}</text>

              {/* v1.7 column */}
              <rect x="322" y={y} width="276" height="34" rx="7" className={styles.svgCard} />
              <text x="334" y={y + 21} className={r.ok ? styles.svgMono : styles.svgErrText}>{r.v17}</text>

              {/* Corrected column */}
              <rect x="640" y={y} width="272" height="34" rx="7" className={styles.svgCard} />
              <text x="652" y={y + 21} className={styles.svgOkText}>{r.std}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className={styles.caption}>
        图：v1.7 硬件 CN2（星坤 PJ-327A0-SMT / LCSC C381135）实装焊盘网络与标准 CTIA 正确接法对比
      </figcaption>
    </figure>
  );
}

/**
 * Focused Mali-G57 GPU Benchmark & Live Shader Capture Card (for 04-GpuDevelopment.md)
 */
export function T527GpuBenchmarkCard() {
  const captureUrl = useBaseUrl('/img/t527-gles-shader-capture.png');
  const maxGpuFps = 540;
  const rows = [
    ...GPU_DATA,
    { label: 't527_gles_demo', sub: '本文 GLES 3.1 波纹着色器 (800×480)', fps: 210.2, ms: '4.757 ms', highlight: true },
  ];

  return (
    <section className={styles.benchRoot} aria-label="Mali-G57 GPU 实测与着色器渲染效果">
      <div className={styles.benchHeader}>
        <div className={styles.benchHeaderLeft}>
          <div className={styles.benchTitleRow}>
            <span className={styles.benchBadge}>GPU 实测</span>
            <h3 className={styles.benchTitle}>Mali-G57 (Panfrost) OpenGL ES 3.1 帧率与效果</h3>
          </div>
          <span className={styles.benchMeta}>
            Mesa 22.2.2 · /dev/dri/card0 &amp; renderD128 · Xorg 1920×1080 + DSI 1024×768
          </span>
        </div>
        <div className={styles.envPills}>
          <span className={styles.envPill}>峰值 507 FPS</span>
          <span className={styles.envPill}>glmark2 417 分</span>
          <span className={styles.envPill}>CPU 10.9%</span>
        </div>
      </div>

      <div className={styles.panelBody}>
        <figure className={styles.gpuHeroBanner}>
          <img
            src={captureUrl}
            alt="T527-AvaotaA1 Mali-G57 运行 t527_gles_demo 效果图"
            className={styles.captureImg}
            loading="lazy"
          />
          <figcaption className={styles.captureCaption}>
            <span className={styles.captureTitle}>t527_gles_demo.c 运行效果图</span>
            <div className={styles.videoPills}>
              <span className={styles.videoPillTeal}>Mali-G57 (Panfrost)</span>
              <span className={styles.videoPillBlue}>OpenGL ES 3.1</span>
              <span className={styles.videoPillAmber}>800×480 · 210.2 FPS</span>
            </div>
            <span className={styles.captureMeta}>
              GLSL #version 300 es 实时分形波纹着色器 · 180 帧耗时 0.856 s · Mesa 22.2.2 · Xorg :0
            </span>
          </figcaption>
        </figure>

        <div className={styles.barChartWrap}>
          {rows.map((row) => {
            const pct = Math.min(100, (row.fps / maxGpuFps) * 100);
            return (
              <div key={row.label} className={styles.barRow}>
                <div className={styles.barLabelCol}>
                  <span className={styles.barLabel}>{row.label}</span>
                  <span className={styles.barSubLabel}>{row.sub}</span>
                </div>
                <div className={styles.barTrack} aria-hidden="true">
                  <div
                    className={`${styles.barFill} ${row.highlight ? styles.fillPurple : styles.fillTeal}`}
                    style={{ width: `${pct.toFixed(1)}%` }}
                  />
                </div>
                <div className={styles.barMetricCol}>
                  <span className={styles.metricPrimary}>{row.fps} FPS</span>
                  <span className={styles.metricSecondary}>FrameTime {row.ms}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Focused VIP9000 NPU Benchmark Card (Pure VIPLite FPS vs End-to-End AWNN, for 05-NpuDevelopment.md)
 */
export function T527NpuBenchmarkCard() {
  const uid = useId();
  const [active, setActive] = useState('pure');
  const tabRefs = useRef([]);
  const panelRefs = useRef({});
  const npuTabs = [
    { id: 'pure', label: 'VIPLite 纯 NPU 推理帧率（3 模型实测）' },
    { id: 'awnn', label: 'AWNN 检测例程耗时与置信度' },
  ];

  useEffect(() => {
    for (const t of npuTabs) {
      const el = panelRefs.current[t.id];
      if (!el) continue;
      if (active === t.id) el.removeAttribute('hidden');
      else el.setAttribute('hidden', 'until-found');
    }
  }, [active]);

  useEffect(() => {
    const cleanups = [];
    for (const t of npuTabs) {
      const el = panelRefs.current[t.id];
      if (!el) continue;
      const handler = () => setActive(t.id);
      el.addEventListener('beforematch', handler);
      cleanups.push(() => el.removeEventListener('beforematch', handler));
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const onKeyDown = (e, idx) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % npuTabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + npuTabs.length) % npuTabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = npuTabs.length - 1;
    else return;
    e.preventDefault();
    setActive(npuTabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className={styles.benchRoot} aria-label="VIP9000 NPU 推理基准数据">
      <div className={styles.benchHeader}>
        <div className={styles.benchHeaderLeft}>
          <div className={styles.benchTitleRow}>
            <span className={styles.benchBadge}>NPU 实测</span>
            <h3 className={styles.benchTitle}>VIP9000 (2 TOPS) 多模型实机推理基准</h3>
          </div>
          <span className={styles.benchMeta}>
            vipcore.ko (/dev/vipcore) · 696 MHz (VF3) · VIPLite v1.13.0 · HW CID 0x10000016
          </span>
        </div>
        <div className={styles.envPills}>
          <span className={styles.envPill}>MobileNetV2 2.89 ms</span>
          <span className={styles.envPill}>YOLOv3 11.45 ms</span>
          <span className={styles.envPill}>YOLOv5s 59.56 ms</span>
        </div>
      </div>

      <div role="tablist" aria-label="NPU 测试维度切换" className={styles.tabList}>
        {npuTabs.map((t, idx) => {
          const selected = active === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[idx] = el; }}
              id={`${uid}-npu-${t.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={styles.tabBtn}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, idx)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        ref={(el) => { panelRefs.current.pure = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-npu-pure`}
        tabIndex={active === 'pure' ? 0 : undefined}
        hidden={active !== 'pure'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <p className={styles.sectionIntro}>
            运行本页 <code>t527_viplite_demo.c</code> 加载 <code>.nb</code> 量化模型，预热 1 轮后连续调用 <code>vip_run_network()</code> 测得的<strong>纯 NPU 推理帧率</strong>（不含重复加载模型耗时）：
          </p>
          <div className={styles.barChartWrap}>
            {VIPLITE_PURE_NPU.map((row) => {
              const pct = Math.min(100, (row.fps / 360) * 100);
              return (
                <div key={row.label} className={styles.barRow}>
                  <div className={styles.barLabelCol}>
                    <span className={styles.barLabel}>{row.label}</span>
                    <span className={styles.barSubLabel}>{row.sub}</span>
                  </div>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div
                      className={`${styles.barFill} ${styles[row.fillClass]}`}
                      style={{ width: `${pct.toFixed(1)}%` }}
                    />
                  </div>
                  <div className={styles.barMetricCol}>
                    <span className={styles.metricPrimary}>{row.fps.toFixed(1)} FPS</span>
                    <span className={styles.metricSecondary}>{row.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div
        ref={(el) => { panelRefs.current.awnn = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-npu-awnn`}
        tabIndex={active === 'awnn' ? 0 : undefined}
        hidden={active !== 'awnn'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <p className={styles.sectionIntro}>
            SDK 自带 AWNN 示例程序（<code>npu_detect_test</code> / <code>npu_detect_face</code>）单次运行的完整耗时（含模型加载、前处理、推理与后处理）及检测置信度：
          </p>
          <div className={styles.npuGrid}>
            {NPU_MODELS.map((m) => (
              <div key={m.title} className={styles.npuCard}>
                <div className={styles.npuHead}>
                  <div>
                    <h4 className={styles.npuTitle}>{m.title}</h4>
                    <span className={styles.npuModel}>{m.model}</span>
                  </div>
                  <span className={styles.npuLatencyBadge}>均值 {m.avgMs}</span>
                </div>
                <div className={styles.runsWrap}>
                  <span className={styles.runsCaption}>
                    连续 5 轮完整耗时（最小 {m.minMs} · CPU 占用 {m.cpu}）
                  </span>
                  <div className={styles.runDotsRow}>
                    {m.runs.map((val, i) => (
                      <div key={i} className={styles.runChip}>
                        <span className={styles.runChipLabel}>#{i + 1}</span>
                        {val.toFixed(1)}
                      </div>
                    ))}
                  </div>
                </div>
                <div className={styles.detList}>
                  <span className={styles.runsCaption}>实测检出目标与置信度</span>
                  {m.dets.map((d) => (
                    <div key={d.name} className={styles.detItem}>
                      <span>{d.name}</span>
                      <div className={styles.detTrack} aria-hidden="true">
                        <div className={styles.detFill} style={{ width: `${(d.score * 100).toFixed(1)}%` }} />
                      </div>
                      <span className={styles.detVal}>{d.score.toFixed(3)}</span>
                    </div>
                  ))}
                </div>
                <span className={styles.barSubLabel}>{m.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Interactive Real Video Hardware Encode & 4K Decode Demo Card (for 06-VideoCodecDevelopment.md)
 */
export function T527VideoDemoCard() {
  const uid = useId();
  const [active, setActive] = useState('hwenc');
  const tabRefs = useRef([]);
  const panelRefs = useRef({});
  const hwencVideoUrl = useBaseUrl('/video/t527-cedarx-hwenc-720p.mp4');
  const hwencPosterUrl = useBaseUrl('/video/t527-cedarx-hwenc-poster.jpg');
  const hwdecVideoUrl = useBaseUrl('/video/t527-cedarx-hwdec-4k-preview.mp4');
  const hwdecPosterUrl = useBaseUrl('/video/t527-cedarx-hwdec-poster.jpg');

  const demoTabs = [
    { id: 'hwenc', label: '720p H.264 硬件编码输出（200.9 FPS）' },
    { id: 'hwdec', label: '4K H.265 硬件解码演示（DMA-BUF 零拷贝）' },
  ];

  useEffect(() => {
    for (const t of demoTabs) {
      const el = panelRefs.current[t.id];
      if (!el) continue;
      if (active === t.id) el.removeAttribute('hidden');
      else el.setAttribute('hidden', 'until-found');
    }
  }, [active]);

  useEffect(() => {
    const cleanups = [];
    for (const t of demoTabs) {
      const el = panelRefs.current[t.id];
      if (!el) continue;
      const handler = () => setActive(t.id);
      el.addEventListener('beforematch', handler);
      cleanups.push(() => el.removeEventListener('beforematch', handler));
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const onKeyDown = (e, idx) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % demoTabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + demoTabs.length) % demoTabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = demoTabs.length - 1;
    else return;
    e.preventDefault();
    setActive(demoTabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className={styles.benchRoot} aria-label="T527-AvaotaA1 视频硬件编解码演示">
      <div className={styles.benchHeader}>
        <div className={styles.benchHeaderLeft}>
          <div className={styles.benchTitleRow}>
            <span className={styles.benchBadge}>视频演示</span>
            <h3 className={styles.benchTitle}>CedarX VPU 硬件编码与 4K 解码演示</h3>
          </div>
          <span className={styles.benchMeta}>
            /dev/cedar_dev · libvencoder (H.264 High@4.1) &amp; libvdecoder DMA-BUF → Mali-G57 EGL
          </span>
        </div>
        <div className={styles.envPills}>
          <span className={styles.envPill}>H.264 硬件编码</span>
          <span className={styles.envPill}>4K H.265 解码</span>
        </div>
      </div>

      <div role="tablist" aria-label="编解码视频演示切换" className={styles.tabList}>
        {demoTabs.map((t, idx) => {
          const selected = active === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[idx] = el; }}
              id={`${uid}-vid-${t.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={styles.tabBtn}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, idx)}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        ref={(el) => { panelRefs.current.hwenc = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-vid-hwenc`}
        tabIndex={active === 'hwenc' ? 0 : undefined}
        hidden={active !== 'hwenc'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <div className={styles.videoStage}>
            <video
              className={styles.videoEl}
              controls
              playsInline
              preload="metadata"
              poster={hwencPosterUrl}
              src={hwencVideoUrl}
            />
          </div>
          <div className={styles.videoMetaStrip}>
            <div className={styles.videoPills}>
              <span className={styles.videoPillAmber}>libvencoder 硬编输出 (-c:v copy)</span>
              <span className={styles.videoPillTeal}>1280×720 · 180 帧 · 30 fps</span>
              <span className={styles.videoPillBlue}>编码耗时 0.896 s (200.9 FPS)</span>
            </div>
            <span className={styles.benchMeta}>H.264 High@4.1 · 2.56 MB · Big Buck Bunny (CC-BY)</span>
          </div>
          <p className={styles.videoNote}>
            本段视频由下方 <code>t527_vencoder_demo.c</code> 在板端调用 <code>libvencoder.so</code> 对 180 帧 YUV420P 编码输出 <code>bbb_t527_hwenc.h264</code>，再经 <code>ffmpeg -c:v copy</code> 直接封装为 MP4，可直接播放查看画质与动态细节。
          </p>
        </div>
      </div>

      <div
        ref={(el) => { panelRefs.current.hwdec = el; }}
        role="tabpanel"
        aria-labelledby={`${uid}-vid-hwdec`}
        tabIndex={active === 'hwdec' ? 0 : undefined}
        hidden={active !== 'hwdec'}
        className={styles.panelHost}
      >
        <div className={styles.panelBody}>
          <div className={styles.videoStage}>
            <video
              className={styles.videoEl}
              controls
              playsInline
              preload="metadata"
              poster={hwdecPosterUrl}
              src={hwdecVideoUrl}
            />
          </div>
          <div className={styles.videoMetaStrip}>
            <div className={styles.videoPills}>
              <span className={styles.videoPillBlue}>板端实测源：3840×2160 H.265</span>
              <span className={styles.videoPillTeal}>纯硬解 71.8 FPS · 零拷贝 42.9 FPS</span>
              <span className={styles.videoPillAmber}>CPU 2.7% · 30fps 稳帧播完</span>
            </div>
            <span className={styles.benchMeta}>libvdecoder DMA-BUF → Mali-G57 EGL · Jellyfish 4K 测试片</span>
          </div>
          <p className={styles.videoNote}>
            板端运行下方 <code>t527_hwdec_dmabuf.c</code> 调用 <code>libvdecoder</code> 解码 <strong>Jellyfish 4K H.265 (3840×2160 @ 30fps)</strong> 并经 DMA-BUF 零拷贝导入 Mali-G57 渲染，按 30fps 稳帧播完 8 核 CPU 占用仅 <strong>2.7%</strong>（此处提供 720p H.264 网页预览流以便各浏览器直接播放）。
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Focused VPU 720p/1080p/4K Throughput Chart Card (for 06-VideoCodecDevelopment.md)
 */
export function T527VpuBenchmarkCard() {
  const maxVpuFps = 215;

  return (
    <section className={styles.benchRoot} aria-label="CedarX VPU 全分辨率编解码实测吞吐">
      <div className={styles.benchHeader}>
        <div className={styles.benchHeaderLeft}>
          <div className={styles.benchTitleRow}>
            <span className={styles.benchBadge}>VPU 吞吐</span>
            <h3 className={styles.benchTitle}>720p / 1080p / 4K 硬件解码、实屏播放与编码实测</h3>
          </div>
          <span className={styles.benchMeta}>
            gst-omx (omxh264dec / omxhevcvideodec) + libvencoder · 虚线为 30 / 60 FPS 实时门槛
          </span>
        </div>
      </div>
      <div className={styles.panelBody}>
        <div className={styles.barChartWrap}>
          {VPU_DATA.map((row) => {
            const pct = Math.min(100, (row.fps / maxVpuFps) * 100);
            return (
              <div key={row.label} className={styles.barRow}>
                <div className={styles.barLabelCol}>
                  <span className={styles.barLabel}>{row.label}</span>
                  <span className={styles.barSubLabel}>{row.sub}</span>
                </div>
                <div className={styles.barTrack} aria-hidden="true">
                  <div className={styles.refLine} style={{ left: `${(30 / maxVpuFps) * 100}%` }} title="30 FPS 实时线" />
                  <div className={styles.refLine} style={{ left: `${(60 / maxVpuFps) * 100}%` }} title="60 FPS 实时线" />
                  <div
                    className={`${styles.barFill} ${styles[row.fillClass]}`}
                    style={{ width: `${pct.toFixed(1)}%` }}
                  />
                </div>
                <div className={styles.barMetricCol}>
                  <span className={styles.metricPrimary}>{row.fps.toFixed(1)} FPS</span>
                  <span className={styles.metricSecondary}>{row.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.legendBar}>
          <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#0f766e' }} />1080p 纯硬解</span>
          <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#2563eb' }} />4K 纯硬解</span>
          <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#059669' }} />4K X11 实屏播放</span>
          <span className={styles.legendItem}><i className={styles.legendSwatch} style={{ background: '#d97706' }} />H.264 硬件编码</span>
          <span className={styles.legendItem}>虚线：30 FPS / 60 FPS 实时门槛</span>
        </div>
      </div>
    </section>
  );
}
