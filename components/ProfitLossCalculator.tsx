'use client';

import { useMemo, useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const pct = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

function parseNumber(value: string) {
  const cleaned = value.replace(/[$,\s]/g, '');
  if (cleaned === '') return Number.NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

type Fields = { entry: string; exit: string; shares: string; side: 'long' | 'short'; fees: string };

export function ProfitLossCalculator() {
  const [fields, setFields] = useState<Fields>({ entry: '', exit: '', shares: '', side: 'long', fees: '0' });
  const [show, setShow] = useState(false);

  const result = useMemo(() => {
    const entry = parseNumber(fields.entry);
    const exit = parseNumber(fields.exit);
    const shares = parseNumber(fields.shares);
    const fees = parseNumber(fields.fees);
    const errors: string[] = [];
    if (!Number.isFinite(entry) || entry <= 0) errors.push('Enter an entry price greater than zero.');
    if (!Number.isFinite(exit) || exit <= 0) errors.push('Enter an exit price greater than zero.');
    if (!Number.isFinite(shares) || shares <= 0) errors.push('Enter a share count greater than zero.');
    if (!Number.isFinite(fees) || fees < 0) errors.push('Fees must be zero or greater.');
    if (errors.length) return { ok: false as const, errors };
    const perShare = fields.side === 'long' ? exit - entry : entry - exit;
    const gross = perShare * shares;
    const net = gross - fees;
    const notional = entry * shares;
    const netPct = notional > 0 ? (net / notional) * 100 : 0;
    return { ok: true as const, errors: [] as string[], perShare, gross, net, notional, netPct, fees };
  }, [fields]);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((c) => ({ ...c, [key]: value }));
    setShow(false);
  }

  return (
    <div className="calc-shell">
      <div className="formula-strip">
        Long P&amp;L = (exit − entry) × shares − fees &nbsp;·&nbsp; Short P&amp;L = (entry − exit) × shares − fees
      </div>
      <div className="calc-grid">
        <div className="calc-form">
          <div className="calc-field">
            <label htmlFor="pl-side">Side</label>
            <select id="pl-side" value={fields.side} onChange={(e) => update('side', e.target.value as 'long' | 'short')}>
              <option value="long">Long</option>
              <option value="short">Short</option>
            </select>
          </div>
          <div className="calc-field">
            <label htmlFor="pl-entry">Entry price (USD)</label>
            <input id="pl-entry" type="text" inputMode="decimal" autoComplete="off" value={fields.entry} onChange={(e) => update('entry', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="pl-exit">Exit price (USD)</label>
            <input id="pl-exit" type="text" inputMode="decimal" autoComplete="off" value={fields.exit} onChange={(e) => update('exit', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="pl-shares">Shares</label>
            <input id="pl-shares" type="text" inputMode="decimal" autoComplete="off" value={fields.shares} onChange={(e) => update('shares', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="pl-fees">Total fees (USD)</label>
            <input id="pl-fees" type="text" inputMode="decimal" autoComplete="off" value={fields.fees} onChange={(e) => update('fees', e.target.value)} />
          </div>
          <div className="calc-actions">
            <button className="btn primary small" type="button" onClick={() => setShow(true)}>Calculate profit / loss</button>
            <button className="btn small ghost" type="button" onClick={() => { setFields({ entry: '50', exit: '52.5', shares: '100', side: 'long', fees: '2' }); setShow(true); }}>Load example</button>
          </div>
        </div>
        <div className="calc-results" aria-live="polite">
          <h3>Result</h3>
          {!result.ok ? (
            <>
              <p className="calc-empty">Enter entry, exit, shares, and fees, then calculate.</p>
              {show ? result.errors.map((e) => <p className="calc-error" key={e}>{e}</p>) : null}
            </>
          ) : (
            <>
              <div className="calc-metric primary"><span>Net P&amp;L</span><strong>{usd.format(result.net)}</strong></div>
              <div className="calc-metric"><span>Gross P&amp;L</span><strong>{usd.format(result.gross)}</strong></div>
              <div className="calc-metric"><span>Per-share move</span><strong>{usd.format(result.perShare)}</strong></div>
              <div className="calc-metric"><span>Notional at entry</span><strong>{usd.format(result.notional)}</strong></div>
              <div className="calc-metric"><span>Net vs notional</span><strong>{pct.format(result.netPct)}%</strong></div>
              <p className="calc-hint">Arithmetic only. Gaps, partial fills, borrow fees, and taxes are not modelled.</p>
            </>
          )}
        </div>
      </div>
      <p className="journal-note">Educational calculator. No broker connection and no trade recommendation.</p>
    </div>
  );
}
