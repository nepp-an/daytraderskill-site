'use client';

import { useState } from 'react';
import { BarReplaySimulator } from '@/components/BarReplaySimulator';
import { DayTradingSimulator } from '@/components/DayTradingSimulator';

export function DayTradingSimulatorModes() {
  const [mode, setMode] = useState<'replay' | 'orderbook'>('replay');

  return (
    <div className="sim-modes-wrap">
      <div className="sim-mode-tabs" role="tablist" aria-label="Simulator mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'replay'}
          className={`sim-mode-tab${mode === 'replay' ? ' is-active' : ''}`}
          onClick={() => setMode('replay')}
        >
          <span className="sim-mode-dot" aria-hidden="true" />
          Bar Replay (2022–2025)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'orderbook'}
          className={`sim-mode-tab${mode === 'orderbook' ? ' is-active' : ''}`}
          onClick={() => setMode('orderbook')}
        >
          Order-Book Simulator
        </button>
      </div>

      {mode === 'replay' ? <BarReplaySimulator /> : <DayTradingSimulator />}
    </div>
  );
}
