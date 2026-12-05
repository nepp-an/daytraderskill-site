'use client';

import { useMemo, useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const pct = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

function parseNumber(value: string) {
  const cleaned = value.replace(/[$,%\s]/g, '');
  if (cleaned === '') return Number.NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

type Fields = { wins: string; losses: string; avgWin: string; avgLoss: string };

export function WinRateCalculator() {
  const [fields, setFields] = useState<Fields>({ wins: '', losses: '', avgWin: '', avgLoss: '' });
  const [show, setShow] = useState(false);

  const result = useMemo(() => {
    const wins = parseNumber(fields.wins);
    const losses = parseNumber(fields.losses);
    const avgWin = parseNumber(fields.avgWin);
    const avgLoss = parseNumber(fields.avgLoss);
    const errors: string[] = [];
    if (!Number.isFinite(wins) || wins < 0 || !Number.isInteger(wins)) errors.push('Wins must be a whole number ≥ 0.');
    if (!Number.isFinite(losses) || losses < 0 || !Number.isInteger(losses)) errors.push('Losses must be a whole number ≥ 0.');
    if (Number.isFinite(wins) && Number.isFinite(losses) && wins + losses <= 0) errors.push('Enter at least one closed trade.');
    if (!Number.isFinite(avgWin) || avgWin < 0) errors.push('Average win must be ≥ 0.');
    if (!Number.isFinite(avgLoss) || avgLoss < 0) errors.push('Average loss must be ≥ 0 (enter the loss as a positive amount).');
    if (errors.length) return { ok: false as const, errors };
    const total = wins + losses;
    const winRate = (wins / total) * 100;
    const expectancy = (wins / total) * avgWin - (losses / total) * avgLoss;
    const payoff = avgLoss > 0 ? avgWin / avgLoss : Number.NaN;
    const beWinRate = avgWin + avgLoss > 0 ? (avgLoss / (avgWin + avgLoss)) * 100 : Number.NaN;
    const net = wins * avgWin - losses * avgLoss;
    return { ok: true as const, errors: [] as string[], total, winRate, expectancy, payoff, beWinRate, net };
  }, [fields]);

  function update(key: keyof Fields, value: string) {
    setFields((c) => ({ ...c, [key]: value }));
    setShow(false);
  }

  return (
    <div className="calc-shell">
      <div className="formula-strip">
        Win rate = wins ÷ (wins + losses) &nbsp;·&nbsp; Expectancy = (win% × avg win) − (loss% × avg loss)
      </div>
      <div className="calc-grid">
        <div className="calc-form">
          <div className="calc-field">
            <label htmlFor="wr-wins">Winning trades</label>
            <input id="wr-wins" type="text" inputMode="numeric" autoComplete="off" value={fields.wins} onChange={(e) => update('wins', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="wr-losses">Losing trades</label>
            <input id="wr-losses" type="text" inputMode="numeric" autoComplete="off" value={fields.losses} onChange={(e) => update('losses', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="wr-avg-win">Average win (USD)</label>
            <input id="wr-avg-win" type="text" inputMode="decimal" autoComplete="off" value={fields.avgWin} onChange={(e) => update('avgWin', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="wr-avg-loss">Average loss (USD, positive)</label>
            <input id="wr-avg-loss" type="text" inputMode="decimal" autoComplete="off" value={fields.avgLoss} onChange={(e) => update('avgLoss', e.target.value)} />
          </div>
          <div className="calc-actions">
            <button className="btn primary small" type="button" onClick={() => setShow(true)}>Calculate win rate</button>
            <button className="btn small ghost" type="button" onClick={() => { setFields({ wins: '40', losses: '60', avgWin: '150', avgLoss: '80' }); setShow(true); }}>Load example</button>
          </div>
        </div>
        <div className="calc-results" aria-live="polite">
          <h3>Result</h3>
          {!result.ok ? (
            <>
              <p className="calc-empty">Enter wins, losses, and average sizes, then calculate.</p>
              {show ? result.errors.map((e) => <p className="calc-error" key={e}>{e}</p>) : null}
            </>
          ) : (
            <>
              <div className="calc-metric primary"><span>Win rate</span><strong>{pct.format(result.winRate)}%</strong></div>
              <div className="calc-metric"><span>Trades counted</span><strong>{num.format(result.total)}</strong></div>
              <div className="calc-metric"><span>Expectancy / trade</span><strong>{usd.format(result.expectancy)}</strong></div>
              <div className="calc-metric"><span>Avg win ÷ avg loss</span><strong>{Number.isFinite(result.payoff) ? num.format(result.payoff) : '—'}</strong></div>
              <div className="calc-metric"><span>Break-even win rate</span><strong>{Number.isFinite(result.beWinRate) ? `${pct.format(result.beWinRate)}%` : '—'}</strong></div>
              <div className="calc-metric"><span>Sample net P&amp;L</span><strong>{usd.format(result.net)}</strong></div>
              <p className="calc-hint">Past sample arithmetic is not a forecast. Fees and slippage are not included unless you folded them into the averages.</p>
            </>
          )}
        </div>
      </div>
      <p className="journal-note">Educational calculator. Not a promise of future results.</p>
    </div>
  );
}
