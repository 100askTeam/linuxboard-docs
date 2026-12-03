import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  DOMAIN_FILTERS,
  FUNC_FILTERS,
  PINOUT_EDGES,
  PINOUT_ROWS,
} from './pinoutData';
import styles from './styles.module.css';

const DOMAIN_CLASS_MAP = {
  '1v8': styles.badge1v8,
  '3v3': styles.badge3v3,
  pwr: styles.badgePwr,
  sys: styles.badgeSys,
  gnd: styles.badgeGnd,
};

function csvEscape(value) {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export default function T153PinoutTable() {
  const captionId = useId();
  const searchId = useId();
  const [query, setQuery] = useState('');
  const [edgeFilter, setEdgeFilter] = useState('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [funcFilter, setFuncFilter] = useState('all');

  useEffect(() => {
    const onMapEdge = (e) => {
      if (e.detail) setEdgeFilter(String(e.detail));
    };
    window.addEventListener('t153-pinout-edge', onMapEdge);
    return () => window.removeEventListener('t153-pinout-edge', onMapEdge);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('t153-table-edge-sync', { detail: edgeFilter }));
  }, [edgeFilter]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredRows = useMemo(() => {
    return PINOUT_ROWS.filter((row) => {
      if (edgeFilter !== 'all' && String(row.edge) !== edgeFilter) return false;
      if (domainFilter !== 'all' && row.domainType !== domainFilter) return false;
      if (funcFilter !== 'all' && !row.tags.includes(funcFilter)) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        `pin${row.pin}`,
        `p${row.pin}`,
        String(row.pin),
        row.coreNet,
        row.socPin,
        row.ball,
        row.domain,
        row.baseNet,
        row.baseUsage,
        row.mux.join(' '),
        row.note,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [edgeFilter, domainFilter, funcFilter, normalizedQuery]);

  const handleReset = () => {
    setQuery('');
    setEdgeFilter('all');
    setDomainFilter('all');
    setFuncFilter('all');
  };

  const handleExportCsv = () => {
    const header = [
      'Pin#',
      '所在边',
      '核心板网络名',
      'T153MX芯片引脚',
      'BGA球号',
      '默认IO电平/电源域',
      'OmniGate底板网络',
      'OmniGate底板用途',
      'T153MX芯片全功能复用',
      '设计注意事项',
    ];
    const lines = [header.map(csvEscape).join(',')];
    for (const r of filteredRows) {
      lines.push(
        [
          r.pin,
          `边 ${r.edge}`,
          r.coreNet,
          r.socPin,
          r.ball,
          r.domain,
          r.baseNet,
          r.baseUsage,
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
        ? 'mCore-T153MX-140Pin-Pinout.csv'
        : `mCore-T153MX-Pinout-Filtered-${filteredRows.length}pins.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hasActiveFilter =
    Boolean(normalizedQuery) ||
    edgeFilter !== 'all' ||
    domainFilter !== 'all' ||
    funcFilter !== 'all';

  return (
    <div className={styles.root}>
      {/* Summary metrics bar */}
      <div className={styles.statsBar}>
        <div className={styles.statChip}>
          <strong>140</strong>
          <span>邮票孔总引脚</span>
        </div>
        <div className={styles.statChip}>
          <strong>78</strong>
          <span>默认 1.8V IO</span>
        </div>
        <div className={styles.statChip}>
          <strong>51</strong>
          <span>默认 3.3V IO</span>
        </div>
        <div className={styles.statChip}>
          <strong>4 + 4 + 3</strong>
          <span>电源 / 系统 / GND</span>
        </div>
      </div>

      {/* Filter & Search controls */}
      <div className={styles.controlsCard}>
        <div className={styles.topRow}>
          <div className={styles.searchWrap}>
            <label htmlFor={searchId} className={styles.srOnly}>
              搜索引脚编号、GPIO、网络名或复用功能
            </label>
            <input
              id={searchId}
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索 Pin 号、GPIO（如 PJ4/PD0）、底板网络（如 RS485/CAN/DSI）或复用功能（如 PWM/SPI2/UART7）…"
            />
          </div>

          <div className={styles.actionGroup}>
            {hasActiveFilter && (
              <button
                type="button"
                className={styles.btnGhost}
                onClick={handleReset}
              >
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
          <span className={styles.filterLabel}>邮票孔边位</span>
          <div className={styles.pillRow}>
            {PINOUT_EDGES.map((e) => (
              <button
                key={e.id}
                type="button"
                className={`${styles.pill} ${edgeFilter === e.id ? styles.pillActive : ''}`}
                aria-pressed={edgeFilter === e.id}
                onClick={() => setEdgeFilter(e.id)}
              >
                {e.label}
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
              · 已按芯片复用包含 <code>{funcFilter}</code> 筛选
            </span>
          )}
        </div>
      </div>

      {/* Accessible responsive scrollable data table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className={styles.tableWrapper}
      >
        <table className={styles.table}>
          <caption id={captionId} className={styles.srOnly}>
            mCore-T153MX 核心板 140-Pin 邮票孔完整引脚定义、IO 电压域、OmniGate 底板用途与芯片复用功能总表
          </caption>
          <thead>
            <tr>
              <th scope="col">Pin</th>
              <th scope="col">核心板网络名</th>
              <th scope="col">T153MX 引脚 / 球号</th>
              <th scope="col">默认 IO 电源域</th>
              <th scope="col">OmniGate 底板连接与用途</th>
              <th scope="col">T153MX 芯片复用功能 (Mux)</th>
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
                <tr key={row.pin}>
                  <th scope="row" className={styles.pinCell}>
                    <span className={styles.pinNum}>{row.pin}</span>
                    <span className={styles.edgeTag}>E{row.edge}</span>
                  </th>
                  <td className={styles.monoCell}>
                    <code>{row.coreNet}</code>
                  </td>
                  <td className={styles.socCell}>
                    <strong>{row.socPin}</strong>
                    {row.ball && row.ball !== '-' && row.ball !== 'GND' && (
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
                  <td className={styles.baseCell}>
                    <div className={styles.baseNetLine}>
                      {row.baseNet !== 'NC' ? (
                        <code className={styles.baseNetCode}>{row.baseNet}</code>
                      ) : (
                        <span className={styles.ncTag}>悬空 NC</span>
                      )}
                    </div>
                    <div className={styles.baseUsageText}>{row.baseUsage}</div>
                    {row.note && (
                      <div className={styles.noteLine}>⚠ {row.note}</div>
                    )}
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
                                  : funcFilter === 'MIPI/LCD'
                                    ? 'DSI'
                                    : funcFilter,
                              )) ||
                            (normalizedQuery &&
                              fn.toLowerCase().includes(normalizedQuery));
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
