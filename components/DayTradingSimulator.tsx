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
  const [riskPctInput, setRiskPctInput] = useState('1');
  const [planEntryInput, setPlanEntryInput] = useState('');
  const [planStopInput, setPlanStopInput] = useState('');
  const [planTargetInput, setPlanTargetInput] = useState('');
  const [dailyLossPctInput, setDailyLossPctInput] = useState('3');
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

  const tradePlan = useMemo(() => {
    const account = parseMoney(cashInput, 'starting capital');
    const riskPct = parseMoney(riskPctInput, 'risk per trade %');
    const entry = parseMoney(planEntryInput, 'entry price');
    const stop = parseMoney(planStopInput, 'stop price');
    const target = parseMoney(planTargetInput, 'target price');
    const dailyPct = parseMoney(dailyLossPctInput, 'daily loss limit %', { allowZero: true });
    const errors: string[] = [];
    if (!account.ok) errors.push(account.reason);
    if (!riskPct.ok) errors.push(riskPct.reason);
    else if (riskPct.value > 100) errors.push('Risk per trade cannot exceed 100%.');
    if (!entry.ok) errors.push(entry.reason);
    if (!stop.ok) errors.push(stop.reason);
    if (!target.ok) errors.push(target.reason);
    if (!dailyPct.ok) errors.push(dailyPct.reason);
    else if (dailyPct.value > 100) errors.push('Daily loss limit cannot exceed 100%.');

    if (account.ok && entry.ok && stop.ok && target.ok && stop.value === entry.value) {
      errors.push('Stop price must differ from entry.');
    }
    if (
      account.ok &&
      entry.ok &&
      stop.ok &&
      target.ok &&
      (target.value - entry.value) * (entry.value - stop.value) <= 0
    ) {
      errors.push(
        'For a long plan, stop must be below entry and target above entry (short: reverse).',
      );
    }

    if (
      errors.length > 0 ||
      !account.ok ||
      !riskPct.ok ||
      !entry.ok ||
      !stop.ok ||
      !target.ok ||
      !dailyPct.ok
    ) {
      return { ok: false as const, errors };
    }

    const stopDist = Math.abs(entry.value - stop.value);
    const targetDist = Math.abs(target.value - entry.value);
    const riskBudget = Math.round(account.value * (riskPct.value / 100) * 100) / 100;
    const dailyBudget = Math.round(account.value * (dailyPct.value / 100) * 100) / 100;
    const shares = stopDist > 0 ? Math.floor(riskBudget / stopDist) : 0;
    const potentialLoss = Math.round(shares * stopDist * 100) / 100;
    const potentialProfit = Math.round(shares * targetDist * 100) / 100;
    const rr = stopDist > 0 ? Math.round((targetDist / stopDist) * 100) / 100 : 0;
    const side: OrderSide = entry.value > stop.value ? 'buy' : 'sell';

    const sessionLoss = ledger
      ? Math.abs(
          Math.min(
            0,
            ledger.trades.reduce((sum, t) => sum + Math.min(0, t.realizedPnl), 0),
          ),
        )
      : 0;

    const checks: { ok: boolean; label: string }[] = [];
    checks.push({
      ok: shares > 0,
      label:
        shares > 0
          ? 'Suggested size ' + shares + ' shares fits the risk budget.'
          : 'Risk budget is smaller than one share of stop distance.',
    });
    checks.push({
      ok: potentialLoss <= riskBudget + 0.009,
      label:
        potentialLoss <= riskBudget + 0.009
          ? 'Per-trade risk ' + usd.format(potentialLoss) + ' is within ' + usd.format(riskBudget) + '.'
          : 'Per-trade risk ' + usd.format(potentialLoss) + ' exceeds the ' + usd.format(riskBudget) + ' budget.',
    });
    const dailyAfter = sessionLoss + potentialLoss;
    checks.push({
      ok: dailyAfter <= dailyBudget + 0.009,
      label:
        dailyAfter <= dailyBudget + 0.009
          ? 'Session realised losses (' +
            usd.format(sessionLoss) +
            ') plus this plan stay within the ' +
            usd.format(dailyBudget) +
            ' daily cap.'
          : 'Session losses plus this plan (' +
            usd.format(dailyAfter) +
            ') would breach the ' +
            usd.format(dailyBudget) +
            ' daily cap.',
    });

    return {
      ok: true as const,
      errors: [] as string[],
      side,
      riskBudget,
      dailyBudget,
      shares,
      potentialLoss,
      potentialProfit,
      rr,
      stopDist,
      targetDist,
      sessionLoss,
      checks,
    };
  }, [cashInput, riskPctInput, planEntryInput, planStopInput, planTargetInput, dailyLossPctInput, ledger]);

  const performance = useMemo(() => {
    if (!ledger) return null;
    const closed = ledger.trades.filter((t) => t.realizedPnl !== 0);
    if (closed.length === 0) return null;

    const wins = closed.filter((t) => t.realizedPnl > 0);
    const losses = closed.filter((t) => t.realizedPnl < 0);
    const winRate = (wins.length / closed.length) * 100;
    const avgWin = wins.length > 0 ? wins.reduce((s, t) => s + t.realizedPnl, 0) / wins.length : 0;
    const avgLossAbs =
      losses.length > 0
        ? Math.abs(losses.reduce((s, t) => s + t.realizedPnl, 0) / losses.length)
        : 0;
    const avgRr = avgLossAbs > 0 ? avgWin / avgLossAbs : null;

    let equity = ledger.config.initialCash;
    let peak = equity;
    let maxDd = 0;
    for (const t of ledger.trades) {
      equity = t.cashAfter + t.sharesAfter * t.fillPrice;
      if (equity > peak) peak = equity;
      const dd = peak - equity;
      if (dd > maxDd) maxDd = dd;
    }

    return {
      closed: closed.length,
      wins: wins.length,
      losses: losses.length,
      winRate,
      avgRr,
      maxDrawdown: Math.round(maxDd * 100) / 100,
    };
  }, [ledger]);

  function applySuggestedShares() {
    if (!tradePlan.ok || tradePlan.shares <= 0) {
      setNotice({ tone: 'error', text: 'Fill a valid trade plan before applying suggested shares.' });
      return;
    }
    setQuantity(String(tradePlan.shares));
    setOrderSide(tradePlan.side);
    setNotice({
      tone: 'success',
      text: 'Quantity set to ' + tradePlan.shares + ' from the trade plan (still paper only).',
    });
  }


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

      {loading ? <div className="sim-loading-stage"><p className="calc-empty">Loading delayed daily history…</p></div> : null}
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
              <h3>Trade plan</h3>
              <p className="calc-hint">
                Size the rehearsal before you click buy or sell. Fees and slippage are not included
                in this plan math. Not a trade recommendation.
              </p>
              <div className="sim-field">
                <label htmlFor="dts-risk-pct">Risk per trade (%)</label>
                <input
                  id="dts-risk-pct"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={riskPctInput}
                  onChange={(e) => setRiskPctInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-plan-entry">Entry price (USD)</label>
                <input
                  id="dts-plan-entry"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder={currentBar ? String(currentBar.close) : '50'}
                  value={planEntryInput}
                  onChange={(e) => setPlanEntryInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-plan-stop">Stop price (USD)</label>
                <input
                  id="dts-plan-stop"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={planStopInput}
                  onChange={(e) => setPlanStopInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-plan-target">Target price (USD)</label>
                <input
                  id="dts-plan-target"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={planTargetInput}
                  onChange={(e) => setPlanTargetInput(e.target.value)}
                />
              </div>
              <div className="sim-field">
                <label htmlFor="dts-daily-loss">Daily loss limit (%)</label>
                <input
                  id="dts-daily-loss"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={dailyLossPctInput}
                  onChange={(e) => setDailyLossPctInput(e.target.value)}
                />
              </div>
              <div className="sim-actions">
                <button
                  className="btn small ghost"
                  type="button"
                  onClick={() => {
                    if (!currentBar) return;
                    setPlanEntryInput(String(currentBar.close));
                  }}
                >
                  Use mark as entry
                </button>
                <button
                  className="btn small primary"
                  type="button"
                  onClick={applySuggestedShares}
                  disabled={!tradePlan.ok || tradePlan.shares <= 0}
                >
                  Apply suggested shares
                </button>
              </div>
              <div className="calc-results" aria-live="polite">
                {!tradePlan.ok ? (
                  <>
                    <p className="calc-empty">Enter risk %, entry, stop, and target to size the plan.</p>
                    {tradePlan.errors.slice(0, 3).map((e) => (
                      <p className="calc-error" key={e}>
                        {e}
                      </p>
                    ))}
                  </>
                ) : (
                  <>
                    <div className="calc-metric primary">
                      <span>Suggested shares</span>
                      <strong>{qtyFormat.format(tradePlan.shares)}</strong>
                    </div>
                    <div className="calc-metric">
                      <span>Risk budget</span>
                      <strong>{usd.format(tradePlan.riskBudget)}</strong>
                    </div>
                    <div className="calc-metric">
                      <span>Potential loss</span>
                      <strong>{usd.format(tradePlan.potentialLoss)}</strong>
                    </div>
                    <div className="calc-metric">
                      <span>Potential profit</span>
                      <strong>{usd.format(tradePlan.potentialProfit)}</strong>
                    </div>
                    <div className="calc-metric">
                      <span>R:R</span>
                      <strong>{tradePlan.rr.toFixed(2)} : 1</strong>
                    </div>
                    <div className="calc-metric">
                      <span>Daily loss cap</span>
                      <strong>{usd.format(tradePlan.dailyBudget)}</strong>
                    </div>
                    <ul className="checklist">
                      {tradePlan.checks.map((c) => (
                        <li key={c.label}>
                          <strong>{c.ok ? 'Pass' : 'Check'}:</strong> {c.label}
                        </li>
                      ))}
                    </ul>
                    <p className="calc-hint">
                      Fees and slippage are not included. Paper only — not financial advice.
                    </p>
                  </>
                )}
              </div>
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
              <Link className="btn small ghost" href="/paper-trading/#paper-journal">
                Paper journal
              </Link>
              <Link className="btn small ghost" href="/safety/">
                Safety checklist
              </Link>
            </div>

            <h3>Session performance</h3>
            {!performance ? (
              <p className="calc-empty">
                No closed fills with realised P&amp;L yet — stats stay hidden until you complete at
                least one round-trip sell (or cover) in this session.
              </p>
            ) : (
              <div className="calc-results" aria-live="polite">
                <div className="calc-metric primary">
                  <span>Win rate</span>
                  <strong>{performance.winRate.toFixed(1)}%</strong>
                </div>
                <div className="calc-metric">
                  <span>Closed fills</span>
                  <strong>
                    {performance.closed} ({performance.wins}W / {performance.losses}L)
                  </strong>
                </div>
                <div className="calc-metric">
                  <span>Avg win ÷ avg loss</span>
                  <strong>
                    {performance.avgRr == null ? '—' : performance.avgRr.toFixed(2) + ' : 1'}
                  </strong>
                </div>
                <div className="calc-metric">
                  <span>Max drawdown (approx.)</span>
                  <strong>{usd.format(performance.maxDrawdown)}</strong>
                </div>
                <p className="calc-hint">
                  Drawn from this browser session only. Record the rehearsal in the{' '}
                  <Link href="/paper-trading/#paper-journal">paper journal</Link>.
                </p>
              </div>
            )}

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
