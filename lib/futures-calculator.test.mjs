import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFuturesPositionSize, FUTURES_CONTRACTS } from './futures-calculator.ts';

function assertClose(actual, expected, label = '') {
  assert.ok(
    Math.abs(actual - expected) < 1e-6,
    `${label} expected ${expected}, got ${actual}`,
  );
}

test('Verified CME specs match official tick sizes and point values', () => {
  assert.equal(FUTURES_CONTRACTS.ES.tickSize, 0.25);
  assert.equal(FUTURES_CONTRACTS.ES.tickValue, 12.5);
  assert.equal(FUTURES_CONTRACTS.ES.pointValue, 50);

  assert.equal(FUTURES_CONTRACTS.MES.tickSize, 0.25);
  assert.equal(FUTURES_CONTRACTS.MES.tickValue, 1.25);
  assert.equal(FUTURES_CONTRACTS.MES.pointValue, 5);

  assert.equal(FUTURES_CONTRACTS.NQ.tickSize, 0.25);
  assert.equal(FUTURES_CONTRACTS.NQ.tickValue, 5);
  assert.equal(FUTURES_CONTRACTS.NQ.pointValue, 20);

  assert.equal(FUTURES_CONTRACTS.MNQ.tickSize, 0.25);
  assert.equal(FUTURES_CONTRACTS.MNQ.tickValue, 0.5);
  assert.equal(FUTURES_CONTRACTS.MNQ.pointValue, 2);

  assert.equal(FUTURES_CONTRACTS.CL.tickSize, 0.01);
  assert.equal(FUTURES_CONTRACTS.CL.tickValue, 10);
  assert.equal(FUTURES_CONTRACTS.CL.pointValue, 1000);

  assert.equal(FUTURES_CONTRACTS.GC.tickSize, 0.1);
  assert.equal(FUTURES_CONTRACTS.GC.tickValue, 10);
  assert.equal(FUTURES_CONTRACTS.GC.pointValue, 100);
});

test('ES Long by price with fees & slippage + MES comparison', () => {
  // $50,000 account, 1% risk = $500. ES entry 6000, stop 5992 (8 pts = 32 ticks).
  // Price risk = 32 * $12.50 = $400. Slippage 1 tick = $12.50. Fee = $4.50.
  // Total risk/contract = $417.00 -> 1 ES contract.
  // MES pair: 32 * $1.25 = $40 + $1.25 slippage + $1.24 fee = $42.49 -> floor(500 / 42.49) = 11 MES.
  const res = calculateFuturesPositionSize({
    contractCode: 'ES',
    direction: 'long',
    stopMode: 'price',
    entryPrice: 6000,
    stopPrice: 5992,
    accountBalance: 50000,
    riskMode: 'percent',
    riskPercent: 1,
    roundTripFee: 4.5,
    slippageTicks: 1,
  });
  assert.equal(res.ok, true);
  assertClose(res.stopDistancePoints, 8);
  assertClose(res.stopDistanceTicks, 32);
  assertClose(res.totalRiskPerContract, 417);
  assert.equal(res.maxContracts, 1);
  assertClose(res.actualDollarRisk, 417);
  assert.equal(res.pairComparison?.code, 'MES');
  assert.equal(res.pairComparison?.maxContracts, 11);
  assertClose(res.rTargets[2].targetPrice, 6016); // 2R = +16 pts
  assertClose(res.rTargets[2].grossPnl, 800);
  assertClose(res.rTargets[2].netPnl, 800 - 17); // fee 4.5 + slip 12.5 = 17
});

test('NQ Short by ticks with fixed dollar risk and Prop-Firm drawdown cap', () => {
  // $100,000 account, $1,000 risk, NQ short, 60 ticks (15 pts).
  // Price risk = 60 * $5 = $300 + $4.50 fee + 0 slippage = $304.50 -> 3 contracts by account risk.
  // Prop-firm remaining drawdown = $650 -> floor(650 / 304.50) = 2 contracts.
  const res = calculateFuturesPositionSize({
    contractCode: 'NQ',
    direction: 'short',
    stopMode: 'ticks',
    entryPrice: 21500,
    stopTicks: 60,
    accountBalance: 100000,
    riskMode: 'dollar',
    riskDollars: 1000,
    roundTripFee: 4.5,
    slippageTicks: 0,
    propDrawdownEnabled: true,
    remainingDrawdown: 650,
  });
  assert.equal(res.ok, true);
  assert.equal(res.accountRiskContracts, 3);
  assert.equal(res.drawdownSafeContracts, 2);
  assert.equal(res.maxContracts, 2);
  assert.equal(res.limitingConstraint, 'drawdown');
  assertClose(res.derivedStopPrice, 21515);
  assertClose(res.rTargets[0].targetPrice, 21485); // 1R short target
});

test('Account too small for 1 standard contract returns 0 and previews 1-contract R targets', () => {
  const res = calculateFuturesPositionSize({
    contractCode: 'CL',
    direction: 'long',
    stopMode: 'ticks',
    stopTicks: 50,
    accountBalance: 10000,
    riskMode: 'percent',
    riskPercent: 2, // $200 risk vs $505.10/contract
    roundTripFee: 5.1,
    slippageTicks: 0,
  });
  assert.equal(res.ok, true);
  assert.equal(res.maxContracts, 0);
  assert.equal(res.isPreviewBasis, true);
  assert.equal(res.rTargetContractBasis, 1);
  assertClose(res.actualDollarRisk, 0);
});

test('Custom contract & validation errors', () => {
  const custom = calculateFuturesPositionSize({
    contractCode: 'CUSTOM',
    customTickSize: 0.05,
    customTickValue: 2.5,
    direction: 'long',
    stopMode: 'price',
    entryPrice: 100,
    stopPrice: 99,
    accountBalance: 25000,
    riskMode: 'dollar',
    riskDollars: 250,
    roundTripFee: 2,
    slippageTicks: 0,
  });
  assert.equal(custom.ok, true);
  assertClose(custom.stopDistanceTicks, 20);
  assertClose(custom.pointValue, 50);
  assertClose(custom.totalRiskPerContract, 52);
  assert.equal(custom.maxContracts, 4);

  const badStop = calculateFuturesPositionSize({
    contractCode: 'GC',
    direction: 'long',
    stopMode: 'price',
    entryPrice: 2650,
    stopPrice: 2660,
    accountBalance: 50000,
    riskMode: 'percent',
    riskPercent: 1,
    roundTripFee: 5,
    slippageTicks: 0,
  });
  assert.equal(badStop.ok, false);
});
