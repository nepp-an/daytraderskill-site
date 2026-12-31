export type TradeDirection = 'long' | 'short';

export const SETUP_TAGS = [
  'Breakout',
  'Pullback',
  'VWAP Reclaim',
  'Gap Fade',
  'Other',
] as const;

export type SetupTag = (typeof SETUP_TAGS)[number];

export type JournalTrade = {
  id: string;
  date: string;
  symbol: string;
  direction: TradeDirection;
  setup: SetupTag;
  entry: number;
  stop: number;
  exit: number;
  shares: number | null;
  followedPlan: boolean;
  note: string;
  source?: 'manual' | 'sample' | 'bar-replay';
  replayRunId?: string;
};

export type TradeDraftInput = {
  date: string;
  symbol: string;
  direction: TradeDirection;
  setup: SetupTag;
  entry: string | number;
  stop: string | number;
  exit: string | number;
  shares?: string | number | null;
  followedPlan: boolean;
  note?: string;
};

export type TradeValidationResult =
  | {
      ok: true;
      trade: Omit<JournalTrade, 'id'>;
      rMultiple: number;
      dollarPnl: number | null;
    }
  | {
      ok: false;
      error: string;
    };

export type EquityCurvePoint = {
  index: number;
  date: string;
  symbol: string;
  r: number;
  cumR: number;
};

export type JournalStats = {
  totalTrades: number;
  wins: number;
  losses: number;
  breakevens: number;
  winRatePct: number | null;
  avgR: number | null;
  avgWinR: number | null;
  avgLossR: number | null;
  expectancyR: number | null;
  ruleAdherencePct: number | null;
  planFollowedCount: number;
  planFollowedAvgR: number | null;
  ruleBreakCount: number;
  ruleBreakAvgR: number | null;
  netCumulativeR: number;
  netDollarPnl: number | null;
  equityCurve: EquityCurvePoint[];
  peakCumR: number;
  maxDrawdownR: number;
};

export type SavedReplayRunLike = {
  id: string;
  symbol: string;
  startDate: string;
  endDate: string;
  actions: string;
  totalReturnPct: number;
  maxDrawdownPct: number;
  vsBuyAndHoldPct: number;
  tradesCount: number;
  savedAt: string;
};

export const JOURNAL_STORAGE_KEY = 'dts_trading_journal_v1';
export const BAR_REPLAY_STORAGE_KEY = 'dts_bar_replay_history_v1';

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function isSetupTag(value: string): value is SetupTag {
  return (SETUP_TAGS as readonly string[]).includes(value);
}

/**
 * Computes exact R-multiple for a trade.
 * Long:  (exit - entry) / (entry - stop), requires stop < entry.
 * Short: (entry - exit) / (stop - entry), requires stop > entry.
 */
export function calculateRMultiple(
  direction: TradeDirection,
  entry: number,
  stop: number,
  exit: number
): number | null {
  if (
    !Number.isFinite(entry) ||
    !Number.isFinite(stop) ||
    !Number.isFinite(exit) ||
    entry <= 0 ||
    stop <= 0 ||
    exit <= 0
  ) {
    return null;
  }
  if (direction === 'long') {
    const risk = entry - stop;
    if (risk <= 0) return null;
    return round2((exit - entry) / risk);
  }
  const risk = stop - entry;
  if (risk <= 0) return null;
  return round2((entry - exit) / risk);
}

export function calculateDollarPnl(
  direction: TradeDirection,
  entry: number,
  exit: number,
  shares: number | null | undefined
): number | null {
  if (shares == null || !Number.isFinite(shares) || shares <= 0) {
    return null;
  }
  const diff = direction === 'long' ? exit - entry : entry - exit;
  return round2(diff * shares);
}

function parsePositiveNumber(raw: string | number | null | undefined): number | null {
  if (raw == null || raw === '') return null;
  const n = typeof raw === 'number' ? raw : Number(String(raw).trim());
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateTradeDraft(input: TradeDraftInput): TradeValidationResult {
  const date = String(input.date ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, error: 'Enter a valid date (YYYY-MM-DD).' };
  }

  const symbol = String(input.symbol ?? '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9.-]/g, '')
    .slice(0, 12);
  if (!symbol) {
    return { ok: false, error: 'Enter a ticker symbol (e.g. SPY, NVDA).' };
  }

  const direction: TradeDirection = input.direction === 'short' ? 'short' : 'long';
  const setup: SetupTag = isSetupTag(input.setup) ? input.setup : 'Other';

  const entry = parsePositiveNumber(input.entry);
  const stop = parsePositiveNumber(input.stop);
  const exit = parsePositiveNumber(input.exit);

  if (entry == null) return { ok: false, error: 'Entry price must be a positive number.' };
  if (stop == null) return { ok: false, error: 'Stop price must be a positive number.' };
  if (exit == null) return { ok: false, error: 'Exit price must be a positive number.' };

  if (direction === 'long' && stop >= entry) {
    return {
      ok: false,
      error: 'For a Long trade, stop price must be below entry price.',
    };
  }
  if (direction === 'short' && stop <= entry) {
    return {
      ok: false,
      error: 'For a Short trade, stop price must be above entry price.',
    };
  }

  let shares: number | null = null;
  if (input.shares !== undefined && input.shares !== null && String(input.shares).trim() !== '') {
    const parsedShares = parsePositiveNumber(input.shares);
    if (parsedShares == null) {
      return { ok: false, error: 'Shares must be a positive number or left blank.' };
    }
    shares = round2(parsedShares);
  }

  const rMultiple = calculateRMultiple(direction, entry, stop, exit);
  if (rMultiple == null) {
    return { ok: false, error: 'Could not calculate R-multiple from these prices.' };
  }

  const dollarPnl = calculateDollarPnl(direction, entry, exit, shares);
  const note = String(input.note ?? '').trim().slice(0, 240);

  return {
    ok: true,
    trade: {
      date,
      symbol,
      direction,
      setup,
      entry: round2(entry),
      stop: round2(stop),
      exit: round2(exit),
      shares,
      followedPlan: Boolean(input.followedPlan),
      note,
      source: 'manual',
    },
    rMultiple,
    dollarPnl,
  };
}

export function computeJournalStats(trades: readonly JournalTrade[]): JournalStats {
  if (trades.length === 0) {
    return {
      totalTrades: 0,
      wins: 0,
      losses: 0,
      breakevens: 0,
      winRatePct: null,
      avgR: null,
      avgWinR: null,
      avgLossR: null,
      expectancyR: null,
      ruleAdherencePct: null,
      planFollowedCount: 0,
      planFollowedAvgR: null,
      ruleBreakCount: 0,
      ruleBreakAvgR: null,
      netCumulativeR: 0,
      netDollarPnl: null,
      equityCurve: [],
      peakCumR: 0,
      maxDrawdownR: 0,
    };
  }

  // Sort chronologically (preserving original order for same-day entries)
  const ordered = trades
    .map((trade, idx) => ({ trade, idx }))
    .sort((a, b) => {
      if (a.trade.date !== b.trade.date) return a.trade.date.localeCompare(b.trade.date);
      return a.idx - b.idx;
    })
    .map((item) => item.trade);

  let wins = 0;
  let losses = 0;
  let breakevens = 0;
  let sumR = 0;
  let sumWinR = 0;
  let sumLossAbsR = 0;
  let planFollowedCount = 0;
  let planFollowedSumR = 0;
  let ruleBreakCount = 0;
  let ruleBreakSumR = 0;
  let hasAnyDollarPnl = false;
  let sumDollarPnl = 0;

  let cumR = 0;
  let peakCumR = 0;
  let maxDrawdownR = 0;
  const equityCurve: EquityCurvePoint[] = [];

  for (let i = 0; i < ordered.length; i++) {
    const t = ordered[i];
    const r = calculateRMultiple(t.direction, t.entry, t.stop, t.exit) ?? 0;
    sumR += r;

    if (r > 0) {
      wins += 1;
      sumWinR += r;
    } else if (r < 0) {
      losses += 1;
      sumLossAbsR += Math.abs(r);
    } else {
      breakevens += 1;
    }

    if (t.followedPlan) {
      planFollowedCount += 1;
      planFollowedSumR += r;
    } else {
      ruleBreakCount += 1;
      ruleBreakSumR += r;
    }

    const pnl = calculateDollarPnl(t.direction, t.entry, t.exit, t.shares);
    if (pnl != null) {
      hasAnyDollarPnl = true;
      sumDollarPnl += pnl;
    }

    cumR = round2(cumR + r);
    if (cumR > peakCumR) peakCumR = cumR;
    const dd = round2(peakCumR - cumR);
    if (dd > maxDrawdownR) maxDrawdownR = dd;

    equityCurve.push({
      index: i + 1,
      date: t.date,
      symbol: t.symbol,
      r,
      cumR,
    });
  }

  const totalTrades = ordered.length;
  const winRate = wins / totalTrades;
  const lossRate = losses / totalTrades;
  const avgWinR = wins > 0 ? round2(sumWinR / wins) : null;
  const avgLossR = losses > 0 ? round2(sumLossAbsR / losses) : null;
  const expectancyR = round2(
    winRate * (wins > 0 ? sumWinR / wins : 0) - lossRate * (losses > 0 ? sumLossAbsR / losses : 0)
  );

  return {
    totalTrades,
    wins,
    losses,
    breakevens,
    winRatePct: round2(winRate * 100),
    avgR: round2(sumR / totalTrades),
    avgWinR,
    avgLossR,
    expectancyR,
    ruleAdherencePct: round2((planFollowedCount / totalTrades) * 100),
    planFollowedCount,
    planFollowedAvgR: planFollowedCount > 0 ? round2(planFollowedSumR / planFollowedCount) : null,
    ruleBreakCount,
    ruleBreakAvgR: ruleBreakCount > 0 ? round2(ruleBreakSumR / ruleBreakCount) : null,
    netCumulativeR: round2(cumR),
    netDollarPnl: hasAnyDollarPnl ? round2(sumDollarPnl) : null,
    equityCurve,
    peakCumR: round2(peakCumR),
    maxDrawdownR: round2(maxDrawdownR),
  };
}

export const SAMPLE_TRADES: readonly JournalTrade[] = [
  {
    id: 'sample-1',
    date: '2026-12-18',
    symbol: 'SPY',
    direction: 'long',
    setup: 'VWAP Reclaim',
    entry: 586.4,
    stop: 584.9,
    exit: 589.7,
    shares: 65,
    followedPlan: true,
    note: 'Held VWAP after 10:00 AM pullback; exited into prior day high.',
    source: 'sample',
  },
  {
    id: 'sample-2',
    date: '2026-12-19',
    symbol: 'NVDA',
    direction: 'long',
    setup: 'Breakout',
    entry: 132.5,
    stop: 130.5,
    exit: 130.5,
    shares: 50,
    followedPlan: true,
    note: 'Clean opening range break failed quickly; respected stop at -1.00R.',
    source: 'sample',
  },
  {
    id: 'sample-3',
    date: '2026-12-22',
    symbol: 'QQQ',
    direction: 'short',
    setup: 'Gap Fade',
    entry: 518.2,
    stop: 520.2,
    exit: 514.6,
    shares: 50,
    followedPlan: true,
    note: 'Weak gap up stalled below pre-market high; covered into midday support.',
    source: 'sample',
  },
  {
    id: 'sample-4',
    date: '2026-12-23',
    symbol: 'AAPL',
    direction: 'long',
    setup: 'Pullback',
    entry: 248.0,
    stop: 246.8,
    exit: 245.9,
    shares: 80,
    followedPlan: false,
    note: 'Moved stop wider hoping for bounce; turned a -1R setup into -1.75R.',
    source: 'sample',
  },
  {
    id: 'sample-5',
    date: '2026-12-29',
    symbol: 'NVDA',
    direction: 'long',
    setup: 'Pullback',
    entry: 136.0,
    stop: 134.2,
    exit: 140.5,
    shares: 55,
    followedPlan: true,
    note: 'Higher low above 20-EMA; scaled out at +2.50R.',
    source: 'sample',
  },
  {
    id: 'sample-6',
    date: '2026-12-30',
    symbol: 'SPY',
    direction: 'short',
    setup: 'Breakout',
    entry: 591.5,
    stop: 593.0,
    exit: 590.0,
    shares: 65,
    followedPlan: true,
    note: 'Breakdown below afternoon range; took +1.00R ahead of close.',
    source: 'sample',
  },
];

/**
 * Converts saved Bar Replay runs (from dts_bar_replay_history_v1) into journal entries.
 * Uses a 2% risk-unit baseline (1R = 2% of $10,000 replay equity = $200) so both
 * R-multiple and dollar P/L reflect the replay outcome accurately without duplicating prior imports.
 */
export function convertReplayRunsToJournalTrades(
  runs: readonly SavedReplayRunLike[],
  existingTrades: readonly JournalTrade[]
): JournalTrade[] {
  const existingRunIds = new Set(
    existingTrades.map((t) => t.replayRunId).filter((id): id is string => Boolean(id))
  );

  const imported: JournalTrade[] = [];
  for (const run of runs) {
    if (!run || !run.id || existingRunIds.has(run.id)) continue;
    if (!Number.isFinite(run.totalReturnPct)) continue;

    const entry = 100;
    const stop = 98; // 2% risk unit = 1R
    const exit = Math.max(0.01, round2(100 + run.totalReturnPct));
    const vsBh = Number.isFinite(run.vsBuyAndHoldPct)
      ? `${run.vsBuyAndHoldPct >= 0 ? '+' : ''}${round2(run.vsBuyAndHoldPct)}%`
      : 'n/a';
    const dd = Number.isFinite(run.maxDrawdownPct) ? `-${round2(run.maxDrawdownPct)}%` : 'n/a';

    imported.push({
      id: `replay-${run.id}`,
      date: /^\d{4}-\d{2}-\d{2}$/.test(run.endDate) ? run.endDate : run.startDate,
      symbol: String(run.symbol || 'SPY').toUpperCase(),
      direction: 'long',
      setup: 'Other',
      entry,
      stop,
      exit,
      shares: 100, // $10,000 replay capital -> $100 per 1%
      followedPlan: true,
      note: `Bar Replay (${run.startDate} to ${run.endDate}): ${run.tradesCount} trades, max DD ${dd}, vs B&H ${vsBh}.`,
      source: 'bar-replay',
      replayRunId: run.id,
    });
  }

  return imported;
}

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value == null ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates an RFC-4180 compliant CSV string for offline download.
 */
export function exportTradesToCsv(trades: readonly JournalTrade[]): string {
  const header = [
    'Date',
    'Symbol',
    'Direction',
    'Setup',
    'Entry',
    'Stop',
    'Exit',
    'Shares',
    'R-Multiple',
    'Dollar P/L',
    'Followed Plan',
    'Note',
  ];

  const rows = trades.map((t) => {
    const r = calculateRMultiple(t.direction, t.entry, t.stop, t.exit);
    const pnl = calculateDollarPnl(t.direction, t.entry, t.exit, t.shares);
    return [
      t.date,
      t.symbol,
      t.direction.toUpperCase(),
      t.setup,
      t.entry.toFixed(2),
      t.stop.toFixed(2),
      t.exit.toFixed(2),
      t.shares != null ? String(t.shares) : '',
      r != null ? r.toFixed(2) : '',
      pnl != null ? pnl.toFixed(2) : '',
      t.followedPlan ? 'Yes' : 'No',
      t.note,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [header.join(','), ...rows].join('\r\n') + '\r\n';
}

export function sanitizeStoredTrades(raw: unknown): JournalTrade[] {
  if (!Array.isArray(raw)) return [];
  const valid: JournalTrade[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const direction: TradeDirection = rec.direction === 'short' ? 'short' : 'long';
    const entry = Number(rec.entry);
    const stop = Number(rec.stop);
    const exit = Number(rec.exit);
    if (calculateRMultiple(direction, entry, stop, exit) == null) continue;
    const date = typeof rec.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rec.date) ? rec.date : '';
    const symbol = typeof rec.symbol === 'string' ? rec.symbol.trim().toUpperCase().slice(0, 12) : '';
    if (!date || !symbol) continue;
    const sharesNum = rec.shares == null || rec.shares === '' ? null : Number(rec.shares);
    const shares = sharesNum != null && Number.isFinite(sharesNum) && sharesNum > 0 ? round2(sharesNum) : null;
    valid.push({
      id: typeof rec.id === 'string' && rec.id ? rec.id : `trade-${valid.length + 1}`,
      date,
      symbol,
      direction,
      setup: typeof rec.setup === 'string' && isSetupTag(rec.setup) ? rec.setup : 'Other',
      entry: round2(entry),
      stop: round2(stop),
      exit: round2(exit),
      shares,
      followedPlan: Boolean(rec.followedPlan),
      note: typeof rec.note === 'string' ? rec.note.slice(0, 240) : '',
      source:
        rec.source === 'sample' || rec.source === 'bar-replay' || rec.source === 'manual'
          ? rec.source
          : 'manual',
      replayRunId: typeof rec.replayRunId === 'string' ? rec.replayRunId : undefined,
    });
  }
  return valid;
}
