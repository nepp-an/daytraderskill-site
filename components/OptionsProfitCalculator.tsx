'use client';

import { useMemo, useState } from 'react';
import {
  buildExpiryTable,
  calculateOptionsPosition,
  parseNumericInput,
  type OptionPosition,
  type OptionType,
} from '@/lib/options-calculator';

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const pct = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
});

function formatSignedUsd(value: number): string {
  if (Math.abs(value) < 1e-9) return '$0.00';
  return value > 0 ? `+${usd.format(value)}` : `-${usd.format(Math.abs(value))}`;
}

type FormFields = {
  optionType: OptionType;
  position: OptionPosition;
  strike: string;
  premium: string;
  contracts: string;
  expiryPrice: string;
};

const DEFAULT_FIELDS: FormFields = {
  optionType: 'call',
  position: 'long',
  strike: '100',
  premium: '3.00',
  contracts: '1',
  expiryPrice: '110',
};

export function OptionsProfitCalculator() {
  const [fields, setFields] = useState<FormFields>(DEFAULT_FIELDS);

  const calc = useMemo(
    () =>
      calculateOptionsPosition({
        optionType: fields.optionType,
        position: fields.position,
        strike: parseNumericInput(fields.strike),
        premium: parseNumericInput(fields.premium),
        contracts: parseNumericInput(fields.contracts),
        expiryPrice: parseNumericInput(fields.expiryPrice),
      }),
    [fields],
  );

  const tableRows = useMemo(() => (calc.ok ? buildExpiryTable(calc) : []), [calc]);

  function update<K extends keyof FormFields>(key: K, value: FormFields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="calc-shell" id="options-calculator">
      <div className="formula-strip">
        {fields.optionType === 'call'
          ? fields.position === 'long'
            ? 'Long call P/L = (max(0, S − K) − premium) × 100 × contracts · Breakeven = K + premium'
            : 'Short call P/L = (premium − max(0, S − K)) × 100 × contracts · Max loss = Unlimited'
          : fields.position === 'long'
            ? 'Long put P/L = (max(0, K − S) − premium) × 100 × contracts · Breakeven = K − premium'
            : 'Short put P/L = (premium − max(0, K − S)) × 100 × contracts · Breakeven = K − premium'}
      </div>

      <div className="calc-grid">
        <div className="calc-form">
          <div className="opt-toggle-row">
            <div className="calc-field">
              <span className="opt-field-label" id="opt-type-label">
                Option type
              </span>
              <div className="opt-toggle" role="group" aria-labelledby="opt-type-label">
                <button
                  type="button"
                  className={fields.optionType === 'call' ? 'opt-toggle-btn active' : 'opt-toggle-btn'}
                  aria-pressed={fields.optionType === 'call'}
                  onClick={() => update('optionType', 'call')}
                >
                  Call
                </button>
                <button
                  type="button"
                  className={fields.optionType === 'put' ? 'opt-toggle-btn active' : 'opt-toggle-btn'}
                  aria-pressed={fields.optionType === 'put'}
                  onClick={() => update('optionType', 'put')}
                >
                  Put
                </button>
              </div>
            </div>

            <div className="calc-field">
              <span className="opt-field-label" id="opt-pos-label">
                Position
              </span>
              <div className="opt-toggle" role="group" aria-labelledby="opt-pos-label">
                <button
                  type="button"
                  className={fields.position === 'long' ? 'opt-toggle-btn active' : 'opt-toggle-btn'}
                  aria-pressed={fields.position === 'long'}
                  onClick={() => update('position', 'long')}
                >
                  Long (Buy)
                </button>
                <button
                  type="button"
                  className={fields.position === 'short' ? 'opt-toggle-btn active' : 'opt-toggle-btn'}
                  aria-pressed={fields.position === 'short'}
                  onClick={() => update('position', 'short')}
                >
                  Short (Sell)
                </button>
              </div>
            </div>
          </div>

          <div className="opt-input-pair">
            <div className="calc-field">
              <label htmlFor="opt-strike">Strike price (K)</label>
              <input
                id="opt-strike"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={fields.strike}
                onChange={(e) => update('strike', e.target.value)}
              />
            </div>

            <div className="calc-field">
              <label htmlFor="opt-premium">Premium / share ($)</label>
              <input
                id="opt-premium"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={fields.premium}
                onChange={(e) => update('premium', e.target.value)}
              />
            </div>
          </div>

          <div className="opt-input-pair">
            <div className="calc-field">
              <label htmlFor="opt-contracts">Contracts (100 sh)</label>
              <input
                id="opt-contracts"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={fields.contracts}
                onChange={(e) => update('contracts', e.target.value)}
              />
            </div>

            <div className="calc-field">
              <label htmlFor="opt-expiry">Price at expiry (S)</label>
              <input
                id="opt-expiry"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={fields.expiryPrice}
                onChange={(e) => update('expiryPrice', e.target.value)}
              />
            </div>
          </div>

          <div className="calc-actions">
            <button
              className="btn small ghost"
              type="button"
              onClick={() => setFields(DEFAULT_FIELDS)}
            >
              Long Call ($100)
            </button>
            <button
              className="btn small ghost"
              type="button"
              onClick={() =>
                setFields({
                  optionType: 'put',
                  position: 'long',
                  strike: '100',
                  premium: '2.50',
                  contracts: '1',
                  expiryPrice: '90',
                })
              }
            >
              Long Put ($100)
            </button>
            <button
              className="btn small ghost"
              type="button"
              onClick={() =>
                setFields({
                  optionType: 'put',
                  position: 'short',
                  strike: '50',
                  premium: '1.20',
                  contracts: '1',
                  expiryPrice: '48',
                })
              }
            >
              Short Put ($50)
            </button>
          </div>
        </div>

        <div className="calc-results" aria-live="polite">
          <h3>Expiry payoff summary</h3>
          {!calc.ok ? (
            <>
              <p className="calc-empty">Enter valid contract numbers to see expiry P/L.</p>
              {calc.errors.map((err) => (
                <p className="calc-error" key={err}>
                  {err}
                </p>
              ))}
            </>
          ) : (
            <>
              <div className="calc-metric primary">
                <span>P/L at {usd.format(calc.expiryPrice)}</span>
                <strong
                  data-testid="opt-pnl"
                  className={
                    calc.pnlAtExpiry > 0
                      ? 'opt-pnl-pos'
                      : calc.pnlAtExpiry < 0
                        ? 'opt-pnl-neg'
                        : undefined
                  }
                >
                  {formatSignedUsd(calc.pnlAtExpiry)}
                  {calc.returnPct !== null ? (
                    <small className="opt-return-note">
                      {' '}
                      ({calc.returnPct >= 0 ? '+' : ''}
                      {pct.format(calc.returnPct)}%)
                    </small>
                  ) : null}
                </strong>
              </div>
              <div className="calc-metric">
                <span>Breakeven at expiry</span>
                <strong data-testid="opt-breakeven">
                  {calc.breakeven !== null ? usd.format(calc.breakeven) : 'None (< $0)'}
                </strong>
              </div>
              <div className="calc-metric">
                <span>Max profit</span>
                <strong data-testid="opt-max-profit">
                  {calc.maxProfit === null ? 'Unlimited' : usd.format(calc.maxProfit)}
                </strong>
              </div>
              <div className="calc-metric">
                <span>Max loss</span>
                <strong data-testid="opt-max-loss">
                  {calc.maxLoss === null ? 'Unlimited' : usd.format(calc.maxLoss)}
                </strong>
              </div>
              <div className="calc-metric">
                <span>
                  {calc.position === 'long' ? 'Total cost (debit)' : 'Total credit received'}
                </span>
                <strong data-testid="opt-total-premium">{usd.format(calc.totalPremium)}</strong>
              </div>
              <p className="calc-hint">
                Expiration arithmetic before commissions, assignment fees, dividends, and early
                exercise.
              </p>
            </>
          )}
        </div>
      </div>

      {calc.ok && tableRows.length > 0 ? (
        <div className="opt-table-section">
          <h3 className="opt-table-title">Price at expiry → P/L table</h3>
          <div className="table-wrap">
            <table className="data opt-table">
              <thead>
                <tr>
                  <th>Expiry price</th>
                  <th>Intrinsic / sh</th>
                  <th>P/L ($)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr
                    key={row.price}
                    className={
                      row.isSelectedExpiry
                        ? 'opt-row-selected'
                        : row.isBreakeven
                          ? 'opt-row-breakeven'
                          : undefined
                    }
                  >
                    <td>
                      {usd.format(row.price)}
                      {row.isSelectedExpiry ? ' ★' : ''}
                    </td>
                    <td>{usd.format(row.intrinsicPerShare)}</td>
                    <td
                      className={
                        row.pnl > 0 ? 'opt-pnl-pos' : row.pnl < 0 ? 'opt-pnl-neg' : undefined
                      }
                    >
                      {formatSignedUsd(row.pnl)}
                    </td>
                    <td>
                      <span className={`opt-badge opt-badge-${row.status.toLowerCase()}`}>
                        {row.isBreakeven ? 'BE' : row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <p className="journal-note">
        Educational tool only. Not financial advice. Paper trading is the default practice mode on
        this site.
      </p>
    </div>
  );
}
