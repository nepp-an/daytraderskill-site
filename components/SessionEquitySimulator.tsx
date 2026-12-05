'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const pct = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

function parseNumber(value: string) {
  const cleaned = value.replace(/[$,%\s]/g, '');
  if (cleaned === '') return Number.NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

/** Deterministic pseudo-random from seed for reproducible educational paths. */
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

type Fields = {
  starting: string;
  trades: string;
  winRate: string;
  avgWin: string;
  avgLoss: string;
  seed: string;
};

export function SessionEquitySimulator() {
  const [fields, setFields] = useState<Fields>({
    starting: '10000',
    trades: '20',
    winRate: '45',
    avgWin: '120',
    avgLoss: '80',
    seed: '42',
  });
  const [runId, setRunId] = useState(0);

  const result = useMemo(() => {
    const starting = parseNumber(fields.starting);
    const trades = parseNumber(fields.trades);
    const winRate = parseNumber(fields.winRate);
    const avgWin = parseNumber(fields.avgWin);
    const avgLoss = parseNumber(fields.avgLoss);
    const seed = parseNumber(fields.seed);
    const errors: string[] = [];
    if (!Number.isFinite(starting) || starting <= 0) errors.push('Starting capital must be > 0.');
    if (!Number.isFinite(trades) || trades < 1 || trades > 500 || !Number.isInteger(trades)) errors.push('Trades must be a whole number from 1 to 500.');
    if (!Number.isFinite(winRate) || winRate < 0 || winRate > 100) errors.push('Win rate must be 0–100.');
    if (!Number.isFinite(avgWin) || avgWin < 0) errors.push('Average win must be ≥ 0.');
    if (!Number.isFinite(avgLoss) || avgLoss < 0) errors.push('Average loss must be ≥ 0.');
    if (!Number.isFinite(seed) || !Number.isInteger(seed)) errors.push('Seed must be an integer.');
    if (errors.length) return { ok: false as const, errors };

    const rand = mulberry32(seed + runId * 997);
    const p = winRate / 100;
    let equity = starting;
    let peak = starting;
    let maxDd = 0;
    let wins = 0;
    const path: { n: number; equity: number; outcome: string; pnl: number }[] = [];
    for (let i = 1; i <= trades; i += 1) {
      const win = rand() < p;
      const pnl = win ? avgWin : -avgLoss;
      if (win) wins += 1;
      equity = Math.round((equity + pnl) * 100) / 100;
      peak = Math.max(peak, equity);
      const dd = peak > 0 ? ((peak - equity) / peak) * 100 : 0;
      maxDd = Math.max(maxDd, dd);
      path.push({ n: i, equity, outcome: win ? 'win' : 'loss', pnl });
    }
    return {
      ok: true as const,
      errors: [] as string[],
      path,
      ending: equity,
      net: equity - starting,
      wins,
      losses: trades - wins,
      maxDd,
      starting,
      trades,
    };
  }, [fields, runId]);

  function update(key: keyof Fields, value: string) {
    setFields((c) => ({ ...c, [key]: value }));
  }

  return (
    <section className="paper-simulator" aria-labelledby="session-sim-title">
      <p className="eyebrow">Trading simulator · session equity path · not an order ticket</p>
      <h2 id="session-sim-title">Session equity trading simulator</h2>
      <p>
        This trading simulator projects a multi-trade equity path from starting capital, win rate,
        and average win/loss. It is for studying sequences and drawdowns — not for placing simulated
        share orders. For buy/sell tickets with slippage and CSV export, use the{' '}
        <Link href="/tools/day-trading-simulator/">day trading simulator</Link>.
      </p>
      <div className="sim-banner" role="note">
        <strong>Educational model.</strong> Outcomes are drawn from your win-rate assumption with a
        seeded RNG. They are not market data and not a forecast.
      </div>
      <div className="calc-grid">
        <div className="calc-form">
          <div className="calc-field">
            <label htmlFor="se-start">Starting capital</label>
            <input id="se-start" value={fields.starting} onChange={(e) => update('starting', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="se-trades">Number of trades</label>
            <input id="se-trades" value={fields.trades} onChange={(e) => update('trades', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="se-wr">Win rate (%)</label>
            <input id="se-wr" value={fields.winRate} onChange={(e) => update('winRate', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="se-aw">Average win ($)</label>
            <input id="se-aw" value={fields.avgWin} onChange={(e) => update('avgWin', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="se-al">Average loss ($)</label>
            <input id="se-al" value={fields.avgLoss} onChange={(e) => update('avgLoss', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="se-seed">Seed</label>
            <input id="se-seed" value={fields.seed} onChange={(e) => update('seed', e.target.value)} />
          </div>
          <div className="calc-actions">
            <button className="btn primary small" type="button" onClick={() => setRunId((n) => n + 1)}>
              Resample path
            </button>
          </div>
        </div>
        <div className="calc-results" aria-live="polite">
          <h3>Path summary</h3>
          {!result.ok ? (
            result.errors.map((e) => <p className="calc-error" key={e}>{e}</p>)
          ) : (
            <>
              <div className="calc-metric primary"><span>Ending equity</span><strong>{usd.format(result.ending)}</strong></div>
              <div className="calc-metric"><span>Net</span><strong>{usd.format(result.net)}</strong></div>
              <div className="calc-metric"><span>Wins / losses</span><strong>{result.wins} / {result.losses}</strong></div>
              <div className="calc-metric"><span>Max drawdown</span><strong>{pct.format(result.maxDd)}%</strong></div>
            </>
          )}
        </div>
      </div>
      {result.ok ? (
        <div className="sim-table-wrap">
          <h3>Trade-by-trade path</h3>
          <table className="sim-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Outcome</th>
                <th>P&amp;L</th>
                <th>Equity</th>
              </tr>
            </thead>
            <tbody>
              {result.path.map((row) => (
                <tr key={row.n}>
                  <td>{row.n}</td>
                  <td>{row.outcome}</td>
                  <td>{usd.format(row.pnl)}</td>
                  <td>{usd.format(row.equity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      <p className="journal-note">Broader trading-simulator intent: sequence risk, not ticket mechanics.</p>
    </section>
  );
}
