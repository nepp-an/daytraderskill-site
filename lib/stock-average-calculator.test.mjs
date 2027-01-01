import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStockAverage, solveTargetAverageShares } from './stock-average-calculator.ts';

function assertClose(actual, expected, label = '') {
  assert.ok(
    Math.abs(actual - expected) < 1e-6,
    `${label} expected ${expected}, got ${actual}`,
  );
}

test('Multi-lot weighted average with fees and unrealized P/L', () => {
  const res = calculateStockAverage(
    [
      { id: '1', shares: 100, price: 150, fee: 5 },
      { id: '2', shares: 50, price: 120, fee: 5 },
      { id: '3', shares: 50, price: 100, fee: 0 },
    ],
    125,
  );
  assert.equal(res.ok, true);
  // Total shares = 200; buy value = 15000 + 6000 + 5000 = 26000; fees = 10; cost = 26010
  // Avg = 130.05; current value = 25000; P/L = -1010 (-3.88312%)
  // Breakeven move = (130.05 - 125) / 125 = +4.04%
  assert.equal(res.totalShares, 200);
  assertClose(res.totalCostBasis, 26010);
  assertClose(res.weightedAverageCost, 130.05);
  assertClose(res.unrealizedPnl, -1010);
  assertClose(res.breakevenMovePercent, 4.04);
  assert.equal(res.aboveBreakeven, false);
});

test('Reverse solver: exact averaging down with whole-share rounding', () => {
  // Hold 100 shares at $50 ($5,000 cost). Next buy at $30, target average $40, fee $0.
  // N = (5000 - 4000) / (40 - 30) = 100 shares exact.
  const exact = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 5000,
    nextBuyPrice: 30,
    targetAverage: 40,
    orderFee: 0,
  });
  assert.equal(exact.status, 'ok');
  assert.equal(exact.mode, 'average_down');
  assertClose(exact.exactShares, 100);
  assert.equal(exact.wholeShares, 100);
  assertClose(exact.newAverageWhole, 40);

  // Fractional rounding: 100 shares at $50, buy at $35, target $42 -> N = 800 / 7 = 114.2857 -> 115 shares
  const frac = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 5000,
    nextBuyPrice: 35,
    targetAverage: 42,
    orderFee: 5,
  });
  assert.equal(frac.status, 'ok');
  assertClose(frac.exactShares, 805 / 7); // 115 exact!
  assert.equal(frac.wholeShares, 115);
  assertClose(frac.newAverageWhole, 42);
});

test('Reverse solver: averaging up works and handles fee overshoot', () => {
  // Hold 100 shares at $20 ($2,000). Next buy at $30, target average $24, fee $0.
  // N = (2400 - 2000) / (30 - 24) = 400 / 6 = 66.6667 -> 67 whole shares.
  const up = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 2000,
    nextBuyPrice: 30,
    targetAverage: 24,
    orderFee: 0,
  });
  assert.equal(up.status, 'ok');
  assert.equal(up.mode, 'average_up');
  assert.equal(up.wholeShares, 67);
  assertClose(up.newAverageWhole, (2000 + 67 * 30) / 167);

  // Fee overshoot when averaging up
  const overshoot = solveTargetAverageShares({
    currentShares: 10,
    currentCostBasis: 200,
    nextBuyPrice: 30,
    targetAverage: 20.5,
    orderFee: 10,
  });
  assert.equal(overshoot.status, 'impossible_fee_overshoot');
});

test('Reverse solver: all impossible target boundaries handled gracefully', () => {
  // Target equals next buy price
  const eq = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 5000,
    nextBuyPrice: 30,
    targetAverage: 30,
  });
  assert.equal(eq.status, 'impossible_equals_price');

  // Target below next buy price when averaging down
  const below = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 5000,
    nextBuyPrice: 30,
    targetAverage: 25,
  });
  assert.equal(below.status, 'impossible_below_buy_price');

  // Target above current avg when buying lower
  const wrongDir = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 5000,
    nextBuyPrice: 30,
    targetAverage: 55,
  });
  assert.equal(wrongDir.status, 'impossible_wrong_direction');

  // Already met
  const met = solveTargetAverageShares({
    currentShares: 100,
    currentCostBasis: 5000,
    nextBuyPrice: 30,
    targetAverage: 50,
    orderFee: 0,
  });
  assert.equal(met.status, 'already_met');
  assert.equal(met.wholeShares, 0);
});
