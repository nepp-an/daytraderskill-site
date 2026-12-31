'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { REPLAY_BARS } from '@/lib/bar-replay-data';
import {
  CONTEXT_BARS,
  INITIAL_CASH,
  MAX_HISTORY_ITEMS,
  REPLAY_SYMBOLS,
  computeReplayState,
  encodeReplayQuery,
  getValidStartBounds,
  parseReplayQuery,
  pickRandomStartIndex,
  resolveStartIndex,
  type BarTuple,
  type ReplayAction,
  type ReplaySymbol,
  type SavedReplayRun,
} from '@/lib/bar-replay';

const STORAGE_KEY = 'dts_bar_replay_history_v1';
const DEFAULT_SYMBOL: ReplaySymbol = 'SPY';
const DEFAULT_START_DATE = '2023-03-10';

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function fmtSignedPct(val: number): string {
  const abs = Math.abs(val).toFixed(2);
  if (val > 0.004) return `+${abs}%`;
  if (val < -0.004) return `−${abs}%`;
  return '0.00%';
}

function fmtSignedUsd(val: number): string {
  if (val > 0.004) return `+${usd.format(val)}`;
  if (val < -0.004) return `−${usd.format(Math.abs(val))}`;
  return usd.format(0);
}

function toneClass(val: number): string {
  if (val > 0.004) return 'br-pos';
  if (val < -0.004) return 'br-neg';
  return 'br-flat';
}

function loadHistory(): SavedReplayRun[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

function saveHistory(items: SavedReplayRun[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // ignore storage quota / private mode errors
  }
}

function CandlestickChart({
  bars,
  currentIndex,
  entryPrice,
  markers,
}: {
  bars: readonly BarTuple[];
  currentIndex: number;
  entryPrice: number | null;
  markers: readonly { index: number; action: 'B' | 'S'; price: number }[];
}) {
  const winStart = Math.max(0, currentIndex - CONTEXT_BARS);
  const visible = bars.slice(winStart, currentIndex + 1);

  const W = 680;
  const H = 290;
  const padL = 14;
  const padR = 64;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  let minP = Infinity;
  let maxP = -Infinity;
  for (const b of visible) {
    if (b[3] < minP) minP = b[3];
    if (b[2] > maxP) maxP = b[2];
  }
  if (entryPrice !== null) {
    if (entryPrice < minP) minP = entryPrice;
    if (entryPrice > maxP) maxP = entryPrice;
  }
  if (!Number.isFinite(minP) || !Number.isFinite(maxP)) {
    minP = 0;
    maxP = 100;
  }
  const rawSpan = Math.max(maxP - minP, maxP * 0.015, 0.5);
  const yMin = minP - rawSpan * 0.14;
  const yMax = maxP + rawSpan * 0.14;
  const ySpan = yMax - yMin;

  const yOf = (price: number) => padT + ((yMax - price) / ySpan) * plotH;
  const slotCount = Math.max(visible.length, CONTEXT_BARS + 1);
  const stepX = plotW / slotCount;
  const candleW = Math.max(6, Math.min(18, stepX * 0.58));

  const gridCount = 4;
  const gridPrices = Array.from({ length: gridCount + 1 }, (_, i) => yMax - (ySpan * i) / gridCount);

  const markerByIdx = new Map<number, { action: 'B' | 'S'; price: number }>();
  for (const m of markers) {
    if (m.index >= winStart && m.index <= currentIndex) {
      markerByIdx.set(m.index, { action: m.action, price: m.price });
    }
  }

  const labelIndices = Array.from(
    new Set([0, Math.floor((visible.length - 1) / 2), visible.length - 1]),
  ).filter((i) => i >= 0 && i < visible.length);

  return (
    <svg
      className="br-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Candlestick chart showing ${visible.length} daily bars up to ${bars[currentIndex]?.[0] ?? ''}`}
    >
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#070c11" />

      {/* Horizontal price gridlines */}
      {gridPrices.map((p, idx) => {
        const y = yOf(p);
        return (
          <g key={idx}>
            <line
              x1={padL}
              y1={y}
              x2={W - padR}
              y2={y}
              stroke="#1b2a3a"
              strokeWidth={1}
              strokeDasharray="3 4"
            />
            <text
              x={W - padR + 7}
              y={y + 4}
              fill="#8ea4bb"
              fontSize={11}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {p.toFixed(2)}
            </text>
          </g>
        );
      })}

      {/* Current bar subtle spotlight column */}
      {visible.length > 0 && (() => {
        const lastSlot = visible.length - 1;
        const cx = padL + (lastSlot + 0.5) * stepX;
        return (
          <rect
            x={cx - stepX * 0.46}
            y={padT}
            width={stepX * 0.92}
            height={plotH}
            rx={4}
            fill="rgba(138, 184, 255, 0.06)"
          />
        );
      })()}

      {/* Entry price dashed reference line */}
      {entryPrice !== null && (() => {
        const ey = yOf(entryPrice);
        return (
          <g>
            <line
              x1={padL}
              y1={ey}
              x2={W - padR}
              y2={ey}
              stroke="#59d39a"
              strokeWidth={1.25}
              strokeDasharray="5 4"
            />
            <rect
              x={W - padR + 3}
              y={ey - 9}
              width={58}
              height={18}
              rx={4}
              fill="#143b2c"
              stroke="#59d39a"
              strokeWidth={1}
            />
            <text
              x={W - padR + 32}
              y={ey + 4}
              textAnchor="middle"
              fill="#a8f0cd"
              fontSize={10.5}
              fontWeight={700}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {entryPrice.toFixed(2)}
            </text>
          </g>
        );
      })()}

      {/* Candlesticks */}
      {visible.map((bar, i) => {
        const [, open, high, low, close] = bar;
        const absIdx = winStart + i;
        const cx = padL + (i + 0.5) * stepX;
        const isUp = close >= open;
        const color = isUp ? '#34d399' : '#f87171';
        const bodyTop = yOf(Math.max(open, close));
        const bodyBot = yOf(Math.min(open, close));
        const bodyH = Math.max(2, bodyBot - bodyTop);
        const wickTop = yOf(high);
        const wickBot = yOf(low);
        const marker = markerByIdx.get(absIdx);

        return (
          <g key={bar[0]}>
            <line x1={cx} y1={wickTop} x2={cx} y2={wickBot} stroke={color} strokeWidth={1.6} />
            <rect
              x={cx - candleW / 2}
              y={bodyTop}
              width={candleW}
              height={bodyH}
              rx={1.5}
              fill={color}
            />
            {marker && marker.action === 'B' && (
              <g>
                <polygon
                  points={`${cx},${Math.min(H - padB - 14, wickBot + 4)} ${cx - 5},${Math.min(
                    H - padB - 5,
                    wickBot + 12,
                  )} ${cx + 5},${Math.min(H - padB - 5, wickBot + 12)}`}
                  fill="#34d399"
                />
                <text
                  x={cx}
                  y={Math.min(H - padB - 1, wickBot + 22)}
                  textAnchor="middle"
                  fill="#8df0c4"
                  fontSize={9.5}
                  fontWeight={700}
                >
                  B
                </text>
              </g>
            )}
            {marker && marker.action === 'S' && (
              <g>
                <polygon
                  points={`${cx},${Math.max(padT + 14, wickTop - 4)} ${cx - 5},${Math.max(
                    padT + 5,
                    wickTop - 12,
                  )} ${cx + 5},${Math.max(padT + 5, wickTop - 12)}`}
                  fill="#f59e0b"
                />
                <text
                  x={cx}
                  y={Math.max(padT + 10, wickTop - 15)}
                  textAnchor="middle"
                  fill="#fcd34d"
                  fontSize={9.5}
                  fontWeight={700}
                >
                  S
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Bottom date labels */}
      {labelIndices.map((i) => {
        const cx = padL + (i + 0.5) * stepX;
        const anchor = i === 0 ? 'start' : i === visible.length - 1 ? 'end' : 'middle';
        const tx = i === 0 ? padL : i === visible.length - 1 ? W - padR : cx;
        return (
          <text
            key={i}
            x={tx}
            y={H - 9}
            textAnchor={anchor}
            fill="#8ea4bb"
            fontSize={10.5}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {visible[i][0]}
          </text>
        );
      })}
    </svg>
  );
}

function downloadScorecardPng(opts: {
  symbol: ReplaySymbol;
  startDate: string;
  endDate: string;
  totalReturnPct: number;
  maxDrawdownPct: number;
  tradesCount: number;
  winRatePct: number | null;
  avgRR: number | null;
  buyAndHoldPct: number;
  vsBuyAndHoldPct: number;
  equityCurve: number[];
  shareUrl: string;
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  const grad = ctx.createLinearGradient(0, 0, 1200, 630);
  grad.addColorStop(0, '#0a1017');
  grad.addColorStop(1, '#101d2b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 630);

  // Outer frame
  ctx.strokeStyle = '#263648';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 1152, 582);

  // Header
  ctx.fillStyle = '#59d39a';
  ctx.font = '700 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('DAYTRADERSKILL.COM · HISTORICAL BAR REPLAY', 60, 76);

  ctx.fillStyle = '#e9f0f7';
  ctx.font = '800 44px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${opts.symbol}  ${fmtSignedPct(opts.totalReturnPct)}`, 60, 134);

  ctx.fillStyle = '#9bafc4';
  ctx.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`${opts.startDate} → ${opts.endDate}  ·  vs Buy & Hold: ${fmtSignedPct(opts.vsBuyAndHoldPct)}`, 60, 174);

  // 6 Metric tiles
  const tiles = [
    { label: 'TOTAL RETURN', val: fmtSignedPct(opts.totalReturnPct), pos: opts.totalReturnPct >= 0 },
    { label: 'MAX DRAWDOWN', val: opts.maxDrawdownPct > 0.004 ? `−${opts.maxDrawdownPct.toFixed(2)}%` : '0.00%', pos: false },
    { label: 'TRADES', val: String(opts.tradesCount), pos: true },
    { label: 'WIN RATE', val: opts.winRatePct !== null ? `${opts.winRatePct.toFixed(0)}%` : '—', pos: true },
    { label: 'AVG R:R', val: opts.avgRR !== null ? `${opts.avgRR.toFixed(2)} : 1` : '—', pos: true },
    { label: 'VS BUY & HOLD', val: fmtSignedPct(opts.vsBuyAndHoldPct), pos: opts.vsBuyAndHoldPct >= 0 },
  ];

  tiles.forEach((tile, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 60 + col * 365;
    const y = 212 + row * 126;
    ctx.fillStyle = '#0d1722';
    ctx.fillRect(x, y, 345, 108);
    ctx.strokeStyle = '#243547';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, 345, 108);

    ctx.fillStyle = '#8ea4bb';
    ctx.font = '600 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(tile.label, x + 20, y + 36);

    ctx.fillStyle =
      tile.label === 'MAX DRAWDOWN'
        ? '#ef8c7e'
        : tile.label === 'TOTAL RETURN' || tile.label === 'VS BUY & HOLD'
          ? tile.pos
            ? '#59d39a'
            : '#ef8c7e'
          : '#e9f0f7';
    ctx.font = '800 32px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(tile.val, x + 20, y + 82);
  });

  // Mini equity sparkline
  const curve = opts.equityCurve;
  if (curve.length >= 2) {
    const sx = 60;
    const sy = 480;
    const sw = 1075;
    const sh = 54;
    const minE = Math.min(...curve);
    const maxE = Math.max(...curve);
    const spanE = Math.max(maxE - minE, 1);
    ctx.strokeStyle = opts.totalReturnPct >= 0 ? '#59d39a' : '#ef8c7e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    curve.forEach((v, i) => {
      const px = sx + (i / (curve.length - 1)) * sw;
      const py = sy + sh - ((v - minE) / spanE) * sh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }

  // Clickable replay URL printed on card
  ctx.fillStyle = '#8ab8ff';
  ctx.font = '500 17px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`Replay this exact run: ${opts.shareUrl}`, 60, 578);

  const link = document.createElement('a');
  link.download = `bar-replay-${opts.symbol.toLowerCase()}-${opts.startDate}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function BarReplaySimulator() {
  const [symbol, setSymbol] = useState<ReplaySymbol>(DEFAULT_SYMBOL);
  const [startIndex, setStartIndex] = useState<number>(() =>
    resolveStartIndex(REPLAY_BARS[DEFAULT_SYMBOL], DEFAULT_START_DATE),
  );
  const [actions, setActions] = useState<ReplayAction[]>([]);
  const [finished, setFinished] = useState<boolean>(false);
  const [restoredBanner, setRestoredBanner] = useState<boolean>(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [history, setHistory] = useState<SavedReplayRun[]>([]);

  const bars = REPLAY_BARS[symbol];
  const bounds = useMemo(() => getValidStartBounds(bars), [bars]);
  const state = useMemo(
    () => computeReplayState(bars, startIndex, actions),
    [bars, startIndex, actions],
  );

  // Hydrate history and ?s=&t=&r= replay link on mount
  useEffect(() => {
    setHistory(loadHistory());
    if (typeof window === 'undefined') return;
    const parsed = parseReplayQuery(window.location.search, REPLAY_BARS);
    if (parsed) {
      setSymbol(parsed.symbol);
      setStartIndex(parsed.startIndex);
      setActions(parsed.actions);
      setFinished(parsed.actions.length > 0);
      setRestoredBanner(true);
    }
  }, []);

  const recordRun = useCallback(
    (sym: ReplaySymbol, sIdx: number, acts: readonly ReplayAction[]) => {
      if (acts.length === 0) return;
      const runState = computeReplayState(REPLAY_BARS[sym], sIdx, acts);
      const entry: SavedReplayRun = {
        id: `${sym}-${runState.startDate}-${acts.join('')}-${Date.now()}`,
        symbol: sym,
        startDate: runState.startDate,
        endDate: runState.currentDate,
        actions: acts.join(''),
        totalReturnPct: runState.totalReturnPct,
        maxDrawdownPct: runState.maxDrawdownPct,
        vsBuyAndHoldPct: runState.vsBuyAndHoldPct,
        tradesCount: runState.tradesCount,
        savedAt: new Date().toISOString().slice(0, 10),
      };
      setHistory((prev) => {
        const deduped = prev.filter(
          (r) => !(r.symbol === entry.symbol && r.startDate === entry.startDate && r.actions === entry.actions),
        );
        const next = [entry, ...deduped].slice(0, MAX_HISTORY_ITEMS);
        saveHistory(next);
        return next;
      });
    },
    [],
  );

  const handleAction = useCallback(
    (act: ReplayAction) => {
      if (finished || state.isAtEnd) return;
      if (act === 'B' && !state.canBuy) return;
      if (act === 'S' && !state.canSell) return;
      const nextActions = [...actions, act];
      setActions(nextActions);
      setCopiedUrl(null);
      setRestoredBanner(false);
      const reachedEnd = startIndex + nextActions.length >= bars.length - 1;
      if (reachedEnd) {
        setFinished(true);
        recordRun(symbol, startIndex, nextActions);
      }
    },
    [finished, state, actions, startIndex, bars.length, recordRun, symbol],
  );

  const handleFinish = useCallback(() => {
    if (finished) return;
    setFinished(true);
    setCopiedUrl(null);
    recordRun(symbol, startIndex, actions);
  }, [finished, recordRun, symbol, startIndex, actions]);

  const handleSymbolChange = (nextSym: ReplaySymbol) => {
    if (nextSym === symbol) return;
    const nextBars = REPLAY_BARS[nextSym];
    const nextIdx = resolveStartIndex(nextBars, state.startDate);
    setSymbol(nextSym);
    setStartIndex(nextIdx);
    setActions([]);
    setFinished(false);
    setRestoredBanner(false);
    setCopiedUrl(null);
  };

  const handleDateChange = (rawDate: string) => {
    if (!rawDate) return;
    const nextIdx = resolveStartIndex(bars, rawDate);
    setStartIndex(nextIdx);
    setActions([]);
    setFinished(false);
    setRestoredBanner(false);
    setCopiedUrl(null);
  };

  const handleRandomStart = () => {
    const nextIdx = pickRandomStartIndex(bars);
    setStartIndex(nextIdx);
    setActions([]);
    setFinished(false);
    setRestoredBanner(false);
    setCopiedUrl(null);
  };

  const handlePlayAgain = () => {
    setActions([]);
    setFinished(false);
    setRestoredBanner(false);
    setCopiedUrl(null);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleRestoreHistory = (run: SavedReplayRun) => {
    const targetBars = REPLAY_BARS[run.symbol];
    const idx = resolveStartIndex(targetBars, run.startDate);
    const acts = run.actions.split('').filter((c): c is ReplayAction => c === 'B' || c === 'S' || c === 'K');
    setSymbol(run.symbol);
    setStartIndex(idx);
    setActions(acts);
    setFinished(true);
    setRestoredBanner(true);
    setCopiedUrl(null);
  };

  const shareQuery = encodeReplayQuery(symbol, state.startDate, actions);
  const fullShareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/day-trading-simulator/${shareQuery}`
      : `https://daytraderskill.com/tools/day-trading-simulator/${shareQuery}`;

  const handleShare = async () => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `${window.location.pathname}${shareQuery}`);
      try {
        await navigator.clipboard.writeText(fullShareUrl);
      } catch {
        // fallback: URL is shown below so user can copy directly
      }
    }
    setCopiedUrl(fullShareUrl);
  };

  // Keyboard shortcuts while actively playing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const k = e.key.toLowerCase();
      if (k === 'b') handleAction('B');
      else if (k === 's') handleAction('S');
      else if (k === 'k') handleAction('K');
      else if (k === 'f' && actions.length > 0) handleFinish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, handleAction, handleFinish, actions.length]);

  const currentBar = bars[state.currentIndex];
  const prevBar = state.currentIndex > 0 ? bars[state.currentIndex - 1] : null;
  const dayChgPct =
    prevBar && prevBar[4] > 0 ? ((currentBar[4] - prevBar[4]) / prevBar[4]) * 100 : 0;

  return (
    <section className="br-shell" aria-label="Historical Bar Replay">
      {/* Top setup bar */}
      <div className="br-setup">
        <div className="br-symbols" role="group" aria-label="Choose symbol">
          {REPLAY_SYMBOLS.map((sym) => (
            <button
              key={sym}
              type="button"
              className={`br-sym-btn${sym === symbol ? ' is-active' : ''}`}
              onClick={() => handleSymbolChange(sym)}
              aria-pressed={sym === symbol}
            >
              {sym}
            </button>
          ))}
        </div>

        <div className="br-date-controls">
          <label className="br-date-label">
            <span>Start date</span>
            <input
              type="date"
              className="br-date-input"
              value={state.startDate}
              min={bounds.minDate}
              max={bounds.maxDate}
              onChange={(e) => handleDateChange(e.target.value)}
            />
          </label>
          <button type="button" className="br-ghost-btn" onClick={handleRandomStart}>
            Random start
          </button>
        </div>
      </div>

      {restoredBanner && (
        <div className="br-restored-note" role="status">
          Restored replay: <strong>{symbol}</strong> from <strong>{state.startDate}</strong> (
          {actions.length} {actions.length === 1 ? 'bar' : 'bars'}).
        </div>
      )}

      {/* Account strip */}
      <div className="br-account-strip">
        <div className="br-kpi">
          <span className="br-kpi-label">Cash</span>
          <strong className="br-kpi-val">{usd.format(state.cash)}</strong>
        </div>
        <div className="br-kpi">
          <span className="br-kpi-label">Position</span>
          <strong className="br-kpi-val">
            {state.shares > 0 && state.entryPrice !== null
              ? `${state.shares} sh @ ${usd.format(state.entryPrice)}`
              : 'Flat'}
          </strong>
        </div>
        <div className="br-kpi">
          <span className="br-kpi-label">Total Equity</span>
          <strong className={`br-kpi-val ${toneClass(state.totalReturnPct)}`}>
            {usd.format(state.equity)}{' '}
            <span className="br-kpi-sub">({fmtSignedPct(state.totalReturnPct)})</span>
          </strong>
        </div>
        <div className="br-kpi">
          <span className="br-kpi-label">Bars Played</span>
          <strong className="br-kpi-val">
            {state.barsPlayed} <span className="br-kpi-sub">· {state.currentDate}</span>
          </strong>
        </div>
      </div>

      {/* OHLC readout strip */}
      <div className="br-ohlc-bar">
        <div className="br-ohlc-left">
          <span className="br-ticker-badge">{symbol}</span>
          <span className="br-bar-date">{currentBar[0]}</span>
          <span className={`br-chg-pill ${toneClass(dayChgPct)}`}>{fmtSignedPct(dayChgPct)}</span>
        </div>
        <div className="br-ohlc-nums">
          <span>
            <em>O</em> {currentBar[1].toFixed(2)}
          </span>
          <span>
            <em>H</em> {currentBar[2].toFixed(2)}
          </span>
          <span>
            <em>L</em> {currentBar[3].toFixed(2)}
          </span>
          <span>
            <em>C</em> {currentBar[4].toFixed(2)}
          </span>
        </div>
      </div>

      {/* Pure inline SVG Candlestick Chart */}
      <div className="br-chart-wrap">
        <CandlestickChart
          bars={bars}
          currentIndex={state.currentIndex}
          entryPrice={state.entryPrice}
          markers={state.markers}
        />
      </div>

      {/* Active controls OR Finish Scorecard */}
      {!finished ? (
        <div className="br-controls">
          <div className="br-action-row">
            <button
              type="button"
              className="br-btn br-btn-buy"
              disabled={!state.canBuy}
              onClick={() => handleAction('B')}
            >
              {state.shares > 0 ? 'Holding' : 'Buy'}
            </button>
            <button
              type="button"
              className="br-btn br-btn-sell"
              disabled={!state.canSell}
              onClick={() => handleAction('S')}
            >
              Sell
            </button>
            <button
              type="button"
              className="br-btn br-btn-skip"
              disabled={!state.canSkip}
              onClick={() => handleAction('K')}
            >
              Skip
            </button>
            <button
              type="button"
              className="br-btn br-btn-finish"
              onClick={handleFinish}
            >
              Finish
            </button>
          </div>
          <p className="br-hint">
            Starting paper cash: {usd.format(INITIAL_CASH)}. Buy enters long at today&apos;s close;
            Sell exits at today&apos;s close; Skip advances one bar.{' '}
            <span className="br-kbd-hint">Keys: B / S / K / F.</span>
          </p>
        </div>
      ) : (
        <div className="br-scorecard" aria-label="Replay Scorecard">
          <div className="br-score-head">
            <div>
              <p className="br-score-eyebrow">Run complete · {symbol}</p>
              <h3 className="br-score-title">
                {state.startDate} → {state.currentDate} ({state.barsPlayed}{' '}
                {state.barsPlayed === 1 ? 'bar' : 'bars'})
              </h3>
            </div>
            <span className={`br-alpha-badge ${toneClass(state.vsBuyAndHoldPct)}`}>
              {fmtSignedPct(state.vsBuyAndHoldPct)} vs Buy &amp; Hold
            </span>
          </div>

          <div className="br-score-grid">
            <div className="br-score-tile">
              <span>Total Return</span>
              <strong className={toneClass(state.totalReturnPct)}>
                {fmtSignedPct(state.totalReturnPct)}
              </strong>
              <small>{fmtSignedUsd(state.equity - INITIAL_CASH)}</small>
            </div>
            <div className="br-score-tile">
              <span>Max Drawdown</span>
              <strong className={state.maxDrawdownPct > 0.004 ? 'br-neg' : 'br-flat'}>
                {state.maxDrawdownPct > 0.004 ? `−${state.maxDrawdownPct.toFixed(2)}%` : '0.00%'}
              </strong>
              <small>Peak-to-trough equity</small>
            </div>
            <div className="br-score-tile">
              <span>Trades</span>
              <strong>{state.tradesCount}</strong>
              <small>
                {state.hasOpenPosition ? 'Closed (+1 open at close)' : 'Completed round trips'}
              </small>
            </div>
            <div className="br-score-tile">
              <span>Win Rate</span>
              <strong>
                {state.winRatePct !== null ? `${state.winRatePct.toFixed(0)}%` : '—'}
              </strong>
              <small>{state.tradesCount > 0 ? `of ${state.tradesCount} closed` : 'No closed trades'}</small>
            </div>
            <div className="br-score-tile">
              <span>Avg R:R</span>
              <strong>{state.avgRR !== null ? `${state.avgRR.toFixed(2)} : 1` : '—'}</strong>
              <small>Avg win % / avg loss %</small>
            </div>
            <div className="br-score-tile">
              <span>vs Buy &amp; Hold</span>
              <strong className={toneClass(state.vsBuyAndHoldPct)}>
                {fmtSignedPct(state.vsBuyAndHoldPct)}
              </strong>
              <small>B&amp;H: {fmtSignedPct(state.buyAndHoldPct)}</small>
            </div>
          </div>

          <div className="br-score-actions">
            <button type="button" className="br-btn br-btn-buy" onClick={handleShare}>
              Share this result
            </button>
            <button
              type="button"
              className="br-btn br-btn-skip"
              onClick={() =>
                downloadScorecardPng({
                  symbol,
                  startDate: state.startDate,
                  endDate: state.currentDate,
                  totalReturnPct: state.totalReturnPct,
                  maxDrawdownPct: state.maxDrawdownPct,
                  tradesCount: state.tradesCount,
                  winRatePct: state.winRatePct,
                  avgRR: state.avgRR,
                  buyAndHoldPct: state.buyAndHoldPct,
                  vsBuyAndHoldPct: state.vsBuyAndHoldPct,
                  equityCurve: state.equityCurve,
                  shareUrl: fullShareUrl,
                })
              }
            >
              Download Card (PNG)
            </button>
            <button type="button" className="br-btn br-btn-finish" onClick={handlePlayAgain}>
              Play again
            </button>
          </div>

          {copiedUrl && (
            <div className="br-share-confirm" role="status">
              <span>Link copied — anyone opening it replays this exact run:</span>
              <code>{copiedUrl}</code>
            </div>
          )}
        </div>
      )}

      {/* Verbatim data note & disclaimer */}
      <div className="br-footer-notes">
        <p>Daily OHLC from public market data. Replay only — end-of-day prices, not live quotes.</p>
        <p>
          Educational only. Not financial advice. See{' '}
          <Link href="/safety/">paper-trading safety</Link>.
        </p>
      </div>

      {/* Local recent 5 runs */}
      {history.length > 0 && (
        <div className="br-history">
          <h3 className="br-history-title">Your last {history.length} replay runs (saved locally)</h3>
          <div className="br-history-wrap">
            <table className="br-history-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Window</th>
                  <th>Return</th>
                  <th>Max DD</th>
                  <th>vs B&amp;H</th>
                  <th>Replay</th>
                </tr>
              </thead>
              <tbody>
                {history.map((run) => (
                  <tr key={run.id}>
                    <td>
                      <strong>{run.symbol}</strong>
                    </td>
                    <td>
                      {run.startDate} → {run.endDate}
                    </td>
                    <td className={toneClass(run.totalReturnPct)}>
                      {fmtSignedPct(run.totalReturnPct)}
                    </td>
                    <td className={run.maxDrawdownPct > 0.004 ? 'br-neg' : 'br-flat'}>
                      {run.maxDrawdownPct > 0.004 ? `−${run.maxDrawdownPct.toFixed(2)}%` : '0.00%'}
                    </td>
                    <td className={toneClass(run.vsBuyAndHoldPct)}>
                      {fmtSignedPct(run.vsBuyAndHoldPct)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="br-link-btn"
                        onClick={() => handleRestoreHistory(run)}
                      >
                        Load
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
