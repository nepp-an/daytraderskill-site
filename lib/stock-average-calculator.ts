export interface StockLot {
  id: string;
  shares: number;
  price: number;
  fee: number;
}

export interface StockAverageSummary {
  ok: true;
  validLots: StockLot[];
  totalShares: number;
  totalBuyValue: number;
  totalFees: number;
  totalCostBasis: number;
  weightedAverageCost: number;
  weightedAveragePriceExFees: number;
  currentPrice: number | null;
  currentValue: number | null;
  unrealizedPnl: number | null;
  unrealizedPnlPercent: number | null;
  breakevenMovePercent: number | null;
  aboveBreakeven: boolean | null;
}

export type StockAverageResult = { ok: false; error: string } | StockAverageSummary;

export function calculateStockAverage(
  lots: StockLot[],
  currentPrice?: number | null,
): StockAverageResult {
  if (!lots || lots.length === 0) {
    return { ok: false, error: 'Add at least one purchase lot with shares and buy price.' };
  }

  for (let i = 0; i < lots.length; i++) {
    const lot = lots[i];
    if (!Number.isFinite(lot.shares) || lot.shares <= 0) {
      return { ok: false, error: `Lot ${i + 1}: shares must be greater than 0.` };
    }
    if (!Number.isFinite(lot.price) || lot.price <= 0) {
      return { ok: false, error: `Lot ${i + 1}: buy price must be greater than $0.` };
    }
    if (!Number.isFinite(lot.fee) || lot.fee < 0) {
      return { ok: false, error: `Lot ${i + 1}: fee cannot be negative.` };
    }
  }

  let totalShares = 0;
  let totalBuyValue = 0;
  let totalFees = 0;

  for (const lot of lots) {
    totalShares += lot.shares;
    totalBuyValue += lot.shares * lot.price;
    totalFees += lot.fee;
  }

  const totalCostBasis = totalBuyValue + totalFees;
  const weightedAverageCost = totalCostBasis / totalShares;
  const weightedAveragePriceExFees = totalBuyValue / totalShares;

  const hasCurrent =
    currentPrice !== undefined &&
    currentPrice !== null &&
    Number.isFinite(currentPrice) &&
    currentPrice > 0;

  if (!hasCurrent) {
    return {
      ok: true,
      validLots: lots,
      totalShares,
      totalBuyValue,
      totalFees,
      totalCostBasis,
      weightedAverageCost,
      weightedAveragePriceExFees,
      currentPrice: null,
      currentValue: null,
      unrealizedPnl: null,
      unrealizedPnlPercent: null,
      breakevenMovePercent: null,
      aboveBreakeven: null,
    };
  }

  const cur = currentPrice as number;
  const currentValue = totalShares * cur;
  const unrealizedPnl = currentValue - totalCostBasis;
  const unrealizedPnlPercent = (unrealizedPnl / totalCostBasis) * 100;
  const breakevenMovePercent = ((weightedAverageCost - cur) / cur) * 100;
  const aboveBreakeven = cur >= weightedAverageCost;

  return {
    ok: true,
    validLots: lots,
    totalShares,
    totalBuyValue,
    totalFees,
    totalCostBasis,
    weightedAverageCost,
    weightedAveragePriceExFees,
    currentPrice: cur,
    currentValue,
    unrealizedPnl,
    unrealizedPnlPercent,
    breakevenMovePercent,
    aboveBreakeven,
  };
}

export type TargetAverageStatus =
  | 'ok'
  | 'already_met'
  | 'invalid'
  | 'impossible_equals_price'
  | 'impossible_below_buy_price'
  | 'impossible_above_buy_price'
  | 'impossible_wrong_direction'
  | 'impossible_fee_overshoot';

export interface TargetAverageResult {
  status: TargetAverageStatus;
  message: string;
  mode?: 'average_down' | 'average_up';
  exactShares?: number;
  wholeShares?: number;
  additionalCapitalExact?: number;
  additionalCapitalWhole?: number;
  newTotalSharesWhole?: number;
  newTotalCostWhole?: number;
  newAverageWhole?: number;
}

export function solveTargetAverageShares(params: {
  currentShares: number;
  currentCostBasis: number;
  nextBuyPrice: number;
  targetAverage: number;
  orderFee?: number;
}): TargetAverageResult {
  const { currentShares, currentCostBasis, nextBuyPrice, targetAverage } = params;
  const orderFee = params.orderFee ?? 0;

  if (!Number.isFinite(currentShares) || currentShares <= 0) {
    return { status: 'invalid', message: 'Current position must have more than 0 shares.' };
  }
  if (!Number.isFinite(currentCostBasis) || currentCostBasis <= 0) {
    return { status: 'invalid', message: 'Current cost basis must be greater than $0.' };
  }
  if (!Number.isFinite(nextBuyPrice) || nextBuyPrice <= 0) {
    return { status: 'invalid', message: 'Next buy price must be greater than $0.' };
  }
  if (!Number.isFinite(targetAverage) || targetAverage <= 0) {
    return { status: 'invalid', message: 'Target average price must be greater than $0.' };
  }
  if (!Number.isFinite(orderFee) || orderFee < 0) {
    return { status: 'invalid', message: 'Order fee cannot be negative.' };
  }

  const currentAvg = currentCostBasis / currentShares;
  const eps = 1e-9;

  if (Math.abs(targetAverage - currentAvg) < eps && orderFee === 0) {
    return {
      status: 'already_met',
      message: `Your current weighted average is already $${currentAvg.toFixed(2)}. No additional shares are needed.`,
      exactShares: 0,
      wholeShares: 0,
      additionalCapitalExact: 0,
      additionalCapitalWhole: 0,
      newTotalSharesWhole: currentShares,
      newTotalCostWhole: currentCostBasis,
      newAverageWhole: currentAvg,
    };
  }

  if (Math.abs(targetAverage - nextBuyPrice) < eps) {
    return {
      status: 'impossible_equals_price',
      message: `Impossible: your average cost can approach $${nextBuyPrice.toFixed(2)}, but buying more shares at $${nextBuyPrice.toFixed(2)} can never make the weighted average equal $${nextBuyPrice.toFixed(2)} while you hold existing shares at $${currentAvg.toFixed(2)}.`,
    };
  }

  // Case A: Averaging down (next buy price is below current average)
  if (nextBuyPrice < currentAvg) {
    if (targetAverage < nextBuyPrice) {
      return {
        status: 'impossible_below_buy_price',
        message: `Impossible: buying shares at $${nextBuyPrice.toFixed(2)} cannot lower your average cost below $${nextBuyPrice.toFixed(2)}. Pick a target between $${nextBuyPrice.toFixed(2)} and $${currentAvg.toFixed(2)}.`,
      };
    }
    if (targetAverage >= currentAvg) {
      return {
        status: 'impossible_wrong_direction',
        message: `Impossible: buying lower at $${nextBuyPrice.toFixed(2)} pulls your average down, so it cannot move your average up to $${targetAverage.toFixed(2)}.`,
      };
    }

    const exactShares =
      (currentCostBasis + orderFee - targetAverage * currentShares) /
      (targetAverage - nextBuyPrice);
    const wholeShares = Math.ceil(exactShares - eps);
    const additionalCapitalExact = exactShares * nextBuyPrice + orderFee;
    const additionalCapitalWhole = wholeShares * nextBuyPrice + orderFee;
    const newTotalSharesWhole = currentShares + wholeShares;
    const newTotalCostWhole = currentCostBasis + additionalCapitalWhole;
    const newAverageWhole = newTotalCostWhole / newTotalSharesWhole;

    return {
      status: 'ok',
      mode: 'average_down',
      message: `Buy ${wholeShares.toLocaleString('en-US')} whole shares at $${nextBuyPrice.toFixed(2)} to bring your average to $${newAverageWhole.toFixed(2)}.`,
      exactShares,
      wholeShares,
      additionalCapitalExact,
      additionalCapitalWhole,
      newTotalSharesWhole,
      newTotalCostWhole,
      newAverageWhole,
    };
  }

  // Case B: Averaging up (next buy price is above current average)
  if (nextBuyPrice > currentAvg) {
    if (targetAverage > nextBuyPrice) {
      return {
        status: 'impossible_above_buy_price',
        message: `Impossible: buying shares at $${nextBuyPrice.toFixed(2)} cannot raise your average cost above $${nextBuyPrice.toFixed(2)}. Pick a target between $${currentAvg.toFixed(2)} and $${nextBuyPrice.toFixed(2)}.`,
      };
    }
    if (targetAverage <= currentAvg) {
      return {
        status: 'impossible_wrong_direction',
        message: `Impossible: buying higher at $${nextBuyPrice.toFixed(2)} raises your average, so it cannot lower your average to $${targetAverage.toFixed(2)}.`,
      };
    }

    const exactShares =
      (targetAverage * currentShares - currentCostBasis - orderFee) /
      (nextBuyPrice - targetAverage);

    if (exactShares <= 0) {
      return {
        status: 'impossible_fee_overshoot',
        message: `The $${orderFee.toFixed(2)} order fee alone already pushes your cost basis past the $${targetAverage.toFixed(2)} target average. Raise your target or lower the fee.`,
      };
    }

    const wholeShares = Math.ceil(exactShares - eps);
    const additionalCapitalExact = exactShares * nextBuyPrice + orderFee;
    const additionalCapitalWhole = wholeShares * nextBuyPrice + orderFee;
    const newTotalSharesWhole = currentShares + wholeShares;
    const newTotalCostWhole = currentCostBasis + additionalCapitalWhole;
    const newAverageWhole = newTotalCostWhole / newTotalSharesWhole;

    return {
      status: 'ok',
      mode: 'average_up',
      message: `Buy ${wholeShares.toLocaleString('en-US')} whole shares at $${nextBuyPrice.toFixed(2)} to bring your average to $${newAverageWhole.toFixed(2)}.`,
      exactShares,
      wholeShares,
      additionalCapitalExact,
      additionalCapitalWhole,
      newTotalSharesWhole,
      newTotalCostWhole,
      newAverageWhole,
    };
  }

  return {
    status: 'impossible_equals_price',
    message: 'Next buy price equals your current average cost, so buying more shares keeps your average unchanged.',
  };
}
