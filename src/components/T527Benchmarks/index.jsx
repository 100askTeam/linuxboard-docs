import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './styles.module.css';

const VPU_DATA = [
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
    label: '4K H.265 硬解',
    sub: '3840×2160 · omxhevcvideodec',
    fps: 61.3,
    detail: '1.956s / 120f · CPU 2.1%',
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
    label: '4K H.264 实屏播放',
    sub: '3840×2160 → xvimagesink',
    fps: 35.0,
    detail: '3.428s / 120f · CPU 11.4%',
    fillClass: 'fillEmerald',
  },
  {
    label: '4K H.265 实屏播放',
    sub: '3840×2160 → xvimagesink',
    fps: 29.7,
    detail: '4.038s / 120f · CPU 9.6%',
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
    sub: 'demoVencoder -f 0 · 12 Mbps (含读盘)',
    fps: 17.5,
    detail: '0.286s / 5f · CPU 6.2%',
    fillClass: 'fillAmber',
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
  { unit: 'CedarX VPU', item: '4K H.265 纯硬解 (120 帧)', metric: '61.3 FPS (1.96 s)', cpu: '2.1%', status: '通过' },
  { unit: 'CedarX VPU', item: '4K H.264 纯硬解 (120 帧)', metric: '48.5 FPS (2.47 s)', cpu: '2.2%', status: '通过' },
  { unit: 'CedarX + Xv', item: '4K H.265 / H.264 实屏播放', metric: '29.7 / 35.0 FPS 流畅播完', cpu: '9.6% / 11.4%', status: '通过' },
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

  const maxVpuFps = 200;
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
          <span className={styles.kpiSub}>YOLOv3 640×384 端到端均值 · CPU 9.4%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>4K H.265 硬件解码</span>
          <span className={`${styles.kpiValue} ${styles.kpiValueBlue}`}>61.3 FPS</span>
          <span className={styles.kpiSub}>3840×2160 达 4K@60 · CPU 仅 2.1%</span>
        </div>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>满载核心温度</span>
          <span className={`${styles.kpiValue} ${styles.kpiValueAmber}`}>47.3 ℃</span>
          <span className={styles.kpiSub}>无主动风扇 · GPU / NPU 45.7 ℃</span>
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
            通过 <code>gst-launch-1.0</code>（全志 OpenMAX <code>omxh264dec</code> / <code>omxhevcvideodec</code>）与 <code>demoVencoder</code> 实测 1080p / 4K 编解码吞吐；纯硬解期间 8 核 CPU 总占用仅 <strong>2.1%–4.2%</strong>，确认完整卸载至 CedarX 硬件引擎（红色虚线为 30 / 60 FPS 实时基准线）。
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
                    连续 5 轮端到端耗时（最小 {m.minMs} · CPU 占用 {m.cpu}）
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
            在连续完成 GPU 7 场景 + NPU 10 轮推理 + 1080p/4K 硬编解码测试后（室温环境、未接风扇），立即读取 <code>/sys/class/thermal/thermal_zone*</code> 各温区实测温度（均低于 <strong>50 ℃</strong>，距离降频阈值余量充足）：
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
        <text x="580" y="79" className={styles.svgSub}>4 路独立 Video PLL：HDMI 2.0 / DP / MIPI DSI 零闪屏</text>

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
        <text x="580" y="261" className={styles.svgMono}>4K H.265 61.3 FPS · H.264 48.5 FPS (CPU 2.1%)</text>
        <text x="580" y="279" className={styles.svgSub}>xvimagesink 实屏流畅播放 · 4K/1080p H.264 硬编通过</text>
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
