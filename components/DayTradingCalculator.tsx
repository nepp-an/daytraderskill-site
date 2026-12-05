'use client';

import Link from 'next/link';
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

type Fields = {
  account: string;
  riskPct: string;
  entry: string;
  stop: string;
  target: string;
  sharesOverride: string;
};

export function DayTradingCalculator() {
  const [fields, setFields] = useState<Fields>({
    account: '',
    riskPct: '1',
    entry: '',
    stop: '',
    target: '',
    sharesOverride: '',
  });
  const [show, setShow] = useState(false);

  const result = useMemo(() => {
    const account = parseNumber(fields.account);
    const riskPct = parseNumber(fields.riskPct);
    const entry = parseNumber(fields.entry);
    const stop = parseNumber(fields.stop);
    const target = parseNumber(fields.target);
    const override = fields.sharesOverride.trim() === '' ? Number.NaN : parseNumber(fields.sharesOverride);
    const errors: string[] = [];
    if (!Number.isFinite(account) || account <= 0) errors.push('Enter an account size greater than zero.');
    if (!Number.isFinite(riskPct) || riskPct <= 0 || riskPct > 100) errors.push('Risk % must be between 0 and 100.');
    if (!Number.isFinite(entry) || entry <= 0) errors.push('Enter an entry greater than zero.');
    if (!Number.isFinite(stop) || stop <= 0) errors.push('Enter a stop price greater than zero.');
    if (!Number.isFinite(target) || target <= 0) errors.push('Enter a target greater than zero.');
    if (Number.isFinite(entry) && Number.isFinite(stop) && stop >= entry) errors.push('For this long day-trade example, stop must be below entry.');
    if (Number.isFinite(entry) && Number.isFinite(target) && target <= entry) errors.push('For this long day-trade example, target must be above entry.');
    if (fields.sharesOverride.trim() !== '' && (!Number.isFinite(override) || override <= 0)) errors.push('Optional share override must be greater than zero.');
    if (errors.length) return { ok: false as const, errors };

    const riskBudget = account * (riskPct / 100);
    const stopDist = entry - stop;
    const rewardDist = target - entry;
    const suggested = Math.floor(riskBudget / stopDist);
    const shares = Number.isFinite(override) ? Math.floor(override) : suggested;
    const riskAtStop = shares * stopDist;
    const rewardAtTarget = shares * rewardDist;
    const rr = rewardDist / stopDist;
    const positionValue = shares * entry;
    const beHit = (1 / (1 + rr)) * 100;

    return {
      ok: true as const,
      errors: [] as string[],
      riskBudget,
      stopDist,
      rewardDist,
      suggested,
      shares,
      riskAtStop,
      rewardAtTarget,
      rr,
      positionValue,
      beHit,
    };
  }, [fields]);

  function update(key: keyof Fields, value: string) {
    setFields((c) => ({ ...c, [key]: value }));
    setShow(false);
  }

  return (
    <div className="calc-shell">
      <div className="formula-strip">
        Day trading calculator: size from risk, then check R:R, planned loss, and planned gain for one long example.
      </div>
      <div className="calc-grid">
        <div className="calc-form">
          <div className="calc-field">
            <label htmlFor="dtc-account">Paper account (USD)</label>
            <input id="dtc-account" type="text" inputMode="decimal" autoComplete="off" value={fields.account} onChange={(e) => update('account', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="dtc-risk">Risk per trade (%)</label>
            <input id="dtc-risk" type="text" inputMode="decimal" autoComplete="off" value={fields.riskPct} onChange={(e) => update('riskPct', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="dtc-entry">Entry</label>
            <input id="dtc-entry" type="text" inputMode="decimal" autoComplete="off" value={fields.entry} onChange={(e) => update('entry', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="dtc-stop">Stop</label>
            <input id="dtc-stop" type="text" inputMode="decimal" autoComplete="off" value={fields.stop} onChange={(e) => update('stop', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="dtc-target">Target</label>
            <input id="dtc-target" type="text" inputMode="decimal" autoComplete="off" value={fields.target} onChange={(e) => update('target', e.target.value)} />
          </div>
          <div className="calc-field">
            <label htmlFor="dtc-shares">Share override (optional)</label>
            <input id="dtc-shares" type="text" inputMode="numeric" autoComplete="off" value={fields.sharesOverride} onChange={(e) => update('sharesOverride', e.target.value)} />
          </div>
          <div className="calc-actions">
            <button className="btn primary small" type="button" onClick={() => setShow(true)}>Run day trading calculator</button>
            <button className="btn small ghost" type="button" onClick={() => { setFields({ account: '10000', riskPct: '1', entry: '50', stop: '48', target: '54', sharesOverride: '' }); setShow(true); }}>Load example</button>
          </div>
        </div>
        <div className="calc-results" aria-live="polite">
          <h3>Plan snapshot</h3>
          {!result.ok ? (
            <>
              <p className="calc-empty">Fill account, risk %, entry, stop, and target.</p>
              {show ? result.errors.map((e) => <p className="calc-error" key={e}>{e}</p>) : null}
            </>
          ) : (
            <>
              <div className="calc-metric primary"><span>Shares in plan</span><strong>{num.format(result.shares)}</strong></div>
              <div className="calc-metric"><span>Suggested from risk</span><strong>{num.format(result.suggested)}</strong></div>
              <div className="calc-metric"><span>Risk at stop</span><strong>{usd.format(result.riskAtStop)}</strong></div>
              <div className="calc-metric"><span>Gain at target</span><strong>{usd.format(result.rewardAtTarget)}</strong></div>
              <div className="calc-metric"><span>R:R</span><strong>{num.format(result.rr)} : 1</strong></div>
              <div className="calc-metric"><span>Break-even hit rate*</span><strong>{pct.format(result.beHit)}%</strong></div>
              <div className="calc-metric"><span>Position value</span><strong>{usd.format(result.positionValue)}</strong></div>
              <p className="calc-hint">
                *Before fees and slippage. Prefer the dedicated{' '}
                <Link href="/tools/position-size-calculator/">position size</Link> and{' '}
                <Link href="/tools/risk-reward-calculator/">risk/reward</Link> tools for single-purpose
                checks; rehearse fills in the{' '}
                <Link href="/tools/day-trading-simulator/">day trading simulator</Link>.
              </p>
            </>
          )}
        </div>
      </div>
      <p className="journal-note">Combined planning arithmetic for education. Not a signal or broker ticket.</p>
    </div>
  );
}
