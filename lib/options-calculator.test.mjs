import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildExpiryTable,
  calculateOptionsPosition,
  chooseTableStep,
  intrinsicValuePerShare,
  parseNumericInput,
} from './options-calculator.ts';

function assertClose(actual, expected, label = '') {
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    `${label} expected ${expected}, got ${actual}`,
  );
}

test('Worked Example 1: Long Call K=$100, prem=$3, expiry=$110 and $102', () => {
  const res = calculateOptionsPosition({
    optionType: 'call',
    position: 'long',
    strike: 100,
    premium: 3,
    contracts: 1,
    expiryPrice: 110,
  });
  assert.equal(res.ok, true);
  assertClose(res.breakeven, 103);
  assert.equal(res.maxProfit, null); // Unlimited
  assertClose(res.maxLoss, 300);
  assertClose(res.totalPremium, 300);
  assertClose(res.intrinsicAtExpiry, 10);
  assertClose(res.pnlAtExpiry, 700);

  const at102 = calculateOptionsPosition({
    optionType: 'call',
    position: 'long',
    strike: 100,
    premium: 3,
    contracts: 1,
    expiryPrice: 102,
  });
  assert.equal(at102.ok, true);
  assertClose(at102.pnlAtExpiry, -100);
});

test('Worked Example 2: Long Put K=$100, prem=$2.50, expiry=$90', () => {
  const res = calculateOptionsPosition({
    optionType: 'put',
    position: 'long',
    strike: 100,
    premium: 2.5,
    contracts: 1,
    expiryPrice: 90,
  });
  assert.equal(res.ok, true);
  assertClose(res.breakeven, 97.5);
  assertClose(res.maxProfit, 9750);
  assertClose(res.maxLoss, 250);
  assertClose(res.pnlAtExpiry, 750);
});

test('Worked Example 3: Short Put K=$50, prem=$1.20, expiry=$48', () => {
  const res = calculateOptionsPosition({
    optionType: 'put',
    position: 'short',
    strike: 50,
    premium: 1.2,
    contracts: 1,
    expiryPrice: 48,
  });
  assert.equal(res.ok, true);
  assertClose(res.breakeven, 48.8);
  assertClose(res.maxProfit, 120);
  assertClose(res.maxLoss, 4880);
  assertClose(res.totalPremium, 120);
  assertClose(res.pnlAtExpiry, -80);
});

test('Short Call: Unlimited max loss, capped max profit', () => {
  const res = calculateOptionsPosition({
    optionType: 'call',
    position: 'short',
    strike: 100,
    premium: 3,
    contracts: 2,
    expiryPrice: 110,
  });
  assert.equal(res.ok, true);
  assertClose(res.breakeven, 103);
  assertClose(res.maxProfit, 600);
  assert.equal(res.maxLoss, null); // Unlimited
  assertClose(res.totalPremium, 600);
  assertClose(res.pnlAtExpiry, -1400);
});

test('Multi-contract scaling and $0 expiry edge case', () => {
  const res = calculateOptionsPosition({
    optionType: 'put',
    position: 'long',
    strike: 50,
    premium: 2,
    contracts: 3,
    expiryPrice: 0,
  });
  assert.equal(res.ok, true);
  assertClose(res.totalPremium, 600);
  assertClose(res.maxProfit, 14400);
  assertClose(res.pnlAtExpiry, 14400);
});

test('Validation rejects bad inputs', () => {
  const bad = calculateOptionsPosition({
    optionType: 'call',
    position: 'long',
    strike: 0,
    premium: -1,
    contracts: 1.5,
    expiryPrice: -5,
  });
  assert.equal(bad.ok, false);
  assert.equal(bad.errors.length, 4);
});

test('Default K=$100 expiry table produces $80 to $120 in $5 steps (9 rows)', () => {
  const calc = calculateOptionsPosition({
    optionType: 'call',
    position: 'long',
    strike: 100,
    premium: 3,
    contracts: 1,
    expiryPrice: 110,
  });
  assert.equal(calc.ok, true);
  const rows = buildExpiryTable(calc);
  assert.equal(rows.length, 9);
  assert.deepEqual(
    rows.map((r) => r.price),
    [80, 85, 90, 95, 100, 105, 110, 115, 120],
  );
  assert.equal(rows[4].status, 'ATM');
  assert.equal(rows[0].status, 'OTM');
  assert.equal(rows[6].status, 'ITM');
  assert.equal(rows[6].isSelectedExpiry, true);
  assertClose(rows[6].pnl, 700);
  assertClose(rows[4].pnl, -300);
});

test('Low-strike table clamps cleanly at $0 without negative prices', () => {
  const calc = calculateOptionsPosition({
    optionType: 'put',
    position: 'short',
    strike: 1,
    premium: 0.25,
    contracts: 1,
    expiryPrice: 1,
  });
  assert.equal(calc.ok, true);
  const rows = buildExpiryTable(calc);
  assert.equal(rows.length, 9);
  assert.equal(rows[0].price, 0);
  assert.ok(rows.every((r) => r.price >= 0));
});

test('Helper functions parseNumericInput, chooseTableStep, intrinsicValuePerShare', () => {
  assertClose(parseNumericInput('$1,250.50'), 1250.5);
  assert.ok(Number.isNaN(parseNumericInput('')));
  assert.equal(chooseTableStep(100), 5);
  assert.equal(chooseTableStep(50), 5);
  assert.equal(chooseTableStep(500), 10);
  assertClose(intrinsicValuePerShare('call', 100, 95), 0);
  assertClose(intrinsicValuePerShare('put', 100, 95), 5);
});
