import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SAMPLE_TRADES,
  calculateDollarPnl,
  calculateRMultiple,
  computeJournalStats,
  convertReplayRunsToJournalTrades,
  exportTradesToCsv,
  validateTradeDraft,
} from './trading-journal.ts';

test('calculateRMultiple computes exact long and short R-multiples and rejects invalid stops', () => {
  assert.equal(calculateRMultiple('long', 100, 98, 105), 2.5);
  assert.equal(calculateRMultiple('long', 100, 98, 98), -1);
  assert.equal(calculateRMultiple('long', 100, 101, 105), null);
  assert.equal(calculateRMultiple('short', 100, 102, 96), 2);
  assert.equal(calculateRMultiple('short', 100, 102, 103), -1.5);
  assert.equal(calculateRMultiple('short', 100, 99, 95), null);
});

test('calculateDollarPnl handles long, short, and optional shares', () => {
  assert.equal(calculateDollarPnl('long', 100, 104, 50), 200);
  assert.equal(calculateDollarPnl('short', 100, 97.5, 40), 100);
  assert.equal(calculateDollarPnl('long', 100, 105, null), null);
});

test('validateTradeDraft catches bad stops and uppercases symbols', () => {
  const bad = validateTradeDraft({
    date: '2026-12-31',
    symbol: 'spy',
    direction: 'long',
    setup: 'Breakout',
    entry: 500,
    stop: 502,
    exit: 505,
    followedPlan: true,
  });
  assert.equal(bad.ok, false);

  const ok = validateTradeDraft({
    date: '2026-12-31',
    symbol: 'nvda',
    direction: 'short',
    setup: 'Gap Fade',
    entry: '140',
    stop: '142',
    exit: '136',
    shares: '50',
    followedPlan: true,
    note: 'Clean fade',
  });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.trade.symbol, 'NVDA');
    assert.equal(ok.rMultiple, 2);
    assert.equal(ok.dollarPnl, 200);
  }
});

test('computeJournalStats calculates win rate, expectancy, rule adherence comparison, and cumulative R curve', () => {
  const stats = computeJournalStats(SAMPLE_TRADES);
  assert.equal(stats.totalTrades, 6);
  assert.equal(stats.wins, 4);
  assert.equal(stats.losses, 2);
  assert.equal(stats.winRatePct, 66.67);
  assert.equal(stats.ruleAdherencePct, 83.33);
  assert.equal(stats.planFollowedCount, 5);
  assert.equal(stats.ruleBreakCount, 1);
  assert.ok((stats.planFollowedAvgR ?? 0) > 0);
  assert.ok((stats.ruleBreakAvgR ?? 0) < 0);
  assert.equal(stats.equityCurve.length, 6);
  assert.equal(stats.equityCurve[5].cumR, stats.netCumulativeR);
  assert.ok(stats.expectancyR !== null && stats.expectancyR > 0);
  assert.ok(stats.netDollarPnl !== null);
});

test('convertReplayRunsToJournalTrades imports unique runs and deduplicates', () => {
  const runs = [
    {
      id: 'run-1',
      symbol: 'SPY',
      startDate: '2024-01-03',
      endDate: '2024-01-19',
      actions: 'BKKKS',
      totalReturnPct: 4.5,
      maxDrawdownPct: 1.2,
      vsBuyAndHoldPct: 1.8,
      tradesCount: 1,
      savedAt: '2026-12-31T10:00:00Z',
    },
  ];
  const first = convertReplayRunsToJournalTrades(runs, []);
  assert.equal(first.length, 1);
  assert.equal(first[0].source, 'bar-replay');
  assert.equal(calculateRMultiple(first[0].direction, first[0].entry, first[0].stop, first[0].exit), 2.25);

  const second = convertReplayRunsToJournalTrades(runs, first);
  assert.equal(second.length, 0);
});

test('exportTradesToCsv escapes commas, quotes, and newlines per RFC-4180', () => {
  const csv = exportTradesToCsv([
    {
      id: 't1',
      date: '2026-12-31',
      symbol: 'SPY',
      direction: 'long',
      setup: 'Breakout',
      entry: 500,
      stop: 498,
      exit: 504,
      shares: 10,
      followedPlan: true,
      note: 'Held "key" level, exited cleanly',
    },
  ]);
  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 2);
  assert.match(lines[1], /"Held ""key"" level, exited cleanly"/);
  assert.match(lines[1], /,2\.00,40\.00,Yes,/);
});
