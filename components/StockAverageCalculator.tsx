'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  calculateStockAverage,
  solveTargetAverageShares,
  type StockLot,
} from '@/lib/stock-average-calculator';

const STORAGE_KEY = 'dts_stock_avg_calc_v1';

interface LotInputRow {
  id: string;
  shares: string;
  price: string;
  fee: string;
}

interface SavedStockAvgState {
  symbol: string;
  lots: LotInputRow[];
  currentPrice: string;
  nextBuyPrice: string;
  targetAverage: string;
  nextOrderFee: string;
}

const DEFAULT_STATE: SavedStockAvgState = {
  symbol: 'NVDA',
  lots: [
    { id: 'lot-1', shares: '100', price: '150.00', fee: '5.00' },
    { id: 'lot-2', shares: '50', price: '120.00', fee: '5.00' },
    { id: 'lot-3', shares: '50', price: '100.00', fee: '0.00' },
  ],
  currentPrice: '125.00',
  nextBuyPrice: '105.00',
  targetAverage: '120.00',
  nextOrderFee: '0.00',
};

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function StockAverageCalculator() {
  const [state, setState] = useState<SavedStockAvgState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [shareNote, setShareNote] = useState('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLots = params.get('lots');
      if (qLots) {
        const parsedLots: LotInputRow[] = qLots
          .split(',')
          .map((chunk, i) => {
            const [s, p, f] = chunk.split(':');
            return {
              id: `lot-q-${i + 1}`,
              shares: s || '10',
              price: p || '100',
              fee: f || '0',
            };
          })
          .filter((row) => Number(row.shares) > 0 && Number(row.price) > 0);
        if (parsedLots.length > 0) {
          setState((prev) => ({
            ...prev,
            symbol: params.get('sym') ?? prev.symbol,
            lots: parsedLots,
            currentPrice: params.get('cur') ?? prev.currentPrice,
            nextBuyPrice: params.get('np') ?? prev.nextBuyPrice,
            targetAverage: params.get('ta') ?? prev.targetAverage,
            nextOrderFee: params.get('nf') ?? prev.nextOrderFee,
          }));
          setHydrated(true);
          return;
        }
      }
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedStockAvgState>;
        if (parsed && Array.isArray(parsed.lots) && parsed.lots.length > 0) {
          setState((prev) => ({ ...prev, ...parsed }));
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const numericLots: StockLot[] = useMemo(
    () =>
      state.lots.map((l) => ({
        id: l.id,
        shares: Number(l.shares),
        price: Number(l.price),
        fee: l.fee.trim() === '' ? 0 : Number(l.fee),
      })),
    [state.lots],
  );

  const summary = useMemo(
    () =>
      calculateStockAverage(
        numericLots,
        state.currentPrice.trim() === '' ? null : Number(state.currentPrice),
      ),
    [numericLots, state.currentPrice],
  );

  const reverseResult = useMemo(() => {
    if (!summary.ok) return null;
    return solveTargetAverageShares({
      currentShares: summary.totalShares,
      currentCostBasis: summary.totalCostBasis,
      nextBuyPrice: Number(state.nextBuyPrice),
      targetAverage: Number(state.targetAverage),
      orderFee: state.nextOrderFee.trim() === '' ? 0 : Number(state.nextOrderFee),
    });
  }, [summary, state.nextBuyPrice, state.targetAverage, state.nextOrderFee]);

  function updateLot(id: string, field: keyof Omit<LotInputRow, 'id'>, value: string) {
    setState((prev) => ({
      ...prev,
      lots: prev.lots.map((lot) => (lot.id === id ? { ...lot, [field]: value } : lot)),
    }));
  }

  function addLot() {
    const last = state.lots[state.lots.length - 1];
    const nextPrice = last && Number(last.price) > 5 ? (Number(last.price) * 0.95).toFixed(2) : '100.00';
    setState((prev) => ({
      ...prev,
      lots: [
        ...prev.lots,
        {
          id: `lot-${Date.now()}-${prev.lots.length + 1}`,
          shares: '25',
          price: nextPrice,
          fee: '0.00',
        },
      ],
    }));
  }

  function removeLot(id: string) {
    if (state.lots.length <= 1) return;
    setState((prev) => ({
      ...prev,
      lots: prev.lots.filter((l) => l.id !== id),
    }));
  }

  function handleReset() {
    setState(DEFAULT_STATE);
    setShareNote('Reset to 3-lot default example.');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  function buildShareUrl(): string {
    const lotsParam = state.lots.map((l) => `${l.shares}:${l.price}:${l.fee || '0'}`).join(',');
    const params = new URLSearchParams({
      sym: state.symbol || 'STOCK',
      lots: lotsParam,
      cur: state.currentPrice,
      np: state.nextBuyPrice,
      ta: state.targetAverage,
      nf: state.nextOrderFee,
    });
    return `https://daytraderskill.com/tools/stock-average-calculator/?${params.toString()}`;
  }

  async function handleCopyLink() {
    const url = buildShareUrl();
    const text = summary.ok
      ? `${state.symbol || 'Position'} (${summary.totalShares} sh) · Weighted Avg ${usd.format(summary.weightedAverageCost)} · Cost Basis ${usd.format(summary.totalCostBasis)}: ${url}`
      : url;
    try {
      await navigator.clipboard.writeText(text);
      setShareNote('Copied share link + position average to clipboard.');
    } catch {
      setShareNote(`Share link: ${url}`);
    }
  }

  function handleDownloadCard() {
    if (!summary.ok) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, '#0b131b');
    grad.addColorStop(1, '#0e1d27');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 630);

    ctx.strokeStyle = '#294055';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, 1144, 574);

    ctx.fillStyle = '#8ab8ff';
    ctx.font = '700 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('DAYTRADERSKILL · STOCK AVERAGE COST CARD', 68, 86);

    ctx.fillStyle = '#e9f0f7';
    ctx.font = '800 46px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `${state.symbol.trim() || 'Stock Position'} · ${summary.validLots.length} Purchase Lots`,
      68,
      150,
    );

    const kpis = [
      { label: 'WEIGHTED AVG COST', value: usd.format(summary.weightedAverageCost), color: '#59d39a' },
      { label: 'TOTAL SHARES', value: summary.totalShares.toLocaleString('en-US'), color: '#e9f0f7' },
      { label: 'TOTAL COST BASIS', value: usd.format(summary.totalCostBasis), color: '#8ab8ff' },
      {
        label: 'UNREALIZED P/L',
        value:
          summary.unrealizedPnl !== null
            ? `${summary.unrealizedPnl >= 0 ? '+' : ''}${usd.format(summary.unrealizedPnl)}`
            : '—',
        color: summary.unrealizedPnl !== null && summary.unrealizedPnl < 0 ? '#ef8c7e' : '#59d39a',
      },
    ];

    kpis.forEach((item, idx) => {
      const x = 68 + idx * 270;
      ctx.fillStyle = '#0d1822';
      ctx.fillRect(x, 200, 250, 140);
      ctx.strokeStyle = '#294055';
      ctx.strokeRect(x, 200, 250, 140);
      ctx.fillStyle = '#9bafc4';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.fillText(item.label, x + 18, 238);
      ctx.fillStyle = item.color;
      ctx.font = '800 32px system-ui, sans-serif';
      ctx.fillText(item.value, x + 18, 302);
    });

    if (reverseResult && reverseResult.status === 'ok' && reverseResult.wholeShares !== undefined) {
      ctx.fillStyle = '#dbeaff';
      ctx.font = '600 22px system-ui, sans-serif';
      ctx.fillText(
        `Target Avg Solver: Buy ${reverseResult.wholeShares.toLocaleString('en-US')} whole shares @ $${Number(state.nextBuyPrice).toFixed(2)} (${usd.format(reverseResult.additionalCapitalWhole ?? 0)}) -> New Avg ${usd.format(reverseResult.newAverageWhole ?? 0)}`,
        68,
        420,
      );
    }

    ctx.fillStyle = '#8ab8ff';
    ctx.font = '700 24px system-ui, sans-serif';
    ctx.fillText('daytraderskill.com/tools/stock-average-calculator/', 68, 535);
    ctx.fillStyle = '#9bafc4';
    ctx.font = '500 17px system-ui, sans-serif';
    ctx.fillText('Educational paper-planning tool · Not financial advice', 68, 568);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `stock-average-${(state.symbol || 'position').toLowerCase()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShareNote('Downloaded 1200×630 PNG card (includes daytraderskill.com link).');
  }

  // Visual SVG Cost-Basis Chart Geometry
  const chartSvg = useMemo(() => {
    if (!summary.ok) return null;
    const W = 680;
    const H = 220;
    const padL = 62;
    const padR = 24;
    const padT = 26;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const prices = summary.validLots.map((l) => l.price);
    prices.push(summary.weightedAverageCost);
    if (summary.currentPrice !== null) prices.push(summary.currentPrice);

    const minRaw = Math.min(...prices);
    const maxRaw = Math.max(...prices);
    const spread = Math.max(maxRaw - minRaw, maxRaw * 0.12, 1);
    const lo = Math.max(0, minRaw - spread * 0.22);
    const hi = maxRaw + spread * 0.22;
    const yOf = (p: number) => padT + ((hi - p) / Math.max(hi - lo, 0.01)) * plotH;

    const n = summary.validLots.length;
    const slotW = plotW / Math.max(n, 1);
    const barW = Math.min(54, Math.max(18, slotW * 0.45));

    const yAvg = yOf(summary.weightedAverageCost);
    const yCur = summary.currentPrice !== null ? yOf(summary.currentPrice) : null;

    return { W, H, padL, padR, padT, padB, plotW, plotH, lo, hi, yOf, slotW, barW, yAvg, yCur };
  }, [summary]);

  return (
    <section className="sa-shell" aria-label="Stock average and average down calculator">
      <div className="sa-grid">
        {/* Left: Multi-lot table */}
        <div className="fc-panel">
          <div className="fc-panel-head">
            <h2>Purchase Lots</h2>
            <div className="sa-head-actions">
              <input
                type="text"
                className="sa-sym-input"
                maxLength={10}
                aria-label="Ticker symbol (optional)"
                placeholder="Ticker"
                value={state.symbol}
                onChange={(e) => setState((p) => ({ ...p, symbol: e.target.value.toUpperCase() }))}
              />
              <button type="button" className="fc-reset-btn" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>

          <div className="sa-lots-wrap">
            <table className="sa-lots-table">
              <thead>
                <tr>
                  <th>Lot</th>
                  <th>Shares</th>
                  <th>Buy Price ($)</th>
                  <th>Fee ($)</th>
                  <th>Lot Cost</th>
                  <th aria-label="Remove lot" />
                </tr>
              </thead>
              <tbody>
                {state.lots.map((lot, idx) => {
                  const s = Number(lot.shares);
                  const p = Number(lot.price);
                  const f = lot.fee.trim() === '' ? 0 : Number(lot.fee);
                  const cost =
                    Number.isFinite(s) && Number.isFinite(p) && Number.isFinite(f) && s > 0 && p > 0
                      ? s * p + Math.max(0, f)
                      : null;
                  return (
                    <tr key={lot.id}>
                      <td className="fc-mono sa-lot-num">#{idx + 1}</td>
                      <td>
                        <input
                          type="number"
                          step="any"
                          min="0.0001"
                          aria-label={`Lot ${idx + 1} shares`}
                          value={lot.shares}
                          onChange={(e) => updateLot(lot.id, 'shares', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          min="0.0001"
                          aria-label={`Lot ${idx + 1} buy price`}
                          value={lot.price}
                          onChange={(e) => updateLot(lot.id, 'price', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          aria-label={`Lot ${idx + 1} fee`}
                          value={lot.fee}
                          onChange={(e) => updateLot(lot.id, 'fee', e.target.value)}
                        />
                      </td>
                      <td className="fc-mono">{cost !== null ? usd.format(cost) : '—'}</td>
                      <td>
                        <button
                          type="button"
                          className="tj-del-btn"
                          onClick={() => removeLot(lot.id)}
                          disabled={state.lots.length <= 1}
                          aria-label={`Remove lot ${idx + 1}`}
                          title="Remove lot"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="sa-lot-footer">
            <button type="button" className="sa-add-btn" onClick={addLot}>
              + Add Purchase Lot
            </button>
            <label className="sa-cur-field">
              <span>Current Market Price ($)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="Optional"
                value={state.currentPrice}
                onChange={(e) => setState((p) => ({ ...p, currentPrice: e.target.value }))}
              />
            </label>
          </div>
        </div>

        {/* Right: Position Summary & SVG Chart */}
        <div className="fc-panel fc-results-panel">
          <div className="fc-panel-head">
            <h2>{state.symbol.trim() ? `${state.symbol.trim()} Cost-Basis Summary` : 'Cost-Basis Summary'}</h2>
            <span className="fc-spec-pill">
              {summary.ok ? `${summary.validLots.length} lot${summary.validLots.length === 1 ? '' : 's'}` : 'Check lots'}
            </span>
          </div>

          {!summary.ok ? (
            <div className="fc-error" role="alert">
              {summary.error}
            </div>
          ) : (
            <>
              <div className="fc-kpi-grid">
                <div className="fc-kpi primary">
                  <span className="fc-kpi-label">Weighted Average Cost</span>
                  <strong className="fc-kpi-val" data-testid="stock-weighted-avg">
                    {usd.format(summary.weightedAverageCost)}
                  </strong>
                  <span className="fc-kpi-sub">
                    Ex-fees: {usd.format(summary.weightedAveragePriceExFees)} · Fees:{' '}
                    {usd.format(summary.totalFees)}
                  </span>
                </div>

                <div className="fc-kpi">
                  <span className="fc-kpi-label">Total Shares &amp; Cost</span>
                  <strong className="fc-kpi-val">
                    {summary.totalShares.toLocaleString('en-US', { maximumFractionDigits: 4 })} sh
                  </strong>
                  <span className="fc-kpi-sub">Cost basis: {usd.format(summary.totalCostBasis)}</span>
                </div>

                <div className="fc-kpi">
                  <span className="fc-kpi-label">Unrealized P/L</span>
                  <strong
                    className={`fc-kpi-val ${
                      summary.unrealizedPnl === null
                        ? ''
                        : summary.unrealizedPnl >= 0
                          ? 'fc-pos'
                          : 'fc-neg'
                    }`}
                  >
                    {summary.unrealizedPnl !== null
                      ? `${summary.unrealizedPnl >= 0 ? '+' : ''}${usd.format(summary.unrealizedPnl)}`
                      : '—'}
                  </strong>
                  <span className="fc-kpi-sub">
                    {summary.unrealizedPnlPercent !== null
                      ? `${summary.unrealizedPnlPercent >= 0 ? '+' : ''}${summary.unrealizedPnlPercent.toFixed(2)}% vs. cost basis`
                      : 'Enter current price to see P/L'}
                  </span>
                </div>

                <div className="fc-kpi">
                  <span className="fc-kpi-label">Breakeven Move</span>
                  <strong className="fc-kpi-val">
                    {summary.breakevenMovePercent === null
                      ? '—'
                      : summary.aboveBreakeven
                        ? 'In profit'
                        : `+${summary.breakevenMovePercent.toFixed(2)}%`}
                  </strong>
                  <span className="fc-kpi-sub">
                    {summary.breakevenMovePercent === null
                      ? 'Enter current price'
                      : summary.aboveBreakeven
                        ? `${Math.abs(summary.breakevenMovePercent).toFixed(2)}% above breakeven`
                        : `Gain needed from $${summary.currentPrice?.toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* Zero-CLS Inline SVG Cost-Basis Chart */}
              {chartSvg && (
                <div className="sa-chart-box">
                  <div className="sa-chart-legend">
                    <span>
                      <i className="sa-dot lot" /> Lot Buy Price
                    </span>
                    <span>
                      <i className="sa-dot avg" /> Weighted Avg ({usd.format(summary.weightedAverageCost)})
                    </span>
                    {summary.currentPrice !== null && (
                      <span>
                        <i className="sa-dot cur" /> Current ({usd.format(summary.currentPrice)})
                      </span>
                    )}
                  </div>
                  <svg
                    viewBox={`0 0 ${chartSvg.W} ${chartSvg.H}`}
                    className="sa-chart-svg"
                    role="img"
                    aria-label="Visual comparison of each purchase lot price against weighted average cost and current market price"
                  >
                    {/* Horizontal grid lines */}
                    {[0, 0.5, 1].map((t) => {
                      const val = chartSvg.lo + (chartSvg.hi - chartSvg.lo) * (1 - t);
                      const y = chartSvg.padT + chartSvg.plotH * t;
                      return (
                        <g key={t}>
                          <line
                            x1={chartSvg.padL}
                            y1={y}
                            x2={chartSvg.W - chartSvg.padR}
                            y2={y}
                            stroke="#1e2f40"
                            strokeWidth="1"
                          />
                          <text
                            x={chartSvg.padL - 8}
                            y={y + 4}
                            textAnchor="end"
                            fill="#8da2b7"
                            fontSize="11"
                            fontFamily="system-ui, sans-serif"
                          >
                            ${val.toFixed(0)}
                          </text>
                        </g>
                      );
                    })}

                    {/* Lot bars */}
                    {summary.validLots.map((lot, idx) => {
                      const cx = chartSvg.padL + chartSvg.slotW * (idx + 0.5);
                      const yTop = chartSvg.yOf(lot.price);
                      const yBot = chartSvg.padT + chartSvg.plotH;
                      const h = Math.max(4, yBot - yTop);
                      return (
                        <g key={lot.id}>
                          <rect
                            x={cx - chartSvg.barW / 2}
                            y={yTop}
                            width={chartSvg.barW}
                            height={h}
                            rx="5"
                            fill="#233b54"
                            stroke="#456c91"
                            strokeWidth="1"
                          />
                          <text
                            x={cx}
                            y={yTop - 6}
                            textAnchor="middle"
                            fill="#e9f0f7"
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="system-ui, sans-serif"
                          >
                            ${lot.price.toFixed(2)}
                          </text>
                          <text
                            x={cx}
                            y={chartSvg.H - 10}
                            textAnchor="middle"
                            fill="#9bafc4"
                            fontSize="11"
                            fontFamily="system-ui, sans-serif"
                          >
                            Lot {idx + 1} ({lot.shares}sh)
                          </text>
                        </g>
                      );
                    })}

                    {/* Weighted Average Line */}
                    <line
                      x1={chartSvg.padL}
                      y1={chartSvg.yAvg}
                      x2={chartSvg.W - chartSvg.padR}
                      y2={chartSvg.yAvg}
                      stroke="#59d39a"
                      strokeWidth="2.2"
                      strokeDasharray="6 4"
                    />

                    {/* Current Market Price Line */}
                    {chartSvg.yCur !== null && (
                      <line
                        x1={chartSvg.padL}
                        y1={chartSvg.yCur}
                        x2={chartSvg.W - chartSvg.padR}
                        y2={chartSvg.yCur}
                        stroke="#e5bd6b"
                        strokeWidth="2"
                        strokeDasharray="3 3"
                      />
                    )}
                  </svg>
                </div>
              )}

              {/* Share Actions */}
              <div className="fc-share-bar">
                <button type="button" className="fc-share-btn" onClick={handleCopyLink}>
                  Copy Share Link
                </button>
                <button type="button" className="fc-share-btn secondary" onClick={handleDownloadCard}>
                  Download Share Card (PNG)
                </button>
                {shareNote && <span className="fc-share-note">{shareNote}</span>}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Reverse Target-Average Solver */}
      <div className="fc-panel sa-reverse-panel">
        <div className="fc-panel-head">
          <h2>Reverse Target-Average Solver (&ldquo;How Many Shares to Reach My Target Average?&rdquo;)</h2>
          <span className="fc-spec-pill">Averaging Down &amp; Averaging Up</span>
        </div>

        <div className="sa-reverse-inputs">
          <label className="fc-field">
            <span>Next Buy Price ($)</span>
            <input
              type="number"
              step="0.01"
              min="0.0001"
              value={state.nextBuyPrice}
              onChange={(e) => setState((p) => ({ ...p, nextBuyPrice: e.target.value }))}
            />
          </label>
          <label className="fc-field">
            <span>Target Average Cost ($)</span>
            <input
              type="number"
              step="0.01"
              min="0.0001"
              value={state.targetAverage}
              onChange={(e) => setState((p) => ({ ...p, targetAverage: e.target.value }))}
            />
          </label>
          <label className="fc-field">
            <span>New Order Fee ($ optional)</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={state.nextOrderFee}
              onChange={(e) => setState((p) => ({ ...p, nextOrderFee: e.target.value }))}
            />
          </label>
        </div>

        {reverseResult && (
          <div
            className={`sa-reverse-out ${reverseResult.status === 'ok' || reverseResult.status === 'already_met' ? 'ok' : 'warn'}`}
            role="status"
          >
            {reverseResult.status === 'ok' &&
            reverseResult.wholeShares !== undefined &&
            reverseResult.exactShares !== undefined ? (
              <div className="sa-reverse-metrics">
                <div className="sa-rev-item primary">
                  <span>Whole Shares to Buy</span>
                  <strong data-testid="reverse-whole-shares">
                    {reverseResult.wholeShares.toLocaleString('en-US')} shares
                  </strong>
                  <small>Exact: {reverseResult.exactShares.toFixed(2)} shares (rounded up)</small>
                </div>
                <div className="sa-rev-item">
                  <span>Additional Capital Needed</span>
                  <strong>{usd.format(reverseResult.additionalCapitalWhole ?? 0)}</strong>
                  <small>
                    At ${Number(state.nextBuyPrice).toFixed(2)}/sh +{' '}
                    {usd.format(Number(state.nextOrderFee || '0'))} fee
                  </small>
                </div>
                <div className="sa-rev-item">
                  <span>New Resulting Average</span>
                  <strong>{usd.format(reverseResult.newAverageWhole ?? 0)}</strong>
                  <small>
                    Total {(reverseResult.newTotalSharesWhole ?? 0).toLocaleString('en-US')} shares ·{' '}
                    {usd.format(reverseResult.newTotalCostWhole ?? 0)} basis
                  </small>
                </div>
              </div>
            ) : (
              <p className="sa-rev-msg">{reverseResult.message}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
