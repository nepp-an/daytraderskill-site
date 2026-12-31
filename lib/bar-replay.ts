export type BarTuple = readonly [
  date: string,
  open: number,
  high: number,
  low: number,
  close: number,
];

export const REPLAY_SYMBOLS = ['SPY', 'QQQ', 'AAPL', 'NVDA'] as const;
export type ReplaySymbol = (typeof REPLAY_SYMBOLS)[number];

export type ReplayAction = 'B' | 'S' | 'K';

export const INITIAL_CASH = 10000;
export const CONTEXT_BARS = 20;
export const MIN_START_INDEX = 20;
export const MIN_FORWARD_BARS = 10;
export const MAX_HISTORY_ITEMS = 5;

export type TradeMarker = {
  index: number;
  date: string;
  action: 'B' | 'S';
  price: number;
};

export type ClosedTrade = {
  entryDate: string;
  exitDate: string;
  entryPrice: number;
  exitPrice: number;
  shares: number;
  pnlDollar: number;
  pnlPct: number;
};

export type ReplayState = {
  startIndex: number;
  currentIndex: number;
  startDate: string;
  currentDate: string;
  barsPlayed: number;
  cash: number;
  shares: number;
  entryPrice: number | null;
  entryIndex: number | null;
  currentMark: number;
  equity: number;
  unrealizedDollar: number;
  unrealizedPct: number;
  totalReturnPct: number;
  maxDrawdownPct: number;
  buyAndHoldPct: number;
  vsBuyAndHoldPct: number;
  closedTrades: ClosedTrade[];
  tradesCount: number;
  winRatePct: number | null;
  avgRR: number | null;
  markers: TradeMarker[];
  equityCurve: number[];
  hasOpenPosition: boolean;
  isAtEnd: boolean;
  canBuy: boolean;
  canSell: boolean;
  canSkip: boolean;
};

export type SavedReplayRun = {
  id: string;
  symbol: ReplaySymbol;
  startDate: string;
  endDate: string;
  actions: string;
  totalReturnPct: number;
  maxDrawdownPct: number;
  vsBuyAndHoldPct: number;
  tradesCount: number;
  savedAt: string;
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function isReplaySymbol(value: string): value is ReplaySymbol {
  return (REPLAY_SYMBOLS as readonly string[]).includes(value);
}

export function getValidStartBounds(bars: readonly BarTuple[]): {
  minIndex: number;
  maxIndex: number;
  minDate: string;
  maxDate: string;
} {
  const minIndex = Math.min(MIN_START_INDEX, Math.max(0, bars.length - 1));
  const maxIndex = Math.max(minIndex, bars.length - 1 - MIN_FORWARD_BARS);
  return {
    minIndex,
    maxIndex,
    minDate: bars[minIndex]?.[0] ?? '',
    maxDate: bars[maxIndex]?.[0] ?? '',
  };
}

/**
 * Finds the exact bar index for a YYYY-MM-DD date, or the nearest valid trading day
 * on or after it (clamped to [minIndex, maxIndex]).
 */
export function resolveStartIndex(bars: readonly BarTuple[], date: string): number {
  const { minIndex, maxIndex } = getValidStartBounds(bars);
  if (!date) return minIndex;
  for (let i = minIndex; i <= maxIndex; i++) {
    if (bars[i][0] >= date) return i;
  }
  return maxIndex;
}

export function pickRandomStartIndex(
  bars: readonly BarTuple[],
  rng: () => number = Math.random,
): number {
  const { minIndex, maxIndex } = getValidStartBounds(bars);
  // Leave room for a comfortable ~40-bar run when picking randomly
  const randomMax = Math.max(minIndex, Math.min(maxIndex, bars.length - 45));
  const span = randomMax - minIndex + 1;
  return minIndex + Math.floor(rng() * span);
}

export function computeReplayState(
  bars: readonly BarTuple[],
  startIndex: number,
  actions: readonly ReplayAction[],
): ReplayState {
  const safeStart = Math.max(0, Math.min(startIndex, bars.length - 1));
  let cash = INITIAL_CASH;
  let shares = 0;
  let entryPrice: number | null = null;
  let entryIndex: number | null = null;
  const markers: TradeMarker[] = [];
  const closedTrades: ClosedTrade[] = [];
  const equityCurve: number[] = [INITIAL_CASH];

  const maxSteps = Math.max(0, bars.length - 1 - safeStart);
  const stepCount = Math.min(actions.length, maxSteps);

  for (let i = 0; i < stepCount; i++) {
    const idx = safeStart + i;
    const bar = bars[idx];
    const price = bar[4];
    const action = actions[i];

    if (action === 'B' && shares === 0) {
      const qty = Math.floor(cash / price);
      if (qty > 0) {
        shares = qty;
        cash = round2(cash - qty * price);
        entryPrice = price;
        entryIndex = idx;
        markers.push({ index: idx, date: bar[0], action: 'B', price });
      }
    } else if (action === 'S' && shares > 0 && entryPrice !== null) {
      const proceeds = round2(shares * price);
      const pnlDollar = round2((price - entryPrice) * shares);
      const pnlPct = ((price - entryPrice) / entryPrice) * 100;
      closedTrades.push({
        entryDate: bars[entryIndex ?? idx][0],
        exitDate: bar[0],
        entryPrice,
        exitPrice: price,
        shares,
        pnlDollar,
        pnlPct,
      });
      cash = round2(cash + proceeds);
      markers.push({ index: idx, date: bar[0], action: 'S', price });
      shares = 0;
      entryPrice = null;
      entryIndex = null;
    }

    const nextIdx = Math.min(idx + 1, bars.length - 1);
    const nextClose = bars[nextIdx][4];
    equityCurve.push(round2(cash + shares * nextClose));
  }

  const currentIndex = Math.min(safeStart + stepCount, bars.length - 1);
  const currentBar = bars[currentIndex];
  const currentMark = currentBar[4];
  const equity = round2(cash + shares * currentMark);
  const unrealizedDollar =
    shares > 0 && entryPrice !== null ? round2((currentMark - entryPrice) * shares) : 0;
  const unrealizedPct =
    shares > 0 && entryPrice !== null ? ((currentMark - entryPrice) / entryPrice) * 100 : 0;

  const totalReturnPct = ((equity - INITIAL_CASH) / INITIAL_CASH) * 100;

  let peak = equityCurve[0];
  let maxDd = 0;
  for (const eq of equityCurve) {
    if (eq > peak) peak = eq;
    if (peak > 0) {
      const dd = ((peak - eq) / peak) * 100;
      if (dd > maxDd) maxDd = dd;
    }
  }

  const startClose = bars[safeStart][4];
  const buyAndHoldPct = startClose > 0 ? ((currentMark - startClose) / startClose) * 100 : 0;
  const vsBuyAndHoldPct = totalReturnPct - buyAndHoldPct;

  const tradesCount = closedTrades.length;
  const wins = closedTrades.filter((t) => t.pnlPct > 0);
  const losses = closedTrades.filter((t) => t.pnlPct < 0);
  const winRatePct = tradesCount > 0 ? (wins.length / tradesCount) * 100 : null;

  let avgRR: number | null = null;
  if (wins.length > 0 && losses.length > 0) {
    const avgWin = wins.reduce((s, t) => s + t.pnlPct, 0) / wins.length;
    const avgLoss = Math.abs(losses.reduce((s, t) => s + t.pnlPct, 0) / losses.length);
    if (avgLoss > 0) {
      avgRR = avgWin / avgLoss;
    }
  }

  const isAtEnd = currentIndex >= bars.length - 1;
  const canBuy = !isAtEnd && shares === 0 && Math.floor(cash / currentMark) > 0;
  const canSell = !isAtEnd && shares > 0;
  const canSkip = !isAtEnd;

  return {
    startIndex: safeStart,
    currentIndex,
    startDate: bars[safeStart][0],
    currentDate: currentBar[0],
    barsPlayed: stepCount,
    cash,
    shares,
    entryPrice,
    entryIndex,
    currentMark,
    equity,
    unrealizedDollar,
    unrealizedPct,
    totalReturnPct,
    maxDrawdownPct: maxDd,
    buyAndHoldPct,
    vsBuyAndHoldPct,
    closedTrades,
    tradesCount,
    winRatePct,
    avgRR,
    markers,
    equityCurve,
    hasOpenPosition: shares > 0,
    isAtEnd,
    canBuy,
    canSell,
    canSkip,
  };
}

export function encodeReplayQuery(
  symbol: ReplaySymbol,
  startDate: string,
  actions: readonly ReplayAction[],
): string {
  const params = new URLSearchParams();
  params.set('s', symbol);
  params.set('t', startDate);
  params.set('r', actions.join(''));
  return `?${params.toString()}`;
}

export function parseReplayQuery(
  search: string,
  barsBySymbol: Record<ReplaySymbol, readonly BarTuple[]>,
): {
  symbol: ReplaySymbol;
  startDate: string;
  startIndex: number;
  actions: ReplayAction[];
} | null {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const rawSym = (params.get('s') || '').trim().toUpperCase();
  const rawDate = (params.get('t') || '').trim();
  const rawActions = (params.get('r') || '').trim().toUpperCase();

  if (!isReplaySymbol(rawSym)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) return null;
  if (!/^[BSK]*$/.test(rawActions)) return null;

  const bars = barsBySymbol[rawSym];
  if (!bars || bars.length === 0) return null;

  const exactIndex = bars.findIndex((b) => b[0] === rawDate);
  const startIndex = exactIndex >= 0 ? exactIndex : resolveStartIndex(bars, rawDate);
  const maxSteps = Math.max(0, bars.length - 1 - startIndex);
  const actions = rawActions.slice(0, maxSteps).split('') as ReplayAction[];

  return {
    symbol: rawSym,
    startDate: bars[startIndex][0],
    startIndex,
    actions,
  };
}
