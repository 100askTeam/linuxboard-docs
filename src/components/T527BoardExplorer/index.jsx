import React, { useId, useMemo, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  BOARD_BACK_SRC,
  BOARD_CATEGORIES,
  BOARD_FRONT_SRC,
  BOARD_ITEMS,
  BOARD_ITEMS_BY_ID,
  IMAGE_SIZE,
  SOC_ITEM_ID,
} from './boardData';
import styles from './styles.module.css';

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function estimateLabelWidth(text) {
  let units = 0;
  for (const ch of text) {
    units += ch.charCodeAt(0) > 127 ? 1.85 : 1.05;
  }
  return Math.max(180, Math.round(units * 14.8 + 46));
}

function renderRect(box, { key, ...props } = {}) {
  return (
    <rect
      key={key}
      x={box.cx - box.w / 2}
      y={box.cy - box.h / 2}
      width={box.w}
      height={box.h}
      rx={box.rx || 14}
      ry={box.rx || 14}
      {...props}
    />
  );
}

function LeaderCallout({
  anchorX,
  anchorY,
  elbowX,
  x,
  y,
  text,
  tone = 'active',
  shadowFilterId,
  onClick,
}) {
  const width = estimateLabelWidth(text);
  const height = 50;
  const cx = clamp(x, width / 2 + 28, IMAGE_SIZE - width / 2 - 28);
  const cy = clamp(y, height / 2 + 24, IMAGE_SIZE - height / 2 - 24);
  const elbow = typeof elbowX === 'number' ? elbowX : anchorX;

  const palette = {
    active: {
      fill: '#0284c7',
      stroke: '#ffffff',
      text: '#ffffff',
      line: '#0284c7',
    },
    soc: {
      fill: '#0f766e',
      stroke: '#ffffff',
      text: '#ffffff',
      line: '#0f766e',
    },
    conflict: {
      fill: '#fff7ed',
      stroke: '#ea580c',
      text: '#c2410c',
      line: '#ea580c',
    },
    coexist: {
      fill: '#ecfdf5',
      stroke: '#059669',
      text: '#047857',
      line: '#059669',
    },
  }[tone] || {
    fill: '#0f172a',
    stroke: '#cbd5e1',
    text: '#ffffff',
    line: '#0f172a',
  };

  // Crisp orthogonal PCB-style routing: exit horizontally to elbow if offset, then vertical to cy, then horizontal to cx
  const pathD =
    Math.abs(elbow - anchorX) > 2
      ? `M ${anchorX} ${anchorY} L ${elbow} ${anchorY} L ${elbow} ${cy} L ${cx} ${cy}`
      : `M ${anchorX} ${anchorY} L ${anchorX} ${cy} L ${cx} ${cy}`;

  return (
    <g onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <g style={{ pointerEvents: 'none' }}>
        <path
          d={pathD}
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.88"
        />
        <path
          d={pathD}
          fill="none"
          stroke={palette.line}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx={anchorX}
          cy={anchorY}
          r="6"
          fill={palette.line}
          stroke="#ffffff"
          strokeWidth="2.5"
        />
      </g>
      <rect
        x={cx - width / 2}
        y={cy - height / 2}
        width={width}
        height={height}
        rx={13}
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth="2.5"
        filter={shadowFilterId ? `url(#${shadowFilterId})` : undefined}
      />
      <text
        x={cx}
        y={cy + 0.5}
        fill={palette.text}
        fontSize="24"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei', sans-serif"
      >
        {text}
      </text>
    </g>
  );
}

const SIDE_TABS = [
  { id: 'front', label: '正面接口 (14)' },
  { id: 'back', label: '背面接口 (4)' },
];

export default function T527BoardExplorer() {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `t527-mask-${safeId}`;
  const glowFilterId = `t527-glow-${safeId}`;
  const shadowFilterId = `t527-shadow-${safeId}`;

  const frontImgUrl = useBaseUrl(BOARD_FRONT_SRC);
  const backImgUrl = useBaseUrl(BOARD_BACK_SRC);

  const [selectedId, setSelectedId] = useState('soc');
  const [category, setCategory] = useState('all');
  const [cameraMode, setCameraMode] = useState('overview');
  const [zoom, setZoom] = useState(1);
  const [panPct, setPanPct] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [conflictPulseKey, setConflictPulseKey] = useState(0);
  const [copiedId, setCopiedId] = useState(null);

  const viewportRef = useRef(null);
  const sideTabRefs = useRef([]);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
  });

  const activeItem = BOARD_ITEMS_BY_ID[selectedId] || BOARD_ITEMS[0];
  const activeSide = activeItem.side;

  const sideItems = useMemo(
    () => BOARD_ITEMS.filter((item) => item.side === activeSide),
    [activeSide],
  );

  const conflictTargets = useMemo(
    () =>
      (activeItem.conflicts || [])
        .map((cid) => BOARD_ITEMS_BY_ID[cid])
        .filter((item) => item && item.side === activeSide),
    [activeItem, activeSide],
  );

  const coexistTargets = useMemo(
    () =>
      (activeItem.coexists || [])
        .map((cid) => BOARD_ITEMS_BY_ID[cid])
        .filter((item) => item && item.side === activeSide),
    [activeItem, activeSide],
  );

  const conflictIds = useMemo(() => conflictTargets.map((item) => item.id), [conflictTargets]);
  const coexistIds = useMemo(() => coexistTargets.map((item) => item.id), [coexistTargets]);

  const filteredTrayItems = useMemo(() => {
    if (category === 'all') return BOARD_ITEMS;
    return BOARD_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const computeFocusCamera = (item) => {
    const targetZoom = item.id === SOC_ITEM_ID ? 1.55 : 1.72;
    const targetX = item.cx * 0.78 + item.labelX * 0.22;
    const targetY = item.cy * 0.78 + item.labelY * 0.22;
    const maxPan = (targetZoom - 1) * 50;
    const dxPct = ((targetX - 800) / IMAGE_SIZE) * 100;
    const dyPct = ((targetY - 800) / IMAGE_SIZE) * 100;
    return {
      zoom: targetZoom,
      pan: {
        x: clamp(-targetZoom * dxPct, -maxPan, maxPan),
        y: clamp(-targetZoom * dyPct, -maxPan, maxPan),
      },
    };
  };

  const applyOverview = () => {
    setCameraMode('overview');
    setZoom(1);
    setPanPct({ x: 0, y: 0 });
  };

  const applyFocusZoom = (item = activeItem) => {
    const cam = computeFocusCamera(item);
    setCameraMode('focus');
    setZoom(cam.zoom);
    setPanPct(cam.pan);
  };

  const selectTarget = (targetId) => {
    const nextItem = BOARD_ITEMS_BY_ID[targetId];
    if (!nextItem) return;
    const sideChanged = nextItem.side !== activeSide;
    setSelectedId(targetId);
    setCopiedId(null);
    if (sideChanged) {
      applyOverview();
      return;
    }
    if (cameraMode === 'focus') {
      const cam = computeFocusCamera(nextItem);
      setZoom(cam.zoom);
      setPanPct(cam.pan);
    }
  };

  const switchSide = (nextSide) => {
    if (nextSide === activeSide) return;
    const defaultForSide = nextSide === 'back' ? 'fpc1' : 'soc';
    setSelectedId(defaultForSide);
    setCopiedId(null);
    applyOverview();
  };

  const handleSideTabKeyDown = (e, idx) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (idx + 1) % SIDE_TABS.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIdx = SIDE_TABS.length - 1;
    } else {
      return;
    }
    switchSide(SIDE_TABS[nextIdx].id);
    sideTabRefs.current[nextIdx]?.focus();
  };

  const handleStepZoom = (delta) => {
    setZoom((prev) => {
      const next = clamp(Number((prev + delta).toFixed(2)), 1, 2.5);
      if (next <= 1.01) {
        setCameraMode('overview');
        setPanPct({ x: 0, y: 0 });
        return 1;
      }
      setCameraMode('focus');
      const maxPan = (next - 1) * 50;
      setPanPct((p) => ({
        x: clamp(p.x, -maxPan, maxPan),
        y: clamp(p.y, -maxPan, maxPan),
      }));
      return next;
    });
  };

  const handlePointerDown = (e) => {
    if (zoom <= 1.01 || e.button !== 0) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: panPct.x,
      origPanY: panPct.y,
    };
    setIsDragging(true);
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic pointers
      }
    }
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || !viewportRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    const rect = viewportRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const maxPan = (zoom - 1) * 50;
    setPanPct({
      x: clamp(dragRef.current.origPanX + (dx / rect.width) * 100, -maxPan, maxPan),
      y: clamp(dragRef.current.origPanY + (dy / rect.height) * 100, -maxPan, maxPan),
    });
  };

  const handlePointerEnd = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleStageDoubleClick = () => {
    if (zoom > 1.05) applyOverview();
    else applyFocusZoom();
  };

  const handleSvgSelect = (id) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    selectTarget(id);
  };

  const handleHotspotKeyDown = (e, id) => {
    if (e.key === 'Enter') selectTarget(id);
    else if (e.key === ' ') e.preventDefault();
  };

  const handleHotspotKeyUp = (e, id) => {
    if (e.key === ' ') selectTarget(id);
  };

  const handleLocateConflict = () => {
    applyOverview();
    setConflictPulseKey((k) => k + 1);
  };

  const handleCopyCmd = () => {
    if (!activeItem.verifyCmd || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(activeItem.verifyCmd)
      .then(() => {
        setCopiedId(activeItem.id);
        setTimeout(() => {
          setCopiedId((prev) => (prev === activeItem.id ? null : prev));
        }, 1800);
      })
      .catch(() => {});
  };

  const isSocSelected = activeItem.id === SOC_ITEM_ID;
  const statusClass =
    {
      verified: styles.statusPillVerified,
      configured: styles.statusPillConfigured,
      ready: styles.statusPillReady,
    }[activeItem.statusTone] || styles.statusPillConfigured;

  const viewportClassNames = [
    styles.stageViewport,
    zoom > 1.01 ? styles.stageViewportZoomed : '',
    isDragging ? styles.stageViewportDragging : '',
  ]
    .filter(Boolean)
    .join(' ');

  const cameraClassNames = [
    styles.stageCamera,
    isDragging ? styles.stageCameraDragging : '',
  ]
    .filter(Boolean)
    .join(' ');

  const zoomPercent = Math.round(zoom * 100);
  const currentImgUrl = activeSide === 'back' ? backImgUrl : frontImgUrl;
  const currentImgAlt =
    activeSide === 'back'
      ? 'Avaota-A1 T527 开发板背面俯视图（50-Pin 显示座、30-Pin MIPI CSI、TF 卡座与 SPI NAND 焊盘）'
      : 'Avaota-A1 T527 开发板正面俯视图（全志 T527 主控、双千兆网口、HDMI 2.0、DP、USB 3.0 与 40-Pin GPIO）';

  return (
    <div className={styles.explorerRoot}>
      <div className={styles.topBar}>
        <div className={styles.topBarTitleGroup}>
          <span className={styles.modeBadge}>整板接口总览</span>
          <span className={styles.topBarHeading}>
            点击图中硬件接口或切换正/背面视图，查看原理图引脚定义、复用冲突与实测命令
          </span>
        </div>

        <div className={styles.topBarRight}>
          <div className={styles.sideTabs} role="tablist" aria-label="切换开发板正面与背面视图">
            {SIDE_TABS.map((tab, idx) => {
              const isSelected = activeSide === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    sideTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`${styles.sideTabBtn} ${isSelected ? styles.sideTabBtnActive : ''}`}
                  onClick={() => switchSide(tab.id)}
                  onKeyDown={(e) => handleSideTabKeyDown(e, idx)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className={styles.cameraControls}>
            <button
              type="button"
              className={`${styles.camBtn} ${
                cameraMode === 'overview' && zoom <= 1.05 ? styles.camBtnActive : ''
              }`}
              onClick={applyOverview}
            >
              全板总览
            </button>
            <button
              type="button"
              className={`${styles.camBtn} ${
                cameraMode === 'focus' && zoom > 1.05 ? styles.camBtnActive : ''
              }`}
              onClick={() => applyFocusZoom()}
            >
              局部放大
            </button>
            <button
              type="button"
              className={styles.camBtn}
              onClick={() => handleStepZoom(-0.25)}
              aria-label="缩小视图"
            >
              －
            </button>
            <span className={styles.zoomChip}>{zoomPercent}%</span>
            <button
              type="button"
              className={styles.camBtn}
              onClick={() => handleStepZoom(0.25)}
              aria-label="放大视图"
            >
              ＋
            </button>
          </div>
        </div>
      </div>

      <div className={styles.explorerLayout}>
        <div className={styles.stageColumn}>
          <div
            ref={viewportRef}
            className={viewportClassNames}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onDoubleClick={handleStageDoubleClick}
          >
            <div
              className={cameraClassNames}
              style={{
                transform: `translate(${panPct.x}%, ${panPct.y}%) scale(${zoom})`,
              }}
            >
              <img
                src={currentImgUrl}
                alt={currentImgAlt}
                width={IMAGE_SIZE}
                height={IMAGE_SIZE}
                loading="lazy"
                decoding="async"
                className={styles.photoImg}
                draggable={false}
              />

              <svg
                className={styles.overlaySvg}
                viewBox={`0 0 ${IMAGE_SIZE} ${IMAGE_SIZE}`}
                preserveAspectRatio="xMidYMid meet"
                role="img"
                aria-label={`${currentImgAlt}接口标注层`}
              >
                <defs>
                  <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <filter id={shadowFilterId} x="-20%" y="-20%" width="140%" height="160%">
                    <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.16" />
                  </filter>

                  <mask id={maskId}>
                    <rect x="0" y="0" width={IMAGE_SIZE} height={IMAGE_SIZE} fill="white" />
                    {conflictTargets.map((item) =>
                      renderRect(item, { key: `mask-conf-${item.id}`, fill: '#555555' }),
                    )}
                    {coexistTargets.map((item) =>
                      renderRect(item, { key: `mask-coex-${item.id}`, fill: '#555555' }),
                    )}
                    {renderRect(activeItem, { fill: 'black' })}
                    {activeItem.secondaryRect && renderRect(activeItem.secondaryRect, { fill: 'black' })}
                  </mask>
                </defs>

                <rect
                  x="0"
                  y="0"
                  width={IMAGE_SIZE}
                  height={IMAGE_SIZE}
                  fill="rgba(255, 255, 255, 0.52)"
                  mask={`url(#${maskId})`}
                  style={{ pointerEvents: 'none' }}
                />

                {coexistTargets.map((item) => (
                  <g
                    key={`coex-${item.id}`}
                    className={styles.svgHotspot}
                    role="button"
                    tabIndex={0}
                    aria-label={`切换到并联接口 ${item.shortTitle}`}
                    onClick={() => handleSvgSelect(item.id)}
                    onKeyDown={(e) => handleHotspotKeyDown(e, item.id)}
                    onKeyUp={(e) => handleHotspotKeyUp(e, item.id)}
                  >
                    {renderRect(item, {
                      fill: 'rgba(5, 150, 105, 0.07)',
                      stroke: '#059669',
                      strokeWidth: '3.5',
                    })}
                  </g>
                ))}

                {conflictTargets.map((item) => (
                  <g
                    key={`conf-${item.id}-${conflictPulseKey}`}
                    className={styles.svgHotspot}
                    role="button"
                    tabIndex={0}
                    aria-label={`查看复用冲突接口 ${item.shortTitle}`}
                    onClick={() => handleSvgSelect(item.id)}
                    onKeyDown={(e) => handleHotspotKeyDown(e, item.id)}
                    onKeyUp={(e) => handleHotspotKeyUp(e, item.id)}
                  >
                    {renderRect(item, {
                      fill: 'rgba(234, 88, 12, 0.08)',
                      stroke: '#ea580c',
                      strokeWidth: '4',
                      className: conflictPulseKey > 0 ? styles.conflictEmphasis : '',
                    })}
                  </g>
                ))}

                <g style={{ pointerEvents: 'none' }}>
                  {[activeItem, activeItem.secondaryRect].filter(Boolean).map((box, idx) => {
                    const strokeColor = isSocSelected ? '#0f766e' : '#0284c7';
                    const haloColor = isSocSelected ? '#2dd4bf' : '#38bdf8';
                    return (
                      <g key={`act-${activeItem.id}-${idx}`}>
                        {renderRect(box, {
                          fill: 'none',
                          stroke: haloColor,
                          strokeWidth: '12',
                          strokeOpacity: '0.24',
                          filter: `url(#${glowFilterId})`,
                          className: styles.activeAura,
                        })}
                        {renderRect(box, {
                          fill: 'none',
                          stroke: strokeColor,
                          strokeWidth: '4.5',
                        })}
                        {renderRect(box, {
                          fill: 'none',
                          stroke: 'rgba(255, 255, 255, 0.88)',
                          strokeWidth: '1.5',
                        })}
                      </g>
                    );
                  })}
                </g>

                {sideItems
                  .filter(
                    (item) =>
                      item.id !== activeItem.id &&
                      !conflictIds.includes(item.id) &&
                      !coexistIds.includes(item.id),
                  )
                  .map((item) => {
                    const badgeW = item.code.length >= 4 ? 76 : 58;
                    return (
                      <g
                        key={`hit-${item.id}`}
                        className={styles.svgHotspot}
                        role="button"
                        tabIndex={0}
                        aria-label={`查看 ${item.code} ${item.shortTitle}`}
                        onClick={() => handleSvgSelect(item.id)}
                        onKeyDown={(e) => handleHotspotKeyDown(e, item.id)}
                        onKeyUp={(e) => handleHotspotKeyUp(e, item.id)}
                      >
                        {renderRect(item, { className: styles.hotspotIdleStroke })}
                        <g>
                          <rect
                            x={item.sockX - badgeW / 2}
                            y={item.sockY - 17}
                            width={badgeW}
                            height="34"
                            rx="17"
                            fill="rgba(255, 255, 255, 0.94)"
                            stroke="#94a3b8"
                            strokeWidth="2"
                            filter={`url(#${shadowFilterId})`}
                            className={styles.idleBadgeRect}
                          />
                          <text
                            x={item.sockX}
                            y={item.sockY + 0.5}
                            fill="#0f172a"
                            fontSize="18"
                            fontWeight="800"
                            textAnchor="middle"
                            dominantBaseline="central"
                            className={styles.idleBadgeText}
                            fontFamily="system-ui, -apple-system, sans-serif"
                          >
                            {item.code}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                {coexistTargets.map((item) => (
                  <LeaderCallout
                    key={`pill-coex-${item.id}`}
                    anchorX={item.anchorX}
                    anchorY={item.anchorY}
                    elbowX={item.elbowX}
                    x={item.labelX}
                    y={item.labelY}
                    text={`${item.code} · UART0 并联`}
                    tone="coexist"
                    shadowFilterId={shadowFilterId}
                    onClick={() => handleSvgSelect(item.id)}
                  />
                ))}

                {conflictTargets.map((item) => (
                  <LeaderCallout
                    key={`pill-conf-${item.id}`}
                    anchorX={item.anchorX}
                    anchorY={item.anchorY}
                    elbowX={item.elbowX}
                    x={item.labelX}
                    y={item.labelY}
                    text={`${item.code} · PL8–13 共用`}
                    tone="conflict"
                    shadowFilterId={shadowFilterId}
                    onClick={() => handleSvgSelect(item.id)}
                  />
                ))}

                <LeaderCallout
                  anchorX={activeItem.anchorX}
                  anchorY={activeItem.anchorY}
                  elbowX={activeItem.elbowX}
                  x={activeItem.labelX}
                  y={activeItem.labelY}
                  text={`${activeItem.code} · ${activeItem.shortTitle}`}
                  tone={isSocSelected ? 'soc' : 'active'}
                  shadowFilterId={shadowFilterId}
                />
              </svg>
            </div>
          </div>

          <div className={styles.stageLegend}>
            <div className={styles.legendItems}>
              <span className={styles.legendItem}>
                <span className={styles.swatchActive} />
                当前选中接口
              </span>
              <span className={styles.legendItem}>
                <span className={styles.swatchConflict} />
                引脚共用互斥
              </span>
              <span className={styles.legendItem}>
                <span className={styles.swatchCoexist} />
                并联共用接口
              </span>
            </div>
            <span className={styles.legendHint}>双击切换缩放 · 放大后支持拖拽平移</span>
          </div>
        </div>

        <div className={styles.inspectorColumn}>
          <div className={styles.inspectorHeader}>
            <div className={styles.badgeRow}>
              <span className={`${styles.codePill} ${isSocSelected ? styles.codePillSoc : ''}`}>
                {activeItem.code}
              </span>
              <span className={`${styles.metaPill} ${statusClass}`}>{activeItem.status}</span>
              <span className={styles.metaPill}>{activeItem.voltage}</span>
              <span className={styles.metaPill}>{activeItem.bus}</span>
            </div>
            <h3 className={styles.moduleTitle}>{activeItem.name}</h3>
            <p className={styles.moduleSubtitle}>{activeItem.subtitle}</p>
          </div>

          {activeItem.conflictNote && (
            <div className={`${styles.alertBox} ${styles.conflictBox}`} role="note">
              <div className={styles.alertTitle}>
                <span>引脚复用互斥提示</span>
                <div className={styles.alertActions}>
                  <button
                    type="button"
                    className={styles.inlineActionBtn}
                    onClick={handleLocateConflict}
                  >
                    在图中定位
                  </button>
                  {conflictTargets.map((item) => (
                    <button
                      key={`jump-conf-${item.id}`}
                      type="button"
                      className={styles.inlineActionBtn}
                      onClick={() => selectTarget(item.id)}
                    >
                      查看 {item.code}
                    </button>
                  ))}
                </div>
              </div>
              <div>{activeItem.conflictNote}</div>
            </div>
          )}

          {activeItem.coexistNote && (
            <div className={`${styles.alertBox} ${styles.coexistBox}`} role="note">
              <div className={styles.alertTitle}>
                <span>双路并联提示</span>
                <div className={styles.alertActions}>
                  {coexistTargets.map((item) => (
                    <button
                      key={`jump-coex-${item.id}`}
                      type="button"
                      className={styles.inlineActionBtn}
                      onClick={() => selectTarget(item.id)}
                    >
                      查看 {item.code}
                    </button>
                  ))}
                </div>
              </div>
              <div>{activeItem.coexistNote}</div>
            </div>
          )}

          <div>
            <div className={styles.sectionLabel}>核心引脚与硬件规格</div>
            <div className={styles.pinList}>
              {activeItem.pins.map(([k, v]) => (
                <div key={k} className={styles.pinRow}>
                  <span className={styles.pinKey}>{k}</span>
                  <span className={styles.pinVal}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {activeItem.tips && <p className={styles.tipText}>{activeItem.tips}</p>}

          {activeItem.verifyCmd && (
            <div className={styles.cmdCard}>
              <div className={styles.cmdTop}>
                <span>板端快速验证命令</span>
                <button type="button" className={styles.copyBtn} onClick={handleCopyCmd}>
                  {copiedId === activeItem.id ? '已复制' : '复制命令'}
                </button>
              </div>
              <pre className={styles.cmdPre}>{activeItem.verifyCmd}</pre>
            </div>
          )}

          <div className={styles.ctaRow}>
            {activeItem.lessonPath && (
              <Link className={styles.primaryLink} to={activeItem.lessonPath}>
                {activeItem.lessonLabel} →
              </Link>
            )}
            {activeItem.secondaryLessonPath && (
              <Link className={styles.secondaryLink} to={activeItem.secondaryLessonPath}>
                {activeItem.secondaryLessonLabel}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className={styles.selectorTray}>
        <div className={styles.categoryRow}>
          <div className={styles.filterGroup} role="group" aria-label="按类别筛选板载接口">
            {BOARD_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${styles.filterTab} ${
                  category === cat.id ? styles.filterTabActive : ''
                }`}
                aria-pressed={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <span className={styles.trayHint}>共 {filteredTrayItems.length} 项 · 点击任意模块自动切换正/背面视图</span>
        </div>

        <div className={styles.chipGrid}>
          {filteredTrayItems.map((item) => {
            const isActive = item.id === activeItem.id;
            const isConflict = conflictIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                className={`${styles.moduleChip} ${isActive ? styles.moduleChipActive : ''} ${
                  isConflict ? styles.moduleChipConflict : ''
                }`}
                onClick={() => selectTarget(item.id)}
              >
                <span className={styles.chipCode}>{item.code}</span>
                <span className={styles.chipName}>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
