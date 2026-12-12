/**
 * Paper-trading ledger for the day trading simulator.
 *
 * Pure module: no network access. Prices come from the caller — either a
 * delayed historical OHLC bar feed or a manually advanced mark (legacy path).
 *
 * Accounting basis:
 * - A buy fee is capitalised into the cost basis.
 * - A sell fee reduces only that sale's realised P&L.
 * - Partial sells carry the locked unit cost proportionally.
 */

export type OrderSide = 'buy' | 'sell';
export type OrderType = 'market' | 'limit' | 'stop';

export type SimulatorConfig = {
  /** Starting simulated cash in USD. */
  initialCash: number;
  /** Starting mark price in USD (first bar close, or manual scenario). */
  initialMarkPrice: number;
  /** Signed price adjustment applied to a buy, e.g. +0.01. */
  buySlippage: number;
  /** Signed price adjustment applied to a sell, e.g. -0.01. */
  sellSlippage: number;
  /** Flat simulated fee charged on every fill, in USD (may be 0). */
  feePerOrder: number;
  /** How far the legacy "advance mark" controls move the synthetic mark. */
  priceStep: number;
  /** Optional symbol label written into the trade log. */
  symbol?: string;
};

export type OhlcBar = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
};

export type PaperTrade = {
  id: number;
  side: OrderSide;
  orderType: OrderType;
  quantity: number;
  markPrice: number;
  slippage: number;
  fillPrice: number;
  gross: number;
  fee: number;
  /** Signed cash movement: negative for a buy, positive for a sell. */
  cashFlow: number;
  /** Cost basis released by a sell; 0 for a buy. */
  costBasis: number;
  /** Net realised P&L for a sell; 0 for a buy. */
  realizedPnl: number;
  cashAfter: number;
  sharesAfter: number;
  unitCostAfter: number;
  symbol: string | null;
  barDate: string | null;
  triggerPrice: number | null;
};

export type PendingOrder = {
  id: number;
  side: OrderSide;
  type: 'limit' | 'stop';
  quantity: number;
  /** Limit price for limit orders; stop trigger for stop orders. */
  price: number;
};

export type LedgerState = {
  config: SimulatorConfig;
  markPrice: number;
  cash: number;
  shares: number;
  /** Locked cost basis per share, including capitalised buy fees. */
  unitCost: number;
  realizedPnl: number;
  totalFees: number;
  trades: PaperTrade[];
  pending: PendingOrder[];
  nextPendingId: number;
  /** Last historical bar date applied, if any. */
  barDate: string | null;
};

export type LedgerMetrics = {
  cash: number;
  shares: number;
  unitCost: number;
  marketValue: number;
  equity: number;
  realizedPnl: number;
  unrealizedPnl: number;
  totalFees: number;
  netPnl: number;
  lastFillPrice: number | null;
};

export type OrderResult =
  | { ok: true; state: LedgerState; trade: PaperTrade }
  | { ok: false; state: LedgerState; reason: string };

export type PendingResult =
  | { ok: true; state: LedgerState; pending: PendingOrder }
  | { ok: false; state: LedgerState; reason: string };

export type QuantityResult =
  | { ok: true; value: number }
  | { ok: false; reason: string };

export const DEFAULT_CONFIG: SimulatorConfig = {
  initialCash: 10_000,
  initialMarkPrice: 50,
  buySlippage: 0.01,
  sellSlippage: -0.01,
  feePerOrder: 1,
  priceStep: 1,
};

/** Round a dollar amount to whole cents. */
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Keep a per-share cost precise enough for weighted-average purchases. */
function roundUnitCost(value: number): number {
  return Math.round((value + Number.EPSILON) * 1_000_000) / 1_000_000;
}

export function createLedger(config: SimulatorConfig = DEFAULT_CONFIG): LedgerState {
  return {
    config: { ...config },
    markPrice: roundMoney(config.initialMarkPrice),
    cash: roundMoney(config.initialCash),
    shares: 0,
    unitCost: 0,
    realizedPnl: 0,
    totalFees: 0,
    trades: [],
    pending: [],
    nextPendingId: 1,
    barDate: null,
  };
}

/**
 * Whole shares only. Empty, non-numeric, fractional, zero, and negative
 * quantities are rejected with a human-readable reason.
 */
export function parseQuantity(raw: string | number): QuantityResult {
  if (typeof raw === 'number') {
    if (!Number.isInteger(raw) || raw <= 0) {
      return {
        ok: false,
        reason: 'Enter a whole number of shares greater than 0.',
      };
    }
    return { ok: true, value: raw };
  }

  const trimmed = raw.trim();
  if (trimmed === '') {
    return {
      ok: false,
      reason: 'Enter a share quantity. The field is empty.',
    };
  }

  if (!/^\d+$/.test(trimmed)) {
    return {
      ok: false,
      reason: 'Enter a whole number of shares. Letters, symbols, and decimals are not accepted.',
    };
  }

  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value <= 0) {
    return {
      ok: false,
      reason: 'Enter a whole number of shares greater than 0.',
    };
  }

  return { ok: true, value };
}

export function executeOrder(
  state: LedgerState,
  side: OrderSide,
  rawQuantity: string | number,
): OrderResult {
  const quantity = parseQuantity(rawQuantity);
  if (!quantity.ok) {
    return { ok: false, state, reason: quantity.reason };
  }

  return side === 'buy'
    ? executeBuy(state, quantity.value, 'market', state.markPrice, null)
    : executeSell(state, quantity.value, 'market', state.markPrice, null);
}

export type WorkingOrderInput = {
  side: OrderSide;
  type: OrderType;
  quantity: string | number;
  /** Required for limit and stop orders. */
  price?: string | number;
};

/**
 * Market orders fill immediately at the current mark ± slippage.
 * Limit and stop orders join the pending book and fill on later bars / marks.
 */
export function submitWorkingOrder(state: LedgerState, input: WorkingOrderInput): OrderResult | PendingResult {
  const quantity = parseQuantity(input.quantity);
  if (!quantity.ok) {
    return { ok: false, state, reason: quantity.reason };
  }

  if (input.type === 'market') {
    return input.side === 'buy'
      ? executeBuy(state, quantity.value, 'market', state.markPrice, null)
      : executeSell(state, quantity.value, 'market', state.markPrice, null);
  }

  const parsed = parseTriggerPrice(input.price, input.type);
  if (!parsed.ok) {
    return { ok: false, state, reason: parsed.reason };
  }

  if (input.type === 'limit') {
    if (input.side === 'buy' && parsed.value >= state.markPrice) {
      return {
        ok: false,
        state,
        reason: `Buy limit ${parsed.value.toFixed(2)} is at or above the mark ${state.markPrice.toFixed(2)}. Use a market buy, or set a limit below the mark.`,
      };
    }
    if (input.side === 'sell' && parsed.value <= state.markPrice) {
      return {
        ok: false,
        state,
        reason: `Sell limit ${parsed.value.toFixed(2)} is at or below the mark ${state.markPrice.toFixed(2)}. Use a market sell, or set a limit above the mark.`,
      };
    }
  }

  if (input.type === 'stop') {
    if (input.side === 'buy' && parsed.value <= state.markPrice) {
      return {
        ok: false,
        state,
        reason: `Buy stop ${parsed.value.toFixed(2)} must be above the mark ${state.markPrice.toFixed(2)}.`,
      };
    }
    if (input.side === 'sell' && parsed.value >= state.markPrice) {
      return {
        ok: false,
        state,
        reason: `Sell stop (stop-loss) ${parsed.value.toFixed(2)} must be below the mark ${state.markPrice.toFixed(2)}.`,
      };
    }
  }

  const pending: PendingOrder = {
    id: state.nextPendingId,
    side: input.side,
    type: input.type,
    quantity: quantity.value,
    price: parsed.value,
  };

  return {
    ok: true,
    pending,
    state: {
      ...state,
      pending: [...state.pending, pending],
      nextPendingId: state.nextPendingId + 1,
    },
  };
}

export function cancelPendingOrder(state: LedgerState, pendingId: number): LedgerState {
  return {
    ...state,
    pending: state.pending.filter((p) => p.id !== pendingId),
  };
}

function parseTriggerPrice(
  raw: string | number | undefined,
  kind: 'limit' | 'stop',
): { ok: true; value: number } | { ok: false; reason: string } {
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return { ok: false, reason: `Enter a ${kind} price.` };
  }
  const cleaned = String(raw).replace(/[$,\s]/g, '').trim();
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, reason: `${kind} price must be a number greater than zero.` };
  }
  return { ok: true, value: roundMoney(value) };
}

function executeBuy(
  state: LedgerState,
  quantity: number,
  orderType: OrderType,
  referencePrice: number,
  triggerPrice: number | null,
): OrderResult {
  const slippage = state.config.buySlippage;
  const fillPrice = roundMoney(referencePrice + slippage);
  const gross = roundMoney(fillPrice * quantity);
  const fee = roundMoney(state.config.feePerOrder);
  const totalCost = roundMoney(gross + fee);

  if (totalCost > state.cash) {
    return {
      ok: false,
      state,
      reason: `Not enough cash. This buy needs $${totalCost.toFixed(
        2,
      )} including the fee, but the account has $${state.cash.toFixed(2)}.`,
    };
  }

  const sharesAfter = state.shares + quantity;
  const unitCostAfter = roundUnitCost(
    (state.shares * state.unitCost + totalCost) / sharesAfter,
  );
  const cashAfter = roundMoney(state.cash - totalCost);
  const trade: PaperTrade = {
    id: state.trades.length + 1,
    side: 'buy',
    orderType,
    quantity,
    markPrice: state.markPrice,
    slippage,
    fillPrice,
    gross,
    fee,
    cashFlow: -totalCost,
    costBasis: 0,
    realizedPnl: 0,
    cashAfter,
    sharesAfter,
    unitCostAfter,
    symbol: state.config.symbol ?? null,
    barDate: state.barDate,
    triggerPrice,
  };

  return {
    ok: true,
    trade,
    state: {
      ...state,
      cash: cashAfter,
      shares: sharesAfter,
      unitCost: unitCostAfter,
      totalFees: roundMoney(state.totalFees + fee),
      trades: [...state.trades, trade],
    },
  };
}

function shareLabel(quantity: number): string {
  return `${quantity} ${quantity === 1 ? 'share' : 'shares'}`;
}

function executeSell(
  state: LedgerState,
  quantity: number,
  orderType: OrderType,
  referencePrice: number,
  triggerPrice: number | null,
): OrderResult {
  if (quantity > state.shares) {
    return {
      ok: false,
      state,
      reason: `Cannot sell ${shareLabel(quantity)}. The account holds ${shareLabel(state.shares)}.`,
    };
  }

  const slippage = state.config.sellSlippage;
  const fillPrice = roundMoney(referencePrice + slippage);
  const gross = roundMoney(fillPrice * quantity);
  const fee = roundMoney(state.config.feePerOrder);
  const netProceeds = roundMoney(gross - fee);
  const costBasis = roundMoney(state.unitCost * quantity);
  const realizedPnl = roundMoney(netProceeds - costBasis);
  const cashAfter = roundMoney(state.cash + netProceeds);
  const sharesAfter = state.shares - quantity;
  const unitCostAfter = sharesAfter === 0 ? 0 : state.unitCost;
  const trade: PaperTrade = {
    id: state.trades.length + 1,
    side: 'sell',
    orderType,
    quantity,
    markPrice: state.markPrice,
    slippage,
    fillPrice,
    gross,
    fee,
    cashFlow: netProceeds,
    costBasis,
    realizedPnl,
    cashAfter,
    sharesAfter,
    unitCostAfter,
    symbol: state.config.symbol ?? null,
    barDate: state.barDate,
    triggerPrice,
  };

  return {
    ok: true,
    trade,
    state: {
      ...state,
      cash: cashAfter,
      shares: sharesAfter,
      unitCost: unitCostAfter,
      realizedPnl: roundMoney(state.realizedPnl + realizedPnl),
      totalFees: roundMoney(state.totalFees + fee),
      trades: [...state.trades, trade],
    },
  };
}

/** Move the mark by a number of configured price steps (legacy manual path). */
export function advanceMark(state: LedgerState, steps: number): LedgerState {
  const next = roundMoney(state.markPrice + steps * state.config.priceStep);
  const withMark = { ...state, markPrice: Math.max(0.01, next) };
  return resolvePendingAgainstMark(withMark).state;
}

/**
 * Apply one delayed daily OHLC bar: try to fill pending limit/stop orders
 * against the bar range, then set the mark to the bar close.
 */
export function applyBar(state: LedgerState, bar: OhlcBar): {
  state: LedgerState;
  fills: PaperTrade[];
  notes: string[];
} {
  let next: LedgerState = {
    ...state,
    barDate: bar.date,
    markPrice: roundMoney(bar.open),
  };
  const fills: PaperTrade[] = [];
  const notes: string[] = [];
  const stillPending: PendingOrder[] = [];

  for (const order of next.pending) {
    const decision = decideBarFill(order, bar);
    if (decision.fills !== true) {
      stillPending.push(order);
      continue;
    }
    const result =
      order.side === 'buy'
        ? executeBuy(next, order.quantity, order.type, decision.fillPrice, order.price)
        : executeSell(next, order.quantity, order.type, decision.fillPrice, order.price);
    if (!result.ok) {
      notes.push(`#${order.id} ${order.type} ${order.side} skipped: ${result.reason}`);
      stillPending.push(order);
      continue;
    }
    next = result.state;
    fills.push(result.trade);
    notes.push(
      `#${order.id} ${order.type} ${order.side} filled ${order.quantity} @ ${result.trade.fillPrice.toFixed(2)} on ${bar.date}`,
    );
  }

  next = {
    ...next,
    pending: stillPending,
    markPrice: roundMoney(bar.close),
    barDate: bar.date,
  };

  return { state: next, fills, notes };
}

function decideBarFill(
  order: PendingOrder,
  bar: OhlcBar,
): { fills: false } | { fills: true; fillPrice: number } {
  if (order.type === 'limit') {
    if (order.side === 'buy') {
      if (bar.low > order.price) return { fills: false };
      // Conservative: fill at the limit when the bar trades through it.
      const fillPrice = bar.open < order.price ? roundMoney(bar.open) : order.price;
      return { fills: true, fillPrice };
    }
    if (bar.high < order.price) return { fills: false };
    const fillPrice = bar.open > order.price ? roundMoney(bar.open) : order.price;
    return { fills: true, fillPrice };
  }

  // Stop orders: buy stop above market, sell stop below market.
  if (order.side === 'buy') {
    if (bar.high < order.price) return { fills: false };
    const fillPrice = bar.open > order.price ? roundMoney(bar.open) : order.price;
    return { fills: true, fillPrice };
  }
  if (bar.low > order.price) return { fills: false };
  const fillPrice = bar.open < order.price ? roundMoney(bar.open) : order.price;
  return { fills: true, fillPrice };
}

/** After a manual mark move, fill limits/stops that are already through the mark. */
function resolvePendingAgainstMark(state: LedgerState): {
  state: LedgerState;
  fills: PaperTrade[];
} {
  let next = state;
  const fills: PaperTrade[] = [];
  const stillPending: PendingOrder[] = [];

  for (const order of state.pending) {
    let shouldFill = false;
    if (order.type === 'limit') {
      shouldFill =
        (order.side === 'buy' && next.markPrice <= order.price) ||
        (order.side === 'sell' && next.markPrice >= order.price);
    } else {
      shouldFill =
        (order.side === 'buy' && next.markPrice >= order.price) ||
        (order.side === 'sell' && next.markPrice <= order.price);
    }
    if (!shouldFill) {
      stillPending.push(order);
      continue;
    }
    const result =
      order.side === 'buy'
        ? executeBuy(next, order.quantity, order.type, order.price, order.price)
        : executeSell(next, order.quantity, order.type, order.price, order.price);
    if (!result.ok) {
      stillPending.push(order);
      continue;
    }
    next = result.state;
    fills.push(result.trade);
  }

  return { state: { ...next, pending: stillPending }, fills };
}

export function getMetrics(state: LedgerState): LedgerMetrics {
  const marketValue = roundMoney(state.markPrice * state.shares);
  const equity = roundMoney(state.cash + marketValue);
  const lastTrade = state.trades.length > 0 ? state.trades[state.trades.length - 1] : null;

  return {
    cash: state.cash,
    shares: state.shares,
    unitCost: state.unitCost,
    marketValue,
    equity,
    realizedPnl: state.realizedPnl,
    unrealizedPnl: roundMoney((state.markPrice - state.unitCost) * state.shares),
    totalFees: state.totalFees,
    netPnl: roundMoney(equity - state.config.initialCash),
    lastFillPrice: lastTrade ? lastTrade.fillPrice : null,
  };
}
