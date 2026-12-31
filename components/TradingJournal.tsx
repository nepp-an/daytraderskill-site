'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  BAR_REPLAY_STORAGE_KEY,
  JOURNAL_STORAGE_KEY,
  SAMPLE_TRADES,
  SETUP_TAGS,
  calculateDollarPnl,
  calculateRMultiple,
  computeJournalStats,
  convertReplayRunsToJournalTrades,
  exportTradesToCsv,
  sanitizeStoredTrades,
  validateTradeDraft,
  type JournalTrade,
  type SavedReplayRunLike,
  type SetupTag,
  type TradeDirection,
} from '@/lib/trading-journal';

function formatSignedR(val: number | null): string {
  if (val == null) return '—';
  return `${val > 0 ? '+' : ''}${val.toFixed(2)}R`;
}

function formatSignedDollar(val: number | null): string {
  if (val == null) return '—';
  const sign = val > 0 ? '+' : val < 0 ? '-' : '';
  return `${sign}$${Math.abs(val).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function TradingJournal() {
  const [trades, setTrades] = useState<JournalTrade[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Quick-add form state
  const [date, setDate] = useState('2026-12-31');
  const [symbol, setSymbol] = useState('SPY');
  const [direction, setDirection] = useState<TradeDirection>('long');
  const [setup, setSetup] = useState<SetupTag>('Breakout');
  const [entry, setEntry] = useState('590.00');
  const [stop, setStop] = useState('588.50');
  const [exit, setExit] = useState('593.00');
  const [shares, setShares] = useState('50');
  const [followedPlan, setFollowedPlan] = useState(true);
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Filters & inline confirm
  const [filterSetup, setFilterSetup] = useState<'ALL' | SetupTag>('ALL');
  const [filterPlan, setFilterPlan] = useState<'ALL' | 'YES' | 'NO'>('ALL');
  const [filterDir, setFilterDir] = useState<'ALL' | TradeDirection>('ALL');
  const [confirmClear, setConfirmClear] = useState(false);
  const [replayRuns, setReplayRuns] = useState<SavedReplayRunLike[]>([]);

  useEffect(() => {
    setDate(todayIso());
    try {
      const raw = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
      if (raw) {
        const parsed = sanitizeStoredTrades(JSON.parse(raw));
        setTrades(parsed);
      }
      const rawReplay = window.localStorage.getItem(BAR_REPLAY_STORAGE_KEY);
      if (rawReplay) {
        const parsedReplay = JSON.parse(rawReplay);
        if (Array.isArray(parsedReplay)) {
          setReplayRuns(parsedReplay as SavedReplayRunLike[]);
        }
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(trades));
    } catch {
      // Ignore storage quota errors
    }
  }, [trades, hydrated]);

  const filteredTrades = useMemo(() => {
    return trades.filter((t) => {
      if (filterSetup !== 'ALL' && t.setup !== filterSetup) return false;
      if (filterPlan === 'YES' && !t.followedPlan) return false;
      if (filterPlan === 'NO' && t.followedPlan) return false;
      if (filterDir !== 'ALL' && t.direction !== filterDir) return false;
      return true;
    });
  }, [trades, filterSetup, filterPlan, filterDir]);

  const stats = useMemo(() => computeJournalStats(filteredTrades), [filteredTrades]);

  const livePreview = useMemo(() => {
    const e = Number(entry);
    const s = Number(stop);
    const x = Number(exit);
    const sh = shares.trim() === '' ? null : Number(shares);
    const r = calculateRMultiple(direction, e, s, x);
    const pnl = calculateDollarPnl(direction, e, x, sh);
    return { r, pnl };
  }, [direction, entry, stop, exit, shares]);

  const importableReplayCount = useMemo(
    () => convertReplayRunsToJournalTrades(replayRuns, trades).length,
    [replayRuns, trades]
  );

  function handleAddTrade(ev: React.FormEvent) {
    ev.preventDefault();
    setFormError(null);
    setStatusMsg(null);

    const res = validateTradeDraft({
      date,
      symbol,
      direction,
      setup,
      entry,
      stop,
      exit,
      shares,
      followedPlan,
      note,
    });

    if (!res.ok) {
      setFormError(res.error);
      return;
    }

    const newTrade: JournalTrade = {
      ...res.trade,
      id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setTrades((prev) => [newTrade, ...prev]);
    setNote('');
    setConfirmClear(false);
    setStatusMsg(
      `Logged ${newTrade.symbol} ${newTrade.direction.toUpperCase()} (${formatSignedR(res.rMultiple)}).`
    );
  }

  function handleLoadSamples() {
    setFormError(null);
    setConfirmClear(false);
    const existingIds = new Set(trades.map((t) => t.id));
    const toAdd = SAMPLE_TRADES.filter((t) => !existingIds.has(t.id));
    if (toAdd.length === 0) {
      setStatusMsg('All 6 sample trades are already in your journal.');
      return;
    }
    setTrades((prev) => [...toAdd, ...prev]);
    setStatusMsg(`Loaded ${toAdd.length} sample trades so you can inspect the stats and R-curve.`);
  }

  function handleImportReplay() {
    setFormError(null);
    const imported = convertReplayRunsToJournalTrades(replayRuns, trades);
    if (imported.length === 0) {
      setStatusMsg('No new Bar Replay runs found to import.');
      return;
    }
    setTrades((prev) => [...imported, ...prev]);
    setStatusMsg(`Imported ${imported.length} Bar Replay run${imported.length === 1 ? '' : 's'} into your journal.`);
  }

  function handleDeleteTrade(id: string) {
    setTrades((prev) => prev.filter((t) => t.id !== id));
    setStatusMsg('Trade removed.');
  }

  function handleClearAll() {
    setTrades([]);
    setConfirmClear(false);
    setStatusMsg('Journal cleared from local storage.');
  }

  function handleExportCsv() {
    if (filteredTrades.length === 0) return;
    const csv = exportTradesToCsv(filteredTrades);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trading-journal-${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMsg(`Exported ${filteredTrades.length} trade${filteredTrades.length === 1 ? '' : 's'} to CSV.`);
  }

  // Build SVG Cumulative R-Multiple Equity Curve geometry
  const svgW = 720;
  const svgH = 220;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 28;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const curvePts = stats.equityCurve;
  const allR = [0, ...curvePts.map((p) => p.cumR)];
  const minR = Math.min(...allR, -1);
  const maxR = Math.max(...allR, 1);
  const spanR = Math.max(maxR - minR, 0.5);

  const xFor = (idx: number, total: number) => {
    if (total <= 1) return padL + plotW;
    return padL + (idx / total) * plotW;
  };
  const yFor = (val: number) => padT + ((maxR - val) / spanR) * plotH;
  const zeroY = yFor(0);

  const lineCoords =
    curvePts.length > 0
      ? [
          `${padL.toFixed(1)},${zeroY.toFixed(1)}`,
          ...curvePts.map((pt, i) => `${xFor(i + 1, curvePts.length).toFixed(1)},${yFor(pt.cumR).toFixed(1)}`),
        ]
      : [];

  const areaPath =
    curvePts.length > 0
      ? `M ${padL.toFixed(1)} ${zeroY.toFixed(1)} ` +
        curvePts
          .map((pt, i) => `L ${xFor(i + 1, curvePts.length).toFixed(1)} ${yFor(pt.cumR).toFixed(1)}`)
          .join(' ') +
        ` L ${xFor(curvePts.length, curvePts.length).toFixed(1)} ${zeroY.toFixed(1)} Z`
      : '';

  const curvePositive = stats.netCumulativeR >= 0;

  return (
    <section className="tj-shell" aria-label="Interactive trading journal">
      <div className="tj-toolbar">
        <div className="tj-toolbar-left">
          <button type="button" className="btn secondary tj-btn-sm" onClick={handleLoadSamples}>
            Load 6 sample trades
          </button>
          {importableReplayCount > 0 ? (
            <button type="button" className="btn secondary tj-btn-sm" onClick={handleImportReplay}>
              Import Bar Replay runs ({importableReplayCount})
            </button>
          ) : (
            <span className="tj-replay-hint">
              No saved replay runs yet —{' '}
              <Link href="/tools/day-trading-simulator/">run Bar Replay</Link> to import results.
            </span>
          )}
        </div>

        <div className="tj-toolbar-right">
          <button
            type="button"
            className="btn secondary tj-btn-sm"
            onClick={handleExportCsv}
            disabled={filteredTrades.length === 0}
          >
            Export CSV
          </button>
          {trades.length > 0 && !confirmClear && (
            <button
              type="button"
              className="btn tj-btn-sm tj-btn-danger"
              onClick={() => setConfirmClear(true)}
            >
              Clear all
            </button>
          )}
          {confirmClear && (
            <span className="tj-confirm-inline">
              <span>Clear {trades.length} trades?</span>
              <button type="button" className="btn tj-btn-sm tj-btn-danger" onClick={handleClearAll}>
                Confirm
              </button>
              <button
                type="button"
                className="btn secondary tj-btn-sm"
                onClick={() => setConfirmClear(false)}
              >
                Cancel
              </button>
            </span>
          )}
        </div>
      </div>

      {/* 6 KPI Analytics Dashboard */}
      <div className="tj-kpi-grid" role="region" aria-label="Journal analytics summary">
        <div className="tj-kpi">
          <span className="tj-kpi-label">Total Trades</span>
          <strong className="tj-kpi-value">{stats.totalTrades}</strong>
          <span className="tj-kpi-sub">
            {stats.totalTrades > 0
              ? `${stats.wins}W · ${stats.losses}L${stats.breakevens ? ` · ${stats.breakevens}BE` : ''}`
              : 'Log or load samples'}
          </span>
        </div>

        <div className="tj-kpi">
          <span className="tj-kpi-label">Win Rate</span>
          <strong className="tj-kpi-value">
            {stats.winRatePct != null ? `${stats.winRatePct.toFixed(1)}%` : '—'}
          </strong>
          <span className="tj-kpi-sub">
            {stats.avgWinR != null && stats.avgLossR != null
              ? `Avg +${stats.avgWinR.toFixed(2)}R / -${stats.avgLossR.toFixed(2)}R`
              : 'Need closed trades'}
          </span>
        </div>

        <div className="tj-kpi">
          <span className="tj-kpi-label">Avg R-Multiple</span>
          <strong
            className={`tj-kpi-value ${
              stats.avgR == null ? '' : stats.avgR >= 0 ? 'pos' : 'neg'
            }`}
          >
            {formatSignedR(stats.avgR)}
          </strong>
          <span className="tj-kpi-sub">Normalized per 1R risk</span>
        </div>

        <div className="tj-kpi">
          <span className="tj-kpi-label">Expectancy</span>
          <strong
            className={`tj-kpi-value ${
              stats.expectancyR == null ? '' : stats.expectancyR >= 0 ? 'pos' : 'neg'
            }`}
          >
            {stats.expectancyR != null ? `${formatSignedR(stats.expectancyR)}/trade` : '—'}
          </strong>
          <span className="tj-kpi-sub">Win%×AvgW − Loss%×AvgL</span>
        </div>

        <div className="tj-kpi">
          <span className="tj-kpi-label">Rule Adherence</span>
          <strong className="tj-kpi-value">
            {stats.ruleAdherencePct != null ? `${stats.ruleAdherencePct.toFixed(0)}%` : '—'}
          </strong>
          <span className="tj-kpi-sub">
            Plan: {formatSignedR(stats.planFollowedAvgR)} · Break:{' '}
            {formatSignedR(stats.ruleBreakAvgR)}
          </span>
        </div>

        <div className="tj-kpi">
          <span className="tj-kpi-label">Net Cumulative R</span>
          <strong
            className={`tj-kpi-value ${
              stats.totalTrades === 0 ? '' : stats.netCumulativeR >= 0 ? 'pos' : 'neg'
            }`}
          >
            {stats.totalTrades > 0 ? formatSignedR(stats.netCumulativeR) : '—'}
          </strong>
          <span className="tj-kpi-sub">
            {stats.netDollarPnl != null
              ? `Net P/L: ${formatSignedDollar(stats.netDollarPnl)}`
              : `Max DD: -${stats.maxDrawdownR.toFixed(2)}R`}
          </span>
        </div>
      </div>

      {/* Cumulative R-Multiple SVG Equity Curve */}
      <div className="tj-chart-box">
        <div className="tj-chart-head">
          <span className="tj-chart-title">Cumulative R-Multiple Curve</span>
          <span className="tj-chart-meta">
            Peak: {formatSignedR(stats.totalTrades > 0 ? stats.peakCumR : null)} · Max DD:{' '}
            {stats.totalTrades > 0 ? `-${stats.maxDrawdownR.toFixed(2)}R` : '—'}
          </span>
        </div>
        <svg
          className="tj-svg"
          viewBox={`0 0 ${svgW} ${svgH}`}
          width={svgW}
          height={svgH}
          role="img"
          aria-label="Cumulative R-multiple equity curve across logged trades"
        >
          {/* Horizontal grid + Y ticks */}
          {[maxR, 0, minR].map((tick, idx) => {
            const y = yFor(tick);
            const isZero = Math.abs(tick) < 0.001;
            return (
              <g key={idx}>
                <line
                  x1={padL}
                  x2={svgW - padR}
                  y1={y}
                  y2={y}
                  stroke={isZero ? '#4d6a87' : '#1f3042'}
                  strokeWidth={isZero ? 1.25 : 1}
                  strokeDasharray={isZero ? '4 4' : undefined}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill={isZero ? '#c5d7e8' : '#8aa2ba'}
                >
                  {tick > 0 ? `+${tick.toFixed(1)}R` : `${tick.toFixed(1)}R`}
                </text>
              </g>
            );
          })}

          {curvePts.length > 0 ? (
            <>
              {stats.peakCumR > 0 && (
                <line
                  x1={padL}
                  x2={svgW - padR}
                  y1={yFor(stats.peakCumR)}
                  y2={yFor(stats.peakCumR)}
                  stroke="rgba(89, 211, 154, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
              )}
              <path
                d={areaPath}
                fill={curvePositive ? 'rgba(89, 211, 154, 0.14)' : 'rgba(239, 140, 126, 0.14)'}
              />
              <polyline
                fill="none"
                stroke={curvePositive ? '#59d39a' : '#ef8c7e'}
                strokeWidth="2.4"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={lineCoords.join(' ')}
              />
              {curvePts.map((pt, i) => {
                const cx = xFor(i + 1, curvePts.length);
                const cy = yFor(pt.cumR);
                return (
                  <circle
                    key={`pt-${pt.index}`}
                    cx={cx}
                    cy={cy}
                    r={curvePts.length > 25 ? 2.5 : 3.8}
                    fill={pt.r >= 0 ? '#59d39a' : '#ef8c7e'}
                    stroke="#0a1017"
                    strokeWidth="1.2"
                  >
                    <title>
                      {`#${pt.index} ${pt.date} ${pt.symbol}: ${formatSignedR(pt.r)} (Cum ${formatSignedR(pt.cumR)})`}
                    </title>
                  </circle>
                );
              })}
              <text x={padL} y={svgH - 8} fontSize="11" fill="#8aa2ba">
                Start (0R)
              </text>
              <text x={svgW - padR} y={svgH - 8} textAnchor="end" fontSize="11" fill="#8aa2ba">
                Trade #{curvePts.length} ({curvePts[curvePts.length - 1].date})
              </text>
            </>
          ) : (
            <text
              x={svgW / 2}
              y={svgH / 2 + 4}
              textAnchor="middle"
              fontSize="13"
              fill="#8aa2ba"
            >
              Add a trade below or click &quot;Load 6 sample trades&quot; to plot your cumulative R curve.
            </text>
          )}
        </svg>
      </div>

      {/* Quick-Add Trade Form */}
      <form className="tj-form" onSubmit={handleAddTrade} noValidate>
        <div className="tj-form-head">
          <h2 className="tj-form-title">Log a trade</h2>
          <div className="tj-live-preview" aria-live="polite">
            <span>
              Live R:{' '}
              <strong
                className={
                  livePreview.r == null ? '' : livePreview.r >= 0 ? 'pos' : 'neg'
                }
              >
                {formatSignedR(livePreview.r)}
              </strong>
            </span>
            {livePreview.pnl != null && (
              <span>
                Est. P/L:{' '}
                <strong className={livePreview.pnl >= 0 ? 'pos' : 'neg'}>
                  {formatSignedDollar(livePreview.pnl)}
                </strong>
              </span>
            )}
          </div>
        </div>

        <div className="tj-form-grid">
          <label className="tj-field">
            <span>Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </label>

          <label className="tj-field">
            <span>Symbol</span>
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              placeholder="SPY"
              maxLength={12}
              required
            />
          </label>

          <label className="tj-field">
            <span>Direction</span>
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as TradeDirection)}
            >
              <option value="long">Long</option>
              <option value="short">Short</option>
            </select>
          </label>

          <label className="tj-field">
            <span>Setup</span>
            <select value={setup} onChange={(e) => setSetup(e.target.value as SetupTag)}>
              {SETUP_TAGS.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </label>

          <label className="tj-field">
            <span>Entry ($)</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              required
            />
          </label>

          <label className="tj-field">
            <span>Stop ($)</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={stop}
              onChange={(e) => setStop(e.target.value)}
              required
            />
          </label>

          <label className="tj-field">
            <span>Exit ($)</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={exit}
              onChange={(e) => setExit(e.target.value)}
              required
            />
          </label>

          <label className="tj-field">
            <span>Shares (optional)</span>
            <input
              type="number"
              step="1"
              min="1"
              value={shares}
              onChange={(e) => setShares(e.target.value)}
              placeholder="Optional"
            />
          </label>
        </div>

        <div className="tj-form-bottom">
          <label className="tj-field tj-note-field">
            <span>Review note (1 line)</span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Did you wait for the trigger? Respect the stop?"
              maxLength={240}
            />
          </label>

          <div className="tj-plan-toggle" role="group" aria-label="Followed plan">
            <span className="tj-plan-label">Followed plan?</span>
            <div className="tj-seg">
              <button
                type="button"
                className={`tj-seg-btn ${followedPlan ? 'active' : ''}`}
                onClick={() => setFollowedPlan(true)}
                aria-pressed={followedPlan}
              >
                Yes
              </button>
              <button
                type="button"
                className={`tj-seg-btn ${!followedPlan ? 'active warn' : ''}`}
                onClick={() => setFollowedPlan(false)}
                aria-pressed={!followedPlan}
              >
                No
              </button>
            </div>
          </div>

          <button type="submit" className="btn primary tj-submit-btn">
            Add trade
          </button>
        </div>

        {formError && (
          <p className="tj-feedback error" role="alert">
            {formError}
          </p>
        )}
        {statusMsg && !formError && (
          <p className="tj-feedback ok" role="status">
            {statusMsg}
          </p>
        )}
      </form>

      {/* Filters & Trade Log Table */}
      <div className="tj-log-section">
        <div className="tj-filter-bar">
          <span className="tj-filter-count">
            Showing {filteredTrades.length} of {trades.length} trade
            {trades.length === 1 ? '' : 's'}
          </span>
          <div className="tj-filter-controls">
            <label>
              <span className="sr-only">Filter by setup</span>
              <select
                aria-label="Filter by setup"
                value={filterSetup}
                onChange={(e) => setFilterSetup(e.target.value as 'ALL' | SetupTag)}
              >
                <option value="ALL">All setups</option>
                {SETUP_TAGS.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by rule adherence</span>
              <select
                aria-label="Filter by rule adherence"
                value={filterPlan}
                onChange={(e) => setFilterPlan(e.target.value as 'ALL' | 'YES' | 'NO')}
              >
                <option value="ALL">All plan grades</option>
                <option value="YES">Followed plan</option>
                <option value="NO">Broke rule</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by direction</span>
              <select
                aria-label="Filter by direction"
                value={filterDir}
                onChange={(e) => setFilterDir(e.target.value as 'ALL' | TradeDirection)}
              >
                <option value="ALL">Long &amp; Short</option>
                <option value="long">Long only</option>
                <option value="short">Short only</option>
              </select>
            </label>
          </div>
        </div>

        <div className="tj-table-wrap">
          <table className="tj-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Symbol</th>
                <th>Side</th>
                <th>Setup</th>
                <th>Entry / Stop / Exit</th>
                <th>R</th>
                <th>$ P/L</th>
                <th>Plan</th>
                <th>Note</th>
                <th aria-label="Remove" />
              </tr>
            </thead>
            <tbody>
              {filteredTrades.length === 0 ? (
                <tr>
                  <td colSpan={10} className="tj-empty-cell">
                    No trades match this view yet. Log your first trade above or click{' '}
                    <strong>Load 6 sample trades</strong>.
                  </td>
                </tr>
              ) : (
                filteredTrades.map((t) => {
                  const r = calculateRMultiple(t.direction, t.entry, t.stop, t.exit);
                  const pnl = calculateDollarPnl(t.direction, t.entry, t.exit, t.shares);
                  return (
                    <tr key={t.id}>
                      <td>{t.date}</td>
                      <td>
                        <strong>{t.symbol}</strong>
                      </td>
                      <td>
                        <span className={`tj-badge ${t.direction}`}>
                          {t.direction === 'long' ? 'LONG' : 'SHORT'}
                        </span>
                      </td>
                      <td>{t.setup}</td>
                      <td className="tj-mono">
                        {t.entry.toFixed(2)} / {t.stop.toFixed(2)} / {t.exit.toFixed(2)}
                      </td>
                      <td className={`tj-mono ${r == null ? '' : r >= 0 ? 'pos' : 'neg'}`}>
                        <strong>{formatSignedR(r)}</strong>
                      </td>
                      <td className={`tj-mono ${pnl == null ? 'muted' : pnl >= 0 ? 'pos' : 'neg'}`}>
                        {formatSignedDollar(pnl)}
                      </td>
                      <td>
                        <span className={`tj-plan-pill ${t.followedPlan ? 'yes' : 'no'}`}>
                          {t.followedPlan ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="tj-note-cell">{t.note || '—'}</td>
                      <td>
                        <button
                          type="button"
                          className="tj-del-btn"
                          onClick={() => handleDeleteTrade(t.id)}
                          aria-label={`Delete ${t.symbol} trade on ${t.date}`}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="tj-disclaimer">
        Educational tool only. Not financial advice. All entries stay in your browser&apos;s local
        storage. Read our <Link href="/safety/">safety guide</Link>.
      </p>
    </section>
  );
}
