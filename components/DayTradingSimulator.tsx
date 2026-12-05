'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  advanceMark,
  createLedger,
  executeOrder,
  getMetrics,
  type LedgerState,
  type OrderSide,
  type SimulatorConfig,
} from '@/lib/paper-simulator/ledger';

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

function parsePositiveMoney(raw: string, label: string): { ok: true; value: number } | { ok: false; reason: string } {
  const cleaned = raw.replace(/[$,\s]/g, '').trim();
  if (cleaned === '') return { ok: false, reason: `Enter a ${label}.` };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, reason: `${label} must be a number greater than zero.` };
  }
  return { ok: true, value: Math.round(value * 100) / 100 };
}

type Notice = { tone: 'error' | 'success'; text: string } | null;

function buildConfig(cash: number, buySlip: number, sellSlip: number, fee: number, mark: number): SimulatorConfig {
  return {
    initialCash: cash,
    initialMarkPrice: mark,
    buySlippage: buySlip,
    sellSlippage: -Math.abs(sellSlip),
    feePerOrder: fee,
    priceStep: 1,
  };
}

export function DayTradingSimulator() {
  const [cashInput, setCashInput] = useState('10000');
  const [markInput, setMarkInput] = useState('50');
  const [buySlipInput, setBuySlipInput] = useState('0.01');
  const [sellSlipInput, setSellSlipInput] = useState('0.01');
  const [feeInput, setFeeInput] = useState('1');
  const [quantity, setQuantity] = useState('100');
  const [notice, setNotice] = useState<Notice>(null);
  const [ledger, setLedger] = useState<LedgerState>(() =>
    createLedger(buildConfig(10000, 0.01, 0.01, 1, 50)),
  );

  const metrics = useMemo(() => getMetrics(ledger), [ledger]);

  function applyScenario() {
    const cash = parsePositiveMoney(cashInput, 'starting capital');
    const mark = parsePositiveMoney(markInput, 'starting mark price');
    const buySlip = parsePositiveMoney(buySlipInput, 'buy slippage');
    const sellSlip = parsePositiveMoney(sellSlipInput, 'sell slippage');
    const fee = parsePositiveMoney(feeInput, 'fee per order');
    if (!cash.ok) {
      setNotice({ tone: 'error', text: cash.reason });
      return;
    }
    if (!mark.ok) {
      setNotice({ tone: 'error', text: mark.reason });
      return;
    }
    if (!buySlip.ok) {
      setNotice({ tone: 'error', text: buySlip.reason });
      return;
    }
    if (!sellSlip.ok) {
      setNotice({ tone: 'error', text: sellSlip.reason });
      return;
    }
    if (!fee.ok) {
      setNotice({ tone: 'error', text: fee.reason });
      return;
    }
    const next = createLedger(
      buildConfig(cash.value, buySlip.value, sellSlip.value, fee.value, mark.value),
    );
    setLedger(next);
    setNotice({
      tone: 'success',
      text: `Scenario set: ${usd.format(cash.value)} cash, mark ${usd.format(mark.value)}, buy slip +${usd.format(buySlip.value)}, sell slip −${usd.format(sellSlip.value)}, fee ${usd.format(fee.value)}. Trade log cleared.`,
    });
  }

  function placeOrder(side: OrderSide) {
    const result = executeOrder(ledger, side, quantity);
    if (!result.ok) {
      setNotice({ tone: 'error', text: result.reason });
      return;
    }
    setLedger(result.state);
    setNotice({
      tone: 'success',
      text: `${side === 'buy' ? 'Bought' : 'Sold'} ${qtyFormat.format(result.trade.quantity)} at ${usd.format(result.trade.fillPrice)} (slip ${usd.format(Math.abs(result.trade.slippage))}, fee ${usd.format(result.trade.fee)}). Cash ${usd.format(result.trade.cashAfter)}.`,
    });
  }

  function moveMark(steps: number) {
    setLedger((current) => advanceMark(current, steps));
    setNotice(null);
  }

  function exportCsv() {
    if (ledger.trades.length === 0) {
      setNotice({ tone: 'error', text: 'No trades to export yet. Place a buy or sell first.' });
      return;
    }
    const header = [
      'id',
      'side',
      'quantity',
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
        t.side,
        t.quantity,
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
    a.download = 'day-trading-simulator-trade-log.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setNotice({
      tone: 'success',
      text: `Exported ${ledger.trades.length} trade${ledger.trades.length === 1 ? '' : 's'} to CSV. Educational synthetic data only.`,
    });
  }

  return (
    <section
      id="day-trading-simulator"
      className="paper-simulator"
      aria-labelledby="day-trading-simulator-title"
    >
      <p className="eyebrow">Day trading simulator · browser-only · CSV export</p>
      <h2 id="day-trading-simulator-title">Interactive day trading simulator</h2>
      <p>
        Set starting capital, mark price, buy/sell slippage, and a flat fee. Place simulated buy and
        sell orders, move the synthetic mark, and export the trade log as CSV. Everything stays in
        your browser — no market data feed and no broker.
      </p>

      <div className="sim-banner" role="note">
        <strong>SYNTHETIC scenario.</strong> Educational day trading simulator. Not real-time market
        data and not a prediction of live trading results. Slippage and fees are the numbers you
        enter, not a live venue. Paper results are not live results.
      </div>

      <div className="sim-grid">
        <div className="sim-panel">
          <h3>Scenario setup</h3>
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
            <label htmlFor="dts-mark">Starting mark price (USD)</label>
            <input
              id="dts-mark"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={markInput}
              onChange={(e) => setMarkInput(e.target.value)}
            />
          </div>
          <div className="sim-field">
            <label htmlFor="dts-buy-slip">Buy slippage (USD per share)</label>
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
            <label htmlFor="dts-sell-slip">Sell slippage (USD per share)</label>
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
            <label htmlFor="dts-fee">Fee per order (USD)</label>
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
            <button className="btn primary small" type="button" onClick={applyScenario}>
              Apply scenario (resets trades)
            </button>
          </div>
          <p className="calc-hint">
            Applying a scenario rebuilds the ledger from your inputs and clears the trade log. For
            the concept of paper trading, see the{' '}
            <Link href="/paper-trading/">what is paper trading</Link> page.
          </p>
        </div>

        <div className="sim-panel">
          <h3>Order ticket</h3>
          <dl className="sim-specs">
            <div>
              <dt>Cash</dt>
              <dd>{usd.format(metrics.cash)}</dd>
            </div>
            <div>
              <dt>Shares</dt>
              <dd>{qtyFormat.format(metrics.shares)}</dd>
            </div>
            <div>
              <dt>Mark</dt>
              <dd>{usd.format(ledger.markPrice)}</dd>
            </div>
            <div>
              <dt>Equity</dt>
              <dd>{usd.format(metrics.equity)}</dd>
            </div>
          </dl>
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
          <div className="sim-actions">
            <button className="btn primary small" type="button" onClick={() => placeOrder('buy')}>
              Buy
            </button>
            <button className="btn small" type="button" onClick={() => placeOrder('sell')}>
              Sell
            </button>
            <button className="btn small ghost" type="button" onClick={() => moveMark(1)}>
              Advance mark +{usd.format(ledger.config.priceStep)}
            </button>
            <button className="btn small ghost" type="button" onClick={() => moveMark(-1)}>
              Mark −{usd.format(ledger.config.priceStep)}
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
            <strong className={tone(metrics.unrealizedPnl)}>{signedUsd(metrics.unrealizedPnl)}</strong>
          </div>
          <div className="sim-metric">
            <span>Fees paid</span>
            <strong>{usd.format(metrics.totalFees)}</strong>
          </div>
        </div>
      </div>

      <div className="sim-table-wrap">
        <div className="sim-actions" style={{ marginBottom: '0.75rem' }}>
          <button className="btn small" type="button" onClick={exportCsv}>
            Export trade log (CSV)
          </button>
          <Link className="btn small ghost" href="/tools/position-size-calculator/">
            Position size calculator
          </Link>
          <Link className="btn small ghost" href="/paper-trading/">
            Paper trading concept
          </Link>
        </div>
        <h3>Trade log</h3>
        {ledger.trades.length === 0 ? (
          <p className="calc-empty">No fills yet. Apply a scenario, then buy or sell.</p>
        ) : (
          <table className="sim-table">
            <thead>
              <tr>
                <th>#</th>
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

      <p className="journal-note">
        <strong>Paper only.</strong> This day trading simulator is arithmetic on synthetic numbers.
        It is not a broker, not a signal, and not evidence a strategy works live.
      </p>
    </section>
  );
}
