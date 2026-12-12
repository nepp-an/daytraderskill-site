'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  applyBar,
  cancelPendingOrder,
  createLedger,
  getMetrics,
  submitWorkingOrder,
  type LedgerState,
  type OhlcBar,
  type OrderSide,
  type OrderType,
  type SimulatorConfig,
} from '@/lib/paper-simulator/ledger';

const SYMBOLS = ['AAPL', 'MSFT', 'SPY', 'QQQ', 'TSLA', 'NVDA', 'AMZN', 'META', 'GOOGL', 'AMD'] as const;

type MarketFile = {
  symbol: string;
  source: string;
  fetchedAt: string;
  bars: OhlcBar[];
};

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const qtyFormat = new Intl.NumberFormat('en-US');

function signedUsd(value: number) {
  if (value > 0) return `+${usd.format(value)}`;
  if (value < 0) return `−${usd.format(Math.abs(value))}`;
  return usd.format(0);
}

function tone(value: number) {
  if (value > 0) return 'sim-positive';
  if (value < 0) return 'sim-negative';
  return '';
}

function parseMoney(
  raw: string,
  label: string,
  { allowZero = false }: { allowZero?: boolean } = {},
): { ok: true; value: number } | { ok: false; reason: string } {
  const cleaned = raw.replace(/[$,\s]/g, '').trim();
  if (cleaned === '') return { ok: false, reason: `Enter a ${label}.` };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { ok: false, reason: `${label} must be a number.` };
  }
  if (allowZero ? value < 0 : value <= 0) {
    return {
      ok: false,
      reason: allowZero
        ? `${label} must be zero or greater.`
        : `${label} must be a number greater than zero.`,
    };
  }
  return { ok: true, value: Math.round(value * 100) / 100 };
}

type Notice = { tone: 'error' | 'success'; text: string } | null;

function buildConfig(
  cash: number,
  buySlip: number,
  sellSlip: number,
  fee: number,
  mark: number,
  symbol: string,
): SimulatorConfig {
  return {
    initialCash: cash,
    initialMarkPrice: mark,
    buySlippage: buySlip,
    sellSlippage: -Math.abs(sellSlip),
    feePerOrder: fee,
    priceStep: 1,
    symbol,
  };
}

export function DayTradingSimulator() {
  const [symbol, setSymbol] = useState<string>('AAPL');
  const [market, setMarket] = useState<MarketFile | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [barIndex, setBarIndex] = useState(0);

  const [cashInput, setCashInput] = useState('10000');
  const [buySlipInput, setBuySlipInput] = useState('0.01');
  const [sellSlipInput, setSellSlipInput] = useState('0.01');
  const [feeInput, setFeeInput] = useState('1');
  const [quantity, setQuantity] = useState('10');
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [orderSide, setOrderSide] = useState<OrderSide>('buy');
  const [triggerInput, setTriggerInput] = useState('');
  const [notice, setNotice] = useState<Notice>(null);
  const [ledger, setLedger] = useState<LedgerState | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    fetch(`/market-data/${symbol}.json`)
      .then(async (res) => {
        if (!res.ok) throw new Error(`Could not load ${symbol} history (${res.status}).`);
        return res.json() as Promise<MarketFile>;
      })
      .then((data) => {
        if (cancelled) return;
        if (!data.bars?.length) throw new Error(`${symbol} history file has no bars.`);
        setMarket(data);
        const startIdx = Math.max(0, data.bars.length - 60);
        const startBar = data.bars[startIdx];
        const cash = parseMoney(cashInput, 'starting capital');
        const buySlip = parseMoney(buySlipInput, 'buy slippage', { allowZero: true });
        const sellSlip = parseMoney(sellSlipInput, 'sell slippage', { allowZero: true });
        const fee = parseMoney(feeInput, 'fee per order', { allowZero: true });
        const next = createLedger(
          buildConfig(
            cash.ok ? cash.value : 10000,
            buySlip.ok ? buySlip.value : 0.01,
            sellSlip.ok ? sellSlip.value : 0.01,
            fee.ok ? fee.value : 1,
            startBar.close,
            symbol,
          ),
        );
        next.barDate = startBar.date;
        setLedger(next);
        setBarIndex(startIdx);
        setTriggerInput(startBar.close.toFixed(2));
        setNotice({
          tone: 'success',
          text: `Loaded ${symbol}: ${data.bars.length} delayed daily bars (${data.bars[0].date} → ${data.bars[data.bars.length - 1].date}). Session starts near the latest 60 trading days.`,
        });
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setMarket(null);
        setLedger(null);
        setLoadError(err.message || 'Failed to load market history.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // Intentionally reload only when symbol changes; capital/slip inputs apply via Apply.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol]);

  const currentBar = market?.bars[barIndex] ?? null;
  const metrics = useMemo(() => (ledger ? getMetrics(ledger) : null), [ledger]);

  function applySettings() {
    if (!market || !currentBar) return;
    const cash = parseMoney(cashInput, 'starting capital');
    const buySlip = parseMoney(buySlipInput, 'buy slippage', { allowZero: true });
    const sellSlip = parseMoney(sellSlipInput, 'sell slippage', { allowZero: true });
    const fee = parseMoney(feeInput, 'fee per order', { allowZero: true });
    if (!cash.ok) return setNotice({ tone: 'error', text: cash.reason });
    if (!buySlip.ok) return setNotice({ tone: 'error', text: buySlip.reason });
    if (!sellSlip.ok) return setNotice({ tone: 'error', text: sellSlip.reason });
    if (!fee.ok) return setNotice({ tone: 'error', text: fee.reason });
    const next = createLedger(
      buildConfig(cash.value, buySlip.value, sellSlip.value, fee.value, currentBar.close, symbol),
    );
    next.barDate = currentBar.date;
    setLedger(next);
    setNotice({
      tone: 'success',
      text: `Settings applied on ${symbol} @ ${usd.format(currentBar.close)} (${currentBar.date}). Trade log and pending orders cleared.`,
    });
  }

  function placeOrder() {
    if (!ledger) return;
    const result = submitWorkingOrder(ledger, {
      side: orderSide,
      type: orderType,
      quantity,
      price: orderType === 'market' ? undefined : triggerInput,
    });
    if (!result.ok) {
      setNotice({ tone: 'error', text: result.reason });
      return;
    }
    setLedger(result.state);
    if ('trade' in result) {
      setNotice({
        tone: 'success',
        text: `${orderSide === 'buy' ? 'Bought' : 'Sold'} ${qtyFormat.format(result.trade.quantity)} ${symbol} market @ ${usd.format(result.trade.fillPrice)} (slip ${usd.format(Math.abs(result.trade.slippage))}, fee ${usd.format(result.trade.fee)}).`,
      });
      return;
    }
    setNotice({
      tone: 'success',
      text: `Working ${orderType} ${orderSide} #${result.pending.id}: ${qtyFormat.format(result.pending.quantity)} ${symbol} @ ${usd.format(result.pending.price)}. Fills when a later daily bar trades through that price.`,
    });
  }

  function nextDay() {
    if (!market || !ledger) return;
    if (barIndex >= market.bars.length - 1) {
      setNotice({ tone: 'error', text: 'End of loaded history. Choose another symbol or reset settings on an earlier bar.' });
      return;
    }
    const nextIdx = barIndex + 1;
    const bar = market.bars[nextIdx];
    const { state, notes } = applyBar(ledger, bar);
    setLedger(state);
    setBarIndex(nextIdx);
    setTriggerInput(bar.close.toFixed(2));
    setNotice({
      tone: 'success',
      text:
        notes.length > 0
          ? `Advanced to ${bar.date}. ${notes.join(' ')} Close ${usd.format(bar.close)}.`
          : `Advanced to ${bar.date}. O ${usd.format(bar.open)} H ${usd.format(bar.high)} L ${usd.format(bar.low)} C ${usd.format(bar.close)}.`,
    });
  }

  function jumpBack() {
    if (!market || !ledger) return;
    const startIdx = Math.max(0, market.bars.length - 60);
    const bar = market.bars[startIdx];
    const cash = parseMoney(cashInput, 'starting capital');
    const buySlip = parseMoney(buySlipInput, 'buy slippage', { allowZero: true });
    const sellSlip = parseMoney(sellSlipInput, 'sell slippage', { allowZero: true });
    const fee = parseMoney(feeInput, 'fee per order', { allowZero: true });
    const next = createLedger(
      buildConfig(
        cash.ok ? cash.value : 10000,
        buySlip.ok ? buySlip.value : 0.01,
        sellSlip.ok ? sellSlip.value : 0.01,
        fee.ok ? fee.value : 1,
        bar.close,
        symbol,
      ),
    );
    next.barDate = bar.date;
    setLedger(next);
    setBarIndex(startIdx);
    setTriggerInput(bar.close.toFixed(2));
    setNotice({
      tone: 'success',
      text: `Reset session to ${bar.date} on ${symbol}.`,
    });
  }

  function exportCsv() {
    if (!ledger || ledger.trades.length === 0) {
      setNotice({ tone: 'error', text: 'No fills to export yet.' });
      return;
    }
    const header = [
      'id',
      'symbol',
      'bar_date',
      'side',
      'order_type',
      'quantity',
      'trigger_price',
      'mark_price',
      'slippage',
      'fill_price',
      'gross',
      'fee',
      'cash_flow',
      'realized_pnl',
      'cash_after',
      'shares_after',
    ];
    const rows = ledger.trades.map((t) =>
      [
        t.id,
        t.symbol ?? symbol,
        t.barDate ?? '',
        t.side,
        t.orderType,
        t.quantity,
        t.triggerPrice ?? '',
        t.markPrice,
        t.slippage,
        t.fillPrice,
        t.gross,
        t.fee,
        t.cashFlow,
        t.realizedPnl,
        t.cashAfter,
        t.sharesAfter,
      ].join(','),
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `day-trading-simulator-${symbol}-trades.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setNotice({
      tone: 'success',
      text: `Exported ${ledger.trades.length} fill${ledger.trades.length === 1 ? '' : 's'} for ${symbol}.`,
    });
  }

  return (
    <section
      id="day-trading-simulator"
      className="paper-simulator"
      aria-labelledby="day-trading-simulator-title"
    >
      <p className="eyebrow">Day trading simulator · delayed daily bars · CSV export</p>
      <h2 id="day-trading-simulator-title">Interactive day trading simulator</h2>
      <p>
        Pick a listed stock or ETF, replay delayed daily OHLC history, place market / limit / stop
        orders with adjustable slippage and fees, then export the fill log as CSV. Session stays in
        your browser.
      </p>

      {loading ? <p className="calc-empty">Loading delayed daily history…</p> : null}
      {loadError ? (
        <p className="sim-notice error" role="alert">
          {loadError}
        </p>
      ) : null}

      {market && ledger && metrics && currentBar ? (
        <>
          <div className="sim-grid">
            <div className="sim-panel">
              <h3>Market &amp; costs</h3>
              <div className="sim-field">
                <label htmlFor="dts-symbol">Symbol</label>
                <select
                  id="dts-symbol"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                >
                  {SYMBOLS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sim-field">
                <label htmlFor="dts-cash">Starting capital (USD)</label>
                <input
                  id="dts-cash"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={cashInput}
                  onChange={(e) => setCashInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-buy-slip">Buy slippage (USD / share)</label>
                <input
                  id="dts-buy-slip"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={buySlipInput}
                  onChange={(e) => setBuySlipInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-sell-slip">Sell slippage (USD / share)</label>
                <input
                  id="dts-sell-slip"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={sellSlipInput}
                  onChange={(e) => setSellSlipInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-fee">Fee per fill (USD)</label>
                <input
                  id="dts-fee"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={feeInput}
                  onChange={(e) => setFeeInput(e.target.value)}
                />
              </div>
              <div className="sim-actions">
                <button className="btn primary small" type="button" onClick={applySettings}>
                  Apply settings (resets trades)
                </button>
                <button className="btn small ghost" type="button" onClick={jumpBack}>
                  Restart ~60-day window
                </button>
              </div>
              <p className="calc-hint">
                History source: {market.source}. Snapshot fetched {market.fetchedAt.slice(0, 10)}.
                Bars are delayed daily OHLC — not a live quote stream.
              </p>
            </div>

            <div className="sim-panel">
              <h3>Order ticket</h3>
              <dl className="sim-specs">
                <div>
                  <dt>Date</dt>
                  <dd>{currentBar.date}</dd>
                </div>
                <div>
                  <dt>OHLC</dt>
                  <dd>
                    {usd.format(currentBar.open)} / {usd.format(currentBar.high)} /{' '}
                    {usd.format(currentBar.low)} / {usd.format(currentBar.close)}
                  </dd>
                </div>
                <div>
                  <dt>Mark (close)</dt>
                  <dd>{usd.format(ledger.markPrice)}</dd>
                </div>
                <div>
                  <dt>Cash / Shares / Equity</dt>
                  <dd>
                    {usd.format(metrics.cash)} · {qtyFormat.format(metrics.shares)} ·{' '}
                    {usd.format(metrics.equity)}
                  </dd>
                </div>
              </dl>
              <div className="sim-field">
                <label htmlFor="dts-side">Side</label>
                <select
                  id="dts-side"
                  value={orderSide}
                  onChange={(e) => setOrderSide(e.target.value as OrderSide)}
                >
                  <option value="buy">Buy</option>
                  <option value="sell">Sell</option>
                </select>
              </div>
              <div className="sim-field">
                <label htmlFor="dts-ordertype">Order type</label>
                <select
                  id="dts-ordertype"
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as OrderType)}
                >
                  <option value="market">Market</option>
                  <option value="limit">Limit</option>
                  <option value="stop">Stop</option>
                </select>
              </div>
              <div className="sim-field">
                <label htmlFor="dts-qty">Share quantity</label>
                <input
                  id="dts-qty"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              {orderType !== 'market' ? (
                <div className="sim-field">
                  <label htmlFor="dts-trigger">
                    {orderType === 'limit' ? 'Limit price' : 'Stop trigger'} (USD)
                  </label>
                  <input
                    id="dts-trigger"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={triggerInput}
                    onChange={(e) => setTriggerInput(e.target.value)}
                  />
                </div>
              ) : null}
              <div className="sim-actions">
                <button className="btn primary small" type="button" onClick={placeOrder}>
                  Submit {orderType} {orderSide}
                </button>
                <button className="btn small" type="button" onClick={nextDay}>
                  Next trading day →
                </button>
              </div>
              {notice ? (
                <p className={`sim-notice ${notice.tone}`} role="status">
                  {notice.text}
                </p>
              ) : null}
            </div>
          </div>

          <div className="sim-ledger">
            <h3>Account metrics</h3>
            <div className="sim-metrics">
              <div className="sim-metric">
                <span>Net P&amp;L</span>
                <strong className={tone(metrics.netPnl)}>{signedUsd(metrics.netPnl)}</strong>
              </div>
              <div className="sim-metric">
                <span>Realised</span>
                <strong className={tone(metrics.realizedPnl)}>{signedUsd(metrics.realizedPnl)}</strong>
              </div>
              <div className="sim-metric">
                <span>Unrealised</span>
                <strong className={tone(metrics.unrealizedPnl)}>
                  {signedUsd(metrics.unrealizedPnl)}
                </strong>
              </div>
              <div className="sim-metric">
                <span>Fees paid</span>
                <strong>{usd.format(metrics.totalFees)}</strong>
              </div>
            </div>
          </div>

          {ledger.pending.length > 0 ? (
            <div className="sim-table-wrap">
              <h3>Working orders</h3>
              <table className="sim-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Type</th>
                    <th>Side</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {ledger.pending.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.type}</td>
                      <td>{p.side}</td>
                      <td>{qtyFormat.format(p.quantity)}</td>
                      <td>{usd.format(p.price)}</td>
                      <td>
                        <button
                          className="btn small ghost"
                          type="button"
                          onClick={() => {
                            setLedger(cancelPendingOrder(ledger, p.id));
                            setNotice({
                              tone: 'success',
                              text: `Cancelled working order #${p.id}.`,
                            });
                          }}
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          <div className="sim-table-wrap">
            <div className="sim-actions" style={{ marginBottom: '0.75rem' }}>
              <button className="btn small" type="button" onClick={exportCsv}>
                Export fills (CSV)
              </button>
              <Link className="btn small ghost" href="/tools/position-size-calculator/">
                Position size calculator
              </Link>
              <Link className="btn small ghost" href="/paper-trading/">
                Paper trading concept
              </Link>
            </div>
            <h3>Fill log</h3>
            {ledger.trades.length === 0 ? (
              <p className="calc-empty">No fills yet. Submit a market order or let a limit/stop fill on the next day.</p>
            ) : (
              <table className="sim-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Side</th>
                    <th>Qty</th>
                    <th>Fill</th>
                    <th>Slip</th>
                    <th>Fee</th>
                    <th>Realised</th>
                    <th>Cash after</th>
                  </tr>
                </thead>
                <tbody>
                  {ledger.trades.map((t) => (
                    <tr key={t.id}>
                      <td>{t.id}</td>
                      <td>{t.barDate ?? '—'}</td>
                      <td>{t.orderType}</td>
                      <td>{t.side}</td>
                      <td>{qtyFormat.format(t.quantity)}</td>
                      <td>{usd.format(t.fillPrice)}</td>
                      <td>{usd.format(t.slippage)}</td>
                      <td>{usd.format(t.fee)}</td>
                      <td className={tone(t.realizedPnl)}>{signedUsd(t.realizedPnl)}</td>
                      <td>{usd.format(t.cashAfter)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      ) : null}
    </section>
  );
}
