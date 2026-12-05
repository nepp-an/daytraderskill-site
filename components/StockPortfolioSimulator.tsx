'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });

type Stock = { symbol: string; name: string; price: number; note: string };

const STOCKS: Stock[] = [
  { symbol: 'SYN-A', name: 'Synthetic Alpha Co.', price: 42.5, note: 'Mid-price liquid name for share-count practice.' },
  { symbol: 'SYN-B', name: 'Synthetic Beta Ltd.', price: 8.75, note: 'Lower-priced name — same dollar risk can mean more shares.' },
  { symbol: 'SYN-C', name: 'Synthetic Cyclone Inc.', price: 125, note: 'Higher-priced name — fewer shares per risk budget.' },
];

type Lot = { id: number; symbol: string; shares: number; buyPrice: number; mark: number };

export function StockPortfolioSimulator() {
  const [cash, setCash] = useState(10000);
  const [symbol, setSymbol] = useState(STOCKS[0].symbol);
  const [sharesInput, setSharesInput] = useState('50');
  const [lots, setLots] = useState<Lot[]>([]);
  const [marks, setMarks] = useState<Record<string, number>>(() =>
    Object.fromEntries(STOCKS.map((s) => [s.symbol, s.price])),
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [nextId, setNextId] = useState(1);

  const selected = STOCKS.find((s) => s.symbol === symbol)!;
  const mark = marks[symbol];

  const equity = useMemo(() => {
    const mv = lots.reduce((sum, lot) => sum + lot.shares * marks[lot.symbol], 0);
    return Math.round((cash + mv) * 100) / 100;
  }, [cash, lots, marks]);

  function buy() {
    const shares = Number(sharesInput);
    if (!Number.isInteger(shares) || shares <= 0) {
      setNotice('Enter a whole number of shares greater than zero.');
      return;
    }
    const cost = Math.round(shares * mark * 100) / 100;
    if (cost > cash) {
      setNotice(`Not enough cash. Need ${usd.format(cost)}, have ${usd.format(cash)}.`);
      return;
    }
    setCash((c) => Math.round((c - cost) * 100) / 100);
    setLots((current) => [...current, { id: nextId, symbol, shares, buyPrice: mark, mark }]);
    setNextId((n) => n + 1);
    setNotice(`Bought ${shares} ${symbol} at ${usd.format(mark)}.`);
  }

  function sellLot(id: number) {
    const lot = lots.find((l) => l.id === id);
    if (!lot) return;
    const proceeds = Math.round(lot.shares * marks[lot.symbol] * 100) / 100;
    setCash((c) => Math.round((c + proceeds) * 100) / 100);
    setLots((current) => current.filter((l) => l.id !== id));
    const pnl = proceeds - lot.shares * lot.buyPrice;
    setNotice(`Sold ${lot.shares} ${lot.symbol} at ${usd.format(marks[lot.symbol])} (P&L ${usd.format(pnl)}).`);
  }

  function bumpMark(sym: string, delta: number) {
    setMarks((m) => ({ ...m, [sym]: Math.max(0.01, Math.round((m[sym] + delta) * 100) / 100) }));
  }

  function reset() {
    setCash(10000);
    setLots([]);
    setMarks(Object.fromEntries(STOCKS.map((s) => [s.symbol, s.price])));
    setNotice('Reset to $10,000 cash and default synthetic stock marks.');
  }

  return (
    <section className="paper-simulator" aria-labelledby="stock-sim-title">
      <p className="eyebrow">Stock simulator · multi-name paper portfolio</p>
      <h2 id="stock-sim-title">Synthetic stock portfolio simulator</h2>
      <p>
        Practice buying and selling named synthetic stocks in a small paper portfolio. This stock
        simulator emphasises share lots across symbols — not intraday slippage tickets. For
        day-trade order mechanics with CSV export, use the{' '}
        <Link href="/tools/day-trading-simulator/">day trading simulator</Link>; for sequence equity
        paths, use the <Link href="/tools/trading-simulator/">trading simulator</Link>.
      </p>
      <div className="sim-banner" role="note">
        <strong>Fictional tickers only.</strong> SYN-A / SYN-B / SYN-C are educational labels, not
        real listings. Marks move only when you press the buttons.
      </div>
      <div className="sim-grid">
        <div className="sim-panel">
          <h3>Buy ticket</h3>
          <dl className="sim-specs">
            <div><dt>Cash</dt><dd>{usd.format(cash)}</dd></div>
            <div><dt>Equity</dt><dd>{usd.format(equity)}</dd></div>
          </dl>
          <div className="sim-field">
            <label htmlFor="stk-sym">Stock</label>
            <select id="stk-sym" value={symbol} onChange={(e) => setSymbol(e.target.value)}>
              {STOCKS.map((s) => (
                <option key={s.symbol} value={s.symbol}>
                  {s.symbol} — {s.name} ({usd.format(marks[s.symbol])})
                </option>
              ))}
            </select>
            <p className="calc-hint">{selected.note}</p>
          </div>
          <div className="sim-field">
            <label htmlFor="stk-shares">Shares</label>
            <input id="stk-shares" value={sharesInput} onChange={(e) => setSharesInput(e.target.value)} />
          </div>
          <div className="sim-actions">
            <button className="btn primary small" type="button" onClick={buy}>Buy</button>
            <button className="btn small ghost" type="button" onClick={reset}>Reset portfolio</button>
          </div>
          {notice ? <p className="sim-notice success" role="status">{notice}</p> : null}
        </div>
        <div className="sim-panel">
          <h3>Marks (manual)</h3>
          <ul>
            {STOCKS.map((s) => (
              <li key={s.symbol} style={{ marginBottom: '0.75rem' }}>
                <strong>{s.symbol}</strong> {usd.format(marks[s.symbol])}{' '}
                <button className="btn small ghost" type="button" onClick={() => bumpMark(s.symbol, 1)}>+1</button>{' '}
                <button className="btn small ghost" type="button" onClick={() => bumpMark(s.symbol, -1)}>−1</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="sim-table-wrap">
        <h3>Open lots</h3>
        {lots.length === 0 ? (
          <p className="calc-empty">No lots yet. Buy a synthetic stock to start the portfolio.</p>
        ) : (
          <table className="sim-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Shares</th>
                <th>Buy</th>
                <th>Mark</th>
                <th>Mkt value</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {lots.map((lot) => (
                <tr key={lot.id}>
                  <td>{lot.symbol}</td>
                  <td>{lot.shares}</td>
                  <td>{usd.format(lot.buyPrice)}</td>
                  <td>{usd.format(marks[lot.symbol])}</td>
                  <td>{usd.format(lot.shares * marks[lot.symbol])}</td>
                  <td>
                    <button className="btn small" type="button" onClick={() => sellLot(lot.id)}>
                      Sell lot
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="journal-note">Stock-simulator intent: multi-name paper portfolio practice.</p>
    </section>
  );
}
