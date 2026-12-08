import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  CONNECTOR_FILTERS,
  DOMAIN_FILTERS,
  FUNC_FILTERS,
  PINOUT_ROWS,
  PINOUT_STATS,
} from './pinoutData';
import styles from './styles.module.css';

const DOMAIN_CLASS_MAP = {
  '1v8': styles.badge1v8,
  '3v3': styles.badge3v3,
  pwr5: styles.badgePwr5,
  pwr3: styles.badgePwr3,
  gnd: styles.badgeGnd,
  nc: styles.badgeNc,
};

const CONN_CLASS_MAP = {
  H1: styles.connH1,
  FPC1: styles.connFpc1,
  FPC2: styles.connFpc2,
};

function csvEscape(value) {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export default function T527PinoutTable() {
  const captionId = useId();
  const searchId = useId();
  const [query, setQuery] = useState('');
  const [connFilter, setConnFilter] = useState('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [funcFilter, setFuncFilter] = useState('all');

  useEffect(() => {
    const onSelectFromDiagram = (e) => {
      if (!e.detail) return;
      if (e.detail.conn) setConnFilter(e.detail.conn);
      if (typeof e.detail.query === 'string') setQuery(e.detail.query);
    };
    window.addEventListener('t527-pinout-select', onSelectFromDiagram);
    return () => window.removeEventListener('t527-pinout-select', onSelectFromDiagram);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredRows = useMemo(() => {
    return PINOUT_ROWS.filter((row) => {
      if (connFilter !== 'all' && row.conn !== connFilter) return false;
      if (domainFilter === '3v3' && row.domainType !== '3v3') return false;
      if (domainFilter === '1v8' && row.domainType !== '1v8') return false;
      if (domainFilter === 'pwr' && row.domainType !== 'pwr5' && row.domainType !== 'pwr3') {
        return false;
      }
      if (domainFilter === 'gnd' && row.domainType !== 'gnd' && row.domainType !== 'nc') {
        return false;
      }
      if (funcFilter !== 'all' && !row.tags.includes(funcFilter)) return false;
      if (!normalizedQuery) return true;
      if (/^(h1|fpc1|fpc2)-\d+$/.test(normalizedQuery)) {
        return row.id.toLowerCase() === normalizedQuery;
      }
      const haystack = [
        `${row.conn}-${row.pin}`,
        `pin${row.pin}`,
        `p${row.pin}`,
        String(row.pin),
        row.conn,
        row.connLabel,
        row.net,
        row.socPin,
        row.ball,
        row.domain,
        row.usage,
        row.mux.join(' '),
        row.note,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [connFilter, domainFilter, funcFilter, normalizedQuery]);

  const handleReset = () => {
    setQuery('');
    setConnFilter('all');
    setDomainFilter('all');
    setFuncFilter('all');
  };

  const handleExportCsv = () => {
    const header = [
      '连接器',
      'Pin#',
      '板级网络名',
      'T527芯片引脚',
      'BGA球号',
      'IO电平/电源域',
      '板载用途',
      'T527芯片复用功能',
      '设计注意事项',
    ];
    const lines = [header.map(csvEscape).join(',')];
    for (const r of filteredRows) {
      lines.push(
        [
          `${r.conn} (${r.connLabel})`,
          r.pin,
          r.net,
          r.socPin,
          r.ball,
          r.domain,
          r.usage,
          r.mux.join(' / '),
          r.note,
        ]
          .map(csvEscape)
          .join(','),
      );
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      filteredRows.length === PINOUT_ROWS.length
        ? 'Avaota-A1-T527-120Pin-Expansion-Pinout.csv'
        : `Avaota-A1-T527-Pinout-Filtered-${filteredRows.length}pins.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hasActiveFilter =
    Boolean(normalizedQuery) ||
    connFilter !== 'all' ||
    domainFilter !== 'all' ||
    funcFilter !== 'all';

  return (
    <div className={styles.root}>
      <div className={styles.statsBar}>
        <div className={styles.statChip}>
          <strong>{PINOUT_STATS.total}</strong>
          <span>扩展总引脚 (40P + 50P + 30P)</span>
        </div>
        <div className={styles.statChip}>
          <strong>{PINOUT_STATS.io3v3}</strong>
          <span>3.3V IO（40P / 50P 显示）</span>
        </div>
        <div className={styles.statChip}>
          <strong>{PINOUT_STATS.io1v8}</strong>
          <span>1.8V IO（30P MIPI CSI）</span>
        </div>
        <div className={styles.statChip}>
          <strong>3 组接口</strong>
          <span>正面 H1 · 背面 FPC1 / FPC2</span>
        </div>
      </div>

      <div className={styles.controlsCard}>
        <div className={styles.topRow}>
          <div className={styles.searchWrap}>
            <label htmlFor={searchId} className={styles.srOnly}>
              搜索连接器、Pin 号、GPIO、网络名或复用功能
            </label>
            <input
              id={searchId}
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索 Pin 号、GPIO（如 PE13 / PL10 / PD0 / PK4）、网络名（如 UART0 / DSI / MCSI0）或复用功能…"
            />
          </div>

          <div className={styles.actionGroup}>
            {hasActiveFilter && (
              <button type="button" className={styles.btnGhost} onClick={handleReset}>
                重置筛选
              </button>
            )}
            <button
              type="button"
              className={styles.btnExport}
              onClick={handleExportCsv}
              title="导出当前筛选结果为 UTF-8 CSV 表格（可直接用 Excel 打开）"
            >
              导出 CSV ({filteredRows.length})
            </button>
          </div>
        </div>

        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>扩展连接器</span>
          <div className={styles.pillRow}>
            {CONNECTOR_FILTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.pill} ${connFilter === c.id ? styles.pillActive : ''}`}
                aria-pressed={connFilter === c.id}
                onClick={() => setConnFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>电源与电平</span>
          <div className={styles.pillRow}>
            {DOMAIN_FILTERS.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`${styles.pill} ${domainFilter === d.id ? styles.pillActive : ''}`}
                aria-pressed={domainFilter === d.id}
                onClick={() => setDomainFilter(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>按功能筛选</span>
          <div className={styles.pillRow}>
            <button
              type="button"
              className={`${styles.pill} ${funcFilter === 'all' ? styles.pillActive : ''}`}
              aria-pressed={funcFilter === 'all'}
              onClick={() => setFuncFilter('all')}
            >
              全部功能
            </button>
            {FUNC_FILTERS.map((fn) => (
              <button
                key={fn}
                type="button"
                className={`${styles.pill} ${funcFilter === fn ? styles.pillActive : ''}`}
                aria-pressed={funcFilter === fn}
                onClick={() => setFuncFilter(funcFilter === fn ? 'all' : fn)}
              >
                {fn}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.resultBar} aria-live="polite">
          当前显示 <strong>{filteredRows.length}</strong> / {PINOUT_ROWS.length} 个引脚
          {funcFilter !== 'all' && (
            <span className={styles.resultHint}>
              · 已按复用包含 <code>{funcFilter}</code> 筛选
            </span>
          )}
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className={styles.tableWrapper}
      >
        <table className={styles.table}>
          <caption id={captionId} className={styles.srOnly}>
            Avaota-A1 T527 开发板 40-Pin GPIO (H1)、50-Pin 显示扩展 (FPC1) 与 30-Pin MIPI CSI (FPC2) 共 120 路完整引脚定义与复用功能总表
          </caption>
          <thead>
            <tr>
              <th scope="col">接口 / Pin</th>
              <th scope="col">板级网络名</th>
              <th scope="col">T527 引脚 / 球号</th>
              <th scope="col">IO 电平 / 电源域</th>
              <th scope="col">板载用途与注意事项</th>
              <th scope="col">T527 芯片复用功能 (Mux)</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.emptyCell}>
                  没有匹配当前筛选条件的引脚，请尝试放宽关键词或点击「重置筛选」。
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr key={row.id}>
                  <th scope="row" className={styles.pinCell}>
                    <span className={`${styles.connTag} ${CONN_CLASS_MAP[row.conn] || ''}`}>
                      {row.conn}
                    </span>
                    <span className={styles.pinNum}>#{row.pin}</span>
                  </th>
                  <td className={styles.monoCell}>
                    <code>{row.net}</code>
                  </td>
                  <td className={styles.socCell}>
                    <strong>{row.socPin}</strong>
                    {row.ball && row.ball !== '-' && (
                      <span className={styles.ballBadge}>{row.ball}</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`${styles.domainBadge} ${DOMAIN_CLASS_MAP[row.domainType] || ''}`}
                    >
                      {row.domain}
                    </span>
                  </td>
                  <td className={styles.usageCell}>
                    <div className={styles.usageText}>{row.usage}</div>
                    {row.note && <div className={styles.noteLine}>⚠ {row.note}</div>}
                  </td>
                  <td className={styles.muxCell}>
                    {row.mux.length > 0 ? (
                      <div className={styles.muxList}>
                        {row.mux.map((fn) => {
                          const isHit =
                            (funcFilter !== 'all' &&
                              fn.toUpperCase().includes(
                                funcFilter === 'I2C'
                                  ? 'TWI'
                                  : funcFilter === '显示/触摸'
                                    ? 'LCD'
                                    : funcFilter === '摄像头'
                                      ? 'CSI'
                                      : funcFilter === 'I2S/音频'
                                        ? 'I2S'
                                        : funcFilter,
                              )) ||
                            (normalizedQuery && fn.toLowerCase().includes(normalizedQuery));
                          return (
                            <span
                              key={fn}
                              className={`${styles.muxTag} ${isHit ? styles.muxTagHit : ''}`}
                            >
                              {fn}
                            </span>
                          );
                        })}
                      </div>
                    ) : (
                      <span className={styles.mutedDash}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
