'use client';

import { useMemo, useState } from 'react';

const pct = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });

function parseNumber(value: string) {
  const cleaned = value.replace(/[$,%\s]/g, '');
  if (cleaned === '') return Number.NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

/** Approximate risk of ruin for a discrete edge/unit-risk model (educational). */
function riskOfRuin(winProb: number, payoff: number, units: number): number {
  if (units <= 0) return 1;
  if (winProb <= 0) return 1;
  if (winProb >= 1) return 0;
  if (payoff <= 0) return 1;
  const q = 1 - winProb;
  const a = q / winProb;
  // When edge is zero / negative with equal payoff special-cases
  if (Math.abs(payoff - 1) < 1e-9) {
    if (Math.abs(winProb - 0.5) < 1e-9) return 1;
    if (winProb > 0.5) return Math.pow(a, units);
    return 1;
  }
  // Generalisation using edge factor for asymmetric payoff (approx)
  const edgeFactor = (winProb * payoff) / ((1 - winProb) * 1);
  if (edgeFactor <= 1) {
    // No positive edge → treat as certain ruin over infinite horizon for finite capital
    return 1;
  }
  const r = 1 / edgeFactor;
  return Math.pow(r, units);
}

type Fields = { winRate: string; avgWin: string; avgLoss: string; riskUnits: string };

export function RiskOfRuinCalculator() {
  const [fields, setFields] = useState<Fields>({ winRate: '', avgWin: '', avgLoss: '', riskUnits: '' });
  const [show, setShow] = useState(false);

  const result = useMemo(() => {
    const winRatePct = parseNumber(fields.winRate);
    const avgWin = parseNumber(fields.avgWin);
    const avgLoss = parseNumber(fields.avgLoss);
    const units = parseNumber(fields.riskUnits);
    const errors: string[] = [];
    if (!Number.isFinite(winRatePct) || winRatePct <= 0 || winRatePct >= 100) errors.push('Win rate must be between 0 and 100 (exclusive).');
    if (!Number.isFinite(avgWin) || avgWin <= 0) errors.push('Average win must be greater than zero.');
    if (!Number.isFinite(avgLoss) || avgLoss <= 0) errors.push('Average loss must be greater than zero.');
    if (!Number.isFinite(units) || units <= 0 || !Number.isInteger(units)) errors.push('Risk units (account ÷ risk per trade) must be a whole number ≥ 1.');
    if (errors.length) return { ok: false as const, errors };
    const p = winRatePct / 100;
    const payoff = avgWin / avgLoss;
    const expectancyR = p * payoff - (1 - p);
    const ruin = riskOfRuin(p, payoff, units);
    return { ok: true as const, errors: [] as string[], p, payoff, expectancyR, ruin, units };
  }, [fields]);

  function update(key: keyof Fields, value: string) {
    setFields((c) => ({ ...c, [key]: value }));
    setShow(false);
  }

  return (
    <div className="calc-shell">
      <div className="formula-strip">
        Educational risk-of-ruin estimate from win probability, payoff ratio, and how many equal risk units the account holds.
      </div>
      <div className="calc-grid">
        <div className="calc-form">
          <div className="calc-field">
            <label htmlFor="ror-win">Win rate (%)</label>
            <input id="ror-win" type="text" inputMode="decimal" autoComplete="off" value={fields.winRate} onChange={(e) => update('winRate', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="ror-avg-win">Average win (R or $)</label>
            <input id="ror-avg-win" type="text" inputMode="decimal" autoComplete="off" value={fields.avgWin} onChange={(e) => update('avgWin', e.target.value)} />
            <p className="calc-hint">Use the same unit as average loss (dollars or R-multiples).</p>
          </div>
          <div className="calc-field">
            <label htmlFor="ror-avg-loss">Average loss (same unit)</label>
            <input id="ror-avg-loss" type="text" inputMode="decimal" autoComplete="off" value={fields.avgLoss} onChange={(e) => update('avgLoss', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="ror-units">Risk units in the account</label>
            <input id="ror-units" type="text" inputMode="numeric" autoComplete="off" value={fields.riskUnits} onChange={(e) => update('riskUnits', e.target.value)} />
            <p className="calc-hint">Example: $10,000 account risking $100 per trade → 100 units.</p>
          </div>
          <div className="calc-actions">
            <button className="btn primary small" type="button" onClick={() => setShow(true)}>Estimate risk of ruin</button>
            <button className="btn small ghost" type="button" onClick={() => { setFields({ winRate: '45', avgWin: '2', avgLoss: '1', riskUnits: '50' }); setShow(true); }}>Load example</button>
          </div>
        </div>
        <div className="calc-results" aria-live="polite">
          <h3>Result</h3>
          {!result.ok ? (
            <>
              <p className="calc-empty">Enter win rate, average win/loss, and risk units.</p>
              {show ? result.errors.map((e) => <p className="calc-error" key={e}>{e}</p>) : null}
            </>
          ) : (
            <>
              <div className="calc-metric primary"><span>Approx. risk of ruin</span><strong>{pct.format(result.ruin * 100)}%</strong></div>
              <div className="calc-metric"><span>Payoff (win÷loss)</span><strong>{num.format(result.payoff)}</strong></div>
              <div className="calc-metric"><span>Expectancy (R)</span><strong>{num.format(result.expectancyR)}</strong></div>
              <div className="calc-metric"><span>Risk units</span><strong>{result.units}</strong></div>
              <p className="calc-hint">
                Simplified model for education. It assumes independent trades, fixed size, no fees, no
                correlation, and no changing edge. A high figure is a warning to rethink size — not a
                precision forecast.
              </p>
            </>
          )}
        </div>
      </div>
      <p className="journal-note">Not financial advice. Models can be wrong; live markets are messier.</p>
    </div>
  );
}
