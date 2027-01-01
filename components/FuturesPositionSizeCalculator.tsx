'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  calculateFuturesPositionSize,
  CME_PRESET_LIST,
  FUTURES_CONTRACTS,
  type FuturesContractCode,
  type RiskInputMode,
  type StopInputMode,
  type TradeDirection,
} from '@/lib/futures-calculator';

const STORAGE_KEY = 'dts_futures_pos_calc_v1';

interface SavedFuturesState {
  contractCode: FuturesContractCode;
  customTickSize: string;
  customTickValue: string;
  direction: TradeDirection;
  stopMode: StopInputMode;
  entryPrice: string;
  stopPrice: string;
  stopTicks: string;
  accountBalance: string;
  riskMode: RiskInputMode;
  riskPercent: string;
  riskDollars: string;
  roundTripFee: string;
  slippageTicks: string;
  propDrawdownEnabled: boolean;
  remainingDrawdown: string;
}

const DEFAULT_STATE: SavedFuturesState = {
  contractCode: 'ES',
  customTickSize: '0.25',
  customTickValue: '5.00',
  direction: 'long',
  stopMode: 'price',
  entryPrice: '6000.00',
  stopPrice: '5992.00',
  stopTicks: '32',
  accountBalance: '50000',
  riskMode: 'percent',
  riskPercent: '1',
  riskDollars: '500',
  roundTripFee: '4.50',
  slippageTicks: '1',
  propDrawdownEnabled: false,
  remainingDrawdown: '650',
};

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatPrice(val: number, decimals: number): string {
  return val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function FuturesPositionSizeCalculator() {
  const [state, setState] = useState<SavedFuturesState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [shareNote, setShareNote] = useState('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qCode = params.get('c') as FuturesContractCode | null;
      if (qCode && qCode in FUTURES_CONTRACTS) {
        const spec = FUTURES_CONTRACTS[qCode];
        setState((prev) => ({
          ...prev,
          contractCode: qCode,
          direction: params.get('d') === 'short' ? 'short' : 'long',
          stopMode: params.get('sm') === 'ticks' ? 'ticks' : 'price',
          entryPrice: params.get('e') ?? spec.defaultEntry.toFixed(spec.priceDecimals),
          stopPrice: params.get('s') ?? spec.defaultStopLong.toFixed(spec.priceDecimals),
          stopTicks: params.get('t') ?? String(spec.defaultStopTicks),
          accountBalance: params.get('bal') ?? prev.accountBalance,
          riskMode: params.get('rm') === 'dollar' ? 'dollar' : 'percent',
          riskPercent: params.get('rp') ?? prev.riskPercent,
          riskDollars: params.get('rd') ?? prev.riskDollars,
          roundTripFee: params.get('fee') ?? spec.defaultFee.toFixed(2),
          slippageTicks: params.get('sl') ?? prev.slippageTicks,
        }));
      } else {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<SavedFuturesState>;
          if (parsed && typeof parsed === 'object') {
            setState((prev) => ({ ...prev, ...parsed }));
          }
        }
      }
    } catch {
      // Ignore storage or query errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const result = useMemo(
    () =>
      calculateFuturesPositionSize({
        contractCode: state.contractCode,
        customTickSize: Number(state.customTickSize),
        customTickValue: Number(state.customTickValue),
        direction: state.direction,
        stopMode: state.stopMode,
        entryPrice: state.entryPrice.trim() === '' ? undefined : Number(state.entryPrice),
        stopPrice: Number(state.stopPrice),
        stopTicks: Number(state.stopTicks),
        accountBalance: Number(state.accountBalance),
        riskMode: state.riskMode,
        riskPercent: Number(state.riskPercent),
        riskDollars: Number(state.riskDollars),
        roundTripFee: Number(state.roundTripFee || '0'),
        slippageTicks: Number(state.slippageTicks || '0'),
        propDrawdownEnabled: state.propDrawdownEnabled,
        remainingDrawdown: Number(state.remainingDrawdown),
      }),
    [state],
  );

  function selectPreset(code: FuturesContractCode) {
    const spec = FUTURES_CONTRACTS[code];
    setState((prev) => ({
      ...prev,
      contractCode: code,
      entryPrice: spec.defaultEntry.toFixed(spec.priceDecimals),
      stopPrice:
        prev.direction === 'long'
          ? spec.defaultStopLong.toFixed(spec.priceDecimals)
          : spec.defaultStopShort.toFixed(spec.priceDecimals),
      stopTicks: String(spec.defaultStopTicks),
      roundTripFee: spec.defaultFee.toFixed(2),
    }));
    setShareNote('');
  }

  function handleDirectionChange(dir: TradeDirection) {
    setState((prev) => {
      const entry = Number(prev.entryPrice);
      const stop = Number(prev.stopPrice);
      if (Number.isFinite(entry) && Number.isFinite(stop) && entry > 0 && stop > 0) {
        const dist = Math.abs(entry - stop);
        if (dist > 0) {
          const dec = FUTURES_CONTRACTS[prev.contractCode].priceDecimals;
          const nextStop = dir === 'long' ? Math.max(0.01, entry - dist) : entry + dist;
          return { ...prev, direction: dir, stopPrice: nextStop.toFixed(dec) };
        }
      }
      return { ...prev, direction: dir };
    });
  }

  function handleReset() {
    setState(DEFAULT_STATE);
    setShareNote('Reset to default ES paper example.');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  function buildShareUrl(): string {
    const params = new URLSearchParams({
      c: state.contractCode,
      d: state.direction,
      sm: state.stopMode,
      e: state.entryPrice,
      s: state.stopPrice,
      t: state.stopTicks,
      bal: state.accountBalance,
      rm: state.riskMode,
      rp: state.riskPercent,
      rd: state.riskDollars,
      fee: state.roundTripFee,
      sl: state.slippageTicks,
    });
    return `https://daytraderskill.com/tools/futures-position-size-calculator/?${params.toString()}`;
  }

  async function handleCopyLink() {
    const url = buildShareUrl();
    const summary = result.ok
      ? `${result.contract.code} ${state.direction.toUpperCase()} — ${result.maxContracts} contract(s), ${result.stopDistanceTicks.toFixed(0)} ticks stop, ${usd.format(result.actualDollarRisk)} total risk: ${url}`
      : url;
    try {
      await navigator.clipboard.writeText(summary);
      setShareNote('Copied share link + sizing summary to clipboard.');
    } catch {
      setShareNote(`Share link: ${url}`);
    }
  }

  function handleDownloadCard() {
    if (!result.ok) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, '#0b131b');
    grad.addColorStop(1, '#0e1d27');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 630);

    ctx.strokeStyle = '#294055';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, 1144, 574);

    ctx.fillStyle = '#59d39a';
    ctx.font = '700 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('DAYTRADERSKILL · FUTURES POSITION SIZE CARD', 68, 86);

    ctx.fillStyle = '#e9f0f7';
    ctx.font = '800 46px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `${result.contract.code} (${result.contract.name}) · ${state.direction.toUpperCase()}`,
      68,
      150,
    );

    const cards = [
      { label: 'MAX WHOLE CONTRACTS', value: `${result.maxContracts} ct${result.maxContracts === 1 ? '' : 's'}`, color: '#59d39a' },
      { label: 'ACTUAL DOLLAR RISK', value: usd.format(result.actualDollarRisk), color: '#e9f0f7' },
      { label: 'RISK PER CONTRACT', value: usd.format(result.totalRiskPerContract), color: '#8ab8ff' },
      { label: 'STOP DISTANCE', value: `${result.stopDistanceTicks.toFixed(1)} ticks`, color: '#e5bd6b' },
    ];

    cards.forEach((item, idx) => {
      const x = 68 + idx * 270;
      ctx.fillStyle = '#0d1822';
      ctx.fillRect(x, 200, 250, 140);
      ctx.strokeStyle = '#294055';
      ctx.strokeRect(x, 200, 250, 140);
      ctx.fillStyle = '#9bafc4';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.fillText(item.label, x + 18, 238);
      ctx.fillStyle = item.color;
      ctx.font = '800 34px system-ui, sans-serif';
      ctx.fillText(item.value, x + 18, 302);
    });

    ctx.fillStyle = '#9bafc4';
    ctx.font = '500 22px system-ui, sans-serif';
    ctx.fillText(
      `Tick Size: ${result.tickSize} · Tick Value: ${usd.format(result.tickValue)} · Point Value: ${usd.format(result.pointValue)} · Fees: ${usd.format(result.feePerContract)}/ct · Slippage: ${state.slippageTicks} tick(s)`,
      68,
      405,
    );
    if (result.pairComparison) {
      ctx.fillStyle = '#dbeaff';
      ctx.fillText(
        `Paired Alternative (${result.pairComparison.code}): ${result.pairComparison.maxContracts} contract(s) · ${usd.format(result.pairComparison.actualDollarRisk)} risk`,
        68,
        448,
      );
    }

    ctx.fillStyle = '#8ab8ff';
    ctx.font = '700 24px system-ui, sans-serif';
    ctx.fillText('daytraderskill.com/tools/futures-position-size-calculator/', 68, 535);
    ctx.fillStyle = '#9bafc4';
    ctx.font = '500 17px system-ui, sans-serif';
    ctx.fillText('Educational paper-planning tool · Not financial advice', 68, 568);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `futures-size-${result.contract.code.toLowerCase()}-${result.maxContracts}ct.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShareNote('Downloaded 1200×630 PNG card (includes daytraderskill.com link).');
  }

  const activeSpec = FUTURES_CONTRACTS[state.contractCode];

  return (
    <section className="fc-shell" aria-label="Futures position size and tick calculator">
      {/* Contract Preset Strip */}
      <div className="fc-preset-bar" role="group" aria-label="CME futures contract presets">
        {[...CME_PRESET_LIST, FUTURES_CONTRACTS.CUSTOM].map((preset) => {
          const active = state.contractCode === preset.code;
          return (
            <button
              key={preset.code}
              type="button"
              className={`fc-preset-btn${active ? ' active' : ''}`}
              onClick={() => selectPreset(preset.code)}
              aria-pressed={active}
            >
              <span className="fc-preset-code">{preset.code === 'CUSTOM' ? 'Custom' : preset.code}</span>
              <span className="fc-preset-sub">
                {preset.code === 'CUSTOM' ? 'Edit ticks' : `$${preset.tickValue}/tick`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Calculator Grid */}
      <div className="fc-grid">
        {/* Left: Inputs */}
        <div className="fc-panel">
          <div className="fc-panel-head">
            <h2>Trade &amp; Risk Inputs</h2>
            <button type="button" className="fc-reset-btn" onClick={handleReset}>
              Reset
            </button>
          </div>

          <div className="fc-toggle-row">
            <div className="fc-seg" role="group" aria-label="Trade direction">
              <button
                type="button"
                className={state.direction === 'long' ? 'active long' : ''}
                onClick={() => handleDirectionChange('long')}
              >
                Long (Buy)
              </button>
              <button
                type="button"
                className={state.direction === 'short' ? 'active short' : ''}
                onClick={() => handleDirectionChange('short')}
              >
                Short (Sell)
              </button>
            </div>

            <div className="fc-seg" role="group" aria-label="Stop input method">
              <button
                type="button"
                className={state.stopMode === 'price' ? 'active' : ''}
                onClick={() => setState((p) => ({ ...p, stopMode: 'price' }))}
              >
                By Price
              </button>
              <button
                type="button"
                className={state.stopMode === 'ticks' ? 'active' : ''}
                onClick={() => setState((p) => ({ ...p, stopMode: 'ticks' }))}
              >
                By Ticks
              </button>
            </div>
          </div>

          {state.contractCode === 'CUSTOM' && (
            <div className="fc-fields-2">
              <label className="fc-field">
                <span>Custom Tick Size (pts)</span>
                <input
                  type="number"
                  step="any"
                  min="0.0001"
                  value={state.customTickSize}
                  onChange={(e) => setState((p) => ({ ...p, customTickSize: e.target.value }))}
                />
              </label>
              <label className="fc-field">
                <span>Custom Tick Value ($)</span>
                <input
                  type="number"
                  step="any"
                  min="0.01"
                  value={state.customTickValue}
                  onChange={(e) => setState((p) => ({ ...p, customTickValue: e.target.value }))}
                />
              </label>
            </div>
          )}

          {state.stopMode === 'price' ? (
            <div className="fc-fields-2">
              <label className="fc-field">
                <span>Entry Price ({activeSpec.code})</span>
                <input
                  type="number"
                  step={activeSpec.tickSize}
                  value={state.entryPrice}
                  onChange={(e) => setState((p) => ({ ...p, entryPrice: e.target.value }))}
                />
              </label>
              <label className="fc-field">
                <span>Stop-Loss Price</span>
                <input
                  type="number"
                  step={activeSpec.tickSize}
                  value={state.stopPrice}
                  onChange={(e) => setState((p) => ({ ...p, stopPrice: e.target.value }))}
                />
              </label>
            </div>
          ) : (
            <div className="fc-fields-2">
              <label className="fc-field">
                <span>Stop Distance (Ticks)</span>
                <input
                  type="number"
                  step="1"
                  min="1"
                  value={state.stopTicks}
                  onChange={(e) => setState((p) => ({ ...p, stopTicks: e.target.value }))}
                />
              </label>
              <label className="fc-field">
                <span>Entry Price (optional, for R targets)</span>
                <input
                  type="number"
                  step={activeSpec.tickSize}
                  value={state.entryPrice}
                  onChange={(e) => setState((p) => ({ ...p, entryPrice: e.target.value }))}
                />
              </label>
            </div>
          )}

          <div className="fc-fields-2">
            <label className="fc-field">
              <span>Account Balance ($)</span>
              <input
                type="number"
                step="100"
                min="1"
                value={state.accountBalance}
                onChange={(e) => setState((p) => ({ ...p, accountBalance: e.target.value }))}
              />
            </label>

            <div className="fc-field">
              <div className="fc-label-inline">
                <span>Risk per Trade</span>
                <div className="fc-mini-toggle">
                  <button
                    type="button"
                    className={state.riskMode === 'percent' ? 'active' : ''}
                    onClick={() => setState((p) => ({ ...p, riskMode: 'percent' }))}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    className={state.riskMode === 'dollar' ? 'active' : ''}
                    onClick={() => setState((p) => ({ ...p, riskMode: 'dollar' }))}
                  >
                    $
                  </button>
                </div>
              </div>
              {state.riskMode === 'percent' ? (
                <input
                  type="number"
                  step="0.25"
                  min="0.05"
                  max="100"
                  aria-label="Risk percent per trade"
                  value={state.riskPercent}
                  onChange={(e) => setState((p) => ({ ...p, riskPercent: e.target.value }))}
                />
              ) : (
                <input
                  type="number"
                  step="25"
                  min="1"
                  aria-label="Fixed dollar risk per trade"
                  value={state.riskDollars}
                  onChange={(e) => setState((p) => ({ ...p, riskDollars: e.target.value }))}
                />
              )}
            </div>
          </div>

          <div className="fc-fields-2">
            <label className="fc-field">
              <span>Round-Trip Fee ($ / contract)</span>
              <input
                type="number"
                step="0.1"
                min="0"
                value={state.roundTripFee}
                onChange={(e) => setState((p) => ({ ...p, roundTripFee: e.target.value }))}
              />
            </label>
            <label className="fc-field">
              <span>Est. Slippage (Ticks / contract)</span>
              <input
                type="number"
                step="0.5"
                min="0"
                value={state.slippageTicks}
                onChange={(e) => setState((p) => ({ ...p, slippageTicks: e.target.value }))}
              />
            </label>
          </div>

          {/* Optional Prop-Firm Remaining Drawdown Constraint */}
          <div className="fc-prop-box">
            <label className="fc-checkbox-row">
              <input
                type="checkbox"
                checked={state.propDrawdownEnabled}
                onChange={(e) =>
                  setState((p) => ({ ...p, propDrawdownEnabled: e.target.checked }))
                }
              />
              <span>Apply Remaining Prop-Firm Drawdown Limit (optional)</span>
            </label>
            {state.propDrawdownEnabled && (
              <div className="fc-prop-input">
                <label className="fc-field">
                  <span>Your Remaining Daily Loss / Trailing Drawdown ($)</span>
                  <input
                    type="number"
                    step="50"
                    min="1"
                    value={state.remainingDrawdown}
                    onChange={(e) =>
                      setState((p) => ({ ...p, remainingDrawdown: e.target.value }))
                    }
                  />
                </label>
                <p className="fc-prop-hint">
                  Caps contracts to the tighter of your account risk budget and the remaining
                  drawdown dollar buffer you enter above.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Results */}
        <div className="fc-panel fc-results-panel">
          <div className="fc-panel-head">
            <h2>
              {activeSpec.code === 'CUSTOM'
                ? 'Custom Contract Sizing'
                : `${activeSpec.code} · ${activeSpec.name}`}
            </h2>
            <span className="fc-spec-pill">
              {result.ok
                ? `Tick ${result.tickSize} = ${usd.format(result.tickValue)} · ${usd.format(result.pointValue)}/pt`
                : 'Check inputs'}
            </span>
          </div>

          {!result.ok ? (
            <div className="fc-error" role="alert">
              {result.error}
            </div>
          ) : (
            <>
              {/* Hero KPIs */}
              <div className="fc-kpi-grid">
                <div className="fc-kpi primary">
                  <span className="fc-kpi-label">Max Whole Contracts</span>
                  <strong className="fc-kpi-val" data-testid="futures-max-contracts">
                    {result.maxContracts}
                  </strong>
                  <span className="fc-kpi-sub">
                    {result.maxContracts === 0
                      ? '1 contract exceeds your risk cap'
                      : result.limitingConstraint === 'drawdown'
                        ? `Capped by drawdown (acct allows ${result.accountRiskContracts})`
                        : `Within ${usd.format(result.effectiveRiskBudget)} budget`}
                  </span>
                </div>

                <div className="fc-kpi">
                  <span className="fc-kpi-label">Actual Total Risk</span>
                  <strong className="fc-kpi-val">{usd.format(result.actualDollarRisk)}</strong>
                  <span className="fc-kpi-sub">
                    {result.actualRiskPercent.toFixed(2)}% of balance · incl. fees &amp; slippage
                  </span>
                </div>

                <div className="fc-kpi">
                  <span className="fc-kpi-label">Risk per Contract</span>
                  <strong className="fc-kpi-val">{usd.format(result.totalRiskPerContract)}</strong>
                  <span className="fc-kpi-sub">
                    Stop {usd.format(result.priceRiskPerContract)} + Slip{' '}
                    {usd.format(result.slippageCostPerContract)} + Fee{' '}
                    {usd.format(result.feePerContract)}
                  </span>
                </div>

                <div className="fc-kpi">
                  <span className="fc-kpi-label">Stop Distance</span>
                  <strong className="fc-kpi-val">
                    {result.stopDistanceTicks.toFixed(1).replace(/\.0$/, '')} ticks
                  </strong>
                  <span className="fc-kpi-sub">
                    {result.stopDistancePoints.toFixed(activeSpec.priceDecimals)} pts
                    {result.derivedStopPrice !== null
                      ? ` · Stop ${formatPrice(result.derivedStopPrice, activeSpec.priceDecimals)}`
                      : ''}
                  </span>
                </div>
              </div>

              {/* Standard vs Micro Comparison */}
              {result.pairComparison && (
                <div className="fc-compare-card">
                  <div className="fc-compare-head">
                    <h3>
                      Standard vs. Micro Comparison ({result.contract.code} vs.{' '}
                      {result.pairComparison.code})
                    </h3>
                    <button
                      type="button"
                      className="fc-switch-btn"
                      onClick={() => selectPreset(result.pairComparison!.code)}
                    >
                      Switch to {result.pairComparison.code}
                    </button>
                  </div>
                  <div className="fc-compare-cols">
                    <div className="fc-compare-col current">
                      <span className="fc-compare-tag">Selected: {result.contract.code}</span>
                      <strong>
                        {result.maxContracts} contract{result.maxContracts === 1 ? '' : 's'}
                      </strong>
                      <span>
                        {usd.format(result.totalRiskPerContract)}/ct · Total{' '}
                        {usd.format(result.actualDollarRisk)}
                      </span>
                    </div>
                    <div className="fc-compare-col">
                      <span className="fc-compare-tag">Paired: {result.pairComparison.code}</span>
                      <strong>
                        {result.pairComparison.maxContracts} contract
                        {result.pairComparison.maxContracts === 1 ? '' : 's'}
                      </strong>
                      <span>
                        {usd.format(result.pairComparison.riskPerContract)}/ct (est.{' '}
                        {usd.format(result.pairComparison.roundTripFee)} fee) · Total{' '}
                        {usd.format(result.pairComparison.actualDollarRisk)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* R-Multiple Target Table */}
              <div className="fc-r-section">
                <div className="fc-r-head">
                  <h3>R-Multiple Target Matrix</h3>
                  <span className="fc-r-basis">
                    {result.isPreviewBasis
                      ? '1-contract preview (0 contracts fit budget)'
                      : `Based on ${result.rTargetContractBasis} contract${result.rTargetContractBasis === 1 ? '' : 's'}`}
                  </span>
                </div>
                <div className="fc-table-wrap">
                  <table className="fc-table">
                    <thead>
                      <tr>
                        <th>Multiple</th>
                        <th>Target Price</th>
                        <th>Target Ticks</th>
                        <th>Gross P/L</th>
                        <th>Net P/L</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.rTargets.map((row) => (
                        <tr key={row.label}>
                          <td className="fc-mono fc-strong">{row.label}</td>
                          <td className="fc-mono">
                            {row.targetPrice !== null
                              ? formatPrice(row.targetPrice, activeSpec.priceDecimals)
                              : '—'}
                          </td>
                          <td className="fc-mono">
                            {row.targetTicks.toFixed(1).replace(/\.0$/, '')}
                          </td>
                          <td className="fc-mono fc-pos">+{usd.format(row.grossPnl)}</td>
                          <td className={`fc-mono ${row.netPnl >= 0 ? 'fc-pos' : 'fc-neg'}`}>
                            {row.netPnl >= 0 ? '+' : ''}
                            {usd.format(row.netPnl)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Share Actions */}
              <div className="fc-share-bar">
                <button type="button" className="fc-share-btn" onClick={handleCopyLink}>
                  Copy Share Link
                </button>
                <button type="button" className="fc-share-btn secondary" onClick={handleDownloadCard}>
                  Download Share Card (PNG)
                </button>
                {shareNote && <span className="fc-share-note">{shareNote}</span>}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
