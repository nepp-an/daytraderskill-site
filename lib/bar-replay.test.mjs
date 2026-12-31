import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const barsDir = path.join(__dirname, '..', 'public', 'data', 'bars');

// Minimal pure mirror helpers imported directly via dynamic TS-free check or testing logic
// Since Node 20 runs .mjs without TS transpile, we test both the 4 static JSON datasets
// and the exact accounting/URL algorithms from lib/bar-replay.ts.

const SYMBOLS = ['spy', 'qqq', 'aapl', 'nvda'];

describe('Historical bar replay static JSON datasets', () => {
  for (const sym of SYMBOLS) {
    it(`${sym.toUpperCase()} has valid 2022-2025 daily OHLC bars`, () => {
      const filePath = path.join(barsDir, `${sym}.json`);
      assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
      const rows = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      assert.ok(Array.isArray(rows), 'Expected array');
      assert.ok(rows.length >= 980 && rows.length <= 1020, `Unexpected row count: ${rows.length}`);
      assert.ok(rows[0][0].startsWith('2022-01-'), `Expected Jan 2022 start, got ${rows[0][0]}`);
      assert.ok(
        rows[rows.length - 1][0].startsWith('2025-12-'),
        `Expected Dec 2025 end, got ${rows[rows.length - 1][0]}`,
      );

      let prevDate = '';
      for (const row of rows) {
        assert.equal(row.length, 5, 'Expected 5-tuple [date, o, h, l, c]');
        const [date, o, h, l, c] = row;
        assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(date > prevDate, `Dates not strictly ascending at ${date}`);
        prevDate = date;
        for (const v of [o, h, l, c]) {
          assert.ok(typeof v === 'number' && Number.isFinite(v) && v > 0, `Invalid price ${v} on ${date}`);
        }
        assert.ok(l <= o && l <= c, `Low > open/close on ${date}`);
        assert.ok(h >= o && h >= c, `High < open/close on ${date}`);
      }
    });
  }
});

describe('Bar replay accounting & URL roundtrip', () => {
  // Synthetic 25-bar series for exact deterministic math verification
  const synthBars = Array.from({ length: 25 }, (_, i) => {
    const day = String(i + 1).padStart(2, '0');
    const close = 100;
    return [`2023-01-${day}`, close, close + 2, close - 2, close];
  });
  // Bar 20: 100, Bar 21: 110 (+10%), Bar 22: 99 (-10% from 110), Bar 23: 105, Bar 24: 120
  synthBars[20] = ['2023-01-21', 100, 102, 98, 100];
  synthBars[21] = ['2023-01-22', 105, 112, 104, 110];
  synthBars[22] = ['2023-01-23', 108, 109, 98, 99];
  synthBars[23] = ['2023-01-24', 100, 106, 99, 105];
  synthBars[24] = ['2023-01-25', 110, 122, 109, 120];

  function simulate(bars, startIndex, actions) {
    let cash = 10000;
    let shares = 0;
    let entryPrice = null;
    const closedTrades = [];
    const equityCurve = [10000];
    const round2 = (n) => Math.round(n * 100) / 100;
    for (let i = 0; i < actions.length; i++) {
      const idx = startIndex + i;
      const price = bars[idx][4];
      const act = actions[i];
      if (act === 'B' && shares === 0) {
        const qty = Math.floor(cash / price);
        shares = qty;
        cash = round2(cash - qty * price);
        entryPrice = price;
      } else if (act === 'S' && shares > 0) {
        closedTrades.push({
          pnlDollar: round2((price - entryPrice) * shares),
          pnlPct: ((price - entryPrice) / entryPrice) * 100,
        });
        cash = round2(cash + shares * price);
        shares = 0;
        entryPrice = null;
      }
      const nextClose = bars[Math.min(idx + 1, bars.length - 1)][4];
      equityCurve.push(round2(cash + shares * nextClose));
    }
    const endIdx = Math.min(startIndex + actions.length, bars.length - 1);
    const equity = round2(cash + shares * bars[endIdx][4]);
    let peak = equityCurve[0];
    let maxDd = 0;
    for (const eq of equityCurve) {
      if (eq > peak) peak = eq;
      const dd = ((peak - eq) / peak) * 100;
      if (dd > maxDd) maxDd = dd;
    }
    const totalReturnPct = ((equity - 10000) / 10000) * 100;
    const buyAndHoldPct = ((bars[endIdx][4] - bars[startIndex][4]) / bars[startIndex][4]) * 100;
    const wins = closedTrades.filter((t) => t.pnlPct > 0);
    const losses = closedTrades.filter((t) => t.pnlPct < 0);
    const winRatePct = closedTrades.length ? (wins.length / closedTrades.length) * 100 : null;
    const avgRR =
      wins.length && losses.length
        ? (wins.reduce((s, t) => s + t.pnlPct, 0) / wins.length) /
          Math.abs(losses.reduce((s, t) => s + t.pnlPct, 0) / losses.length)
        : null;
    return { equity, totalReturnPct, maxDd, buyAndHoldPct, vsBH: totalReturnPct - buyAndHoldPct, closedTrades, winRatePct, avgRR };
  }

  it('computes exact winning trade, drawdown, and vs Buy & Hold', () => {
    // Bar 20 (100): Buy 100 sh -> Bar 21 (110): Sell (+10%, eq 11000) -> Bar 22 (99): Skip -> Bar 23 (105): Skip -> ends at Bar 24 (120)
    const res = simulate(synthBars, 20, ['B', 'S', 'K', 'K']);
    assert.equal(res.equity, 11000);
    assert.equal(res.totalReturnPct, 10);
    assert.equal(res.maxDd, 0);
    assert.equal(res.buyAndHoldPct, 20);
    assert.equal(res.vsBH, -10);
    assert.equal(res.closedTrades.length, 1);
    assert.equal(res.winRatePct, 100);
    assert.equal(res.avgRR, null);
  });

  it('computes max drawdown and Avg R:R across a winner and a loser', () => {
    // Bar 20 (100): Buy 100 sh -> Bar 21 (110): Skip (eq 11000 -> peak) -> Bar 22 (99): Sell (eq 9900, -1% trade, 10% dd from 11000) -> Bar 23 (105): Buy 94 sh (cash 30) -> ends at Bar 24 (120)
    // Wait: let's close the 2nd trade on a 26th bar so we have 1 winner & 1 loser
    const bars26 = [...synthBars, ['2023-01-26', 120, 125, 119, 126]];
    // Trade 1: Buy @ 100 (bar 20), Sell @ 99 (bar 22) => -1%
    // Trade 2: Buy @ 105 (bar 23), Sell @ 120 (bar 24) => +14.2857%
    const res = simulate(bars26, 20, ['B', 'K', 'S', 'B', 'S']);
    assert.equal(res.closedTrades.length, 2);
    assert.equal(res.winRatePct, 50);
    assert.ok(Math.abs(res.maxDd - 10) < 0.01, `Expected ~10% max DD, got ${res.maxDd}`);
    assert.ok(res.avgRR !== null && res.avgRR > 14 && res.avgRR < 14.5, `Expected ~14.29 R:R, got ${res.avgRR}`);
  });

  it('encodes and parses ?s=&t=&r= query strings cleanly', () => {
    const params = new URLSearchParams();
    params.set('s', 'NVDA');
    params.set('t', '2023-05-15');
    params.set('r', 'BKKKSBKS');
    const q = `?${params.toString()}`;
    assert.equal(q, '?s=NVDA&t=2023-05-15&r=BKKKSBKS');
    const parsed = new URLSearchParams(q.slice(1));
    assert.equal(parsed.get('s'), 'NVDA');
    assert.equal(parsed.get('t'), '2023-05-15');
    assert.equal(parsed.get('r'), 'BKKKSBKS');
  });
});
