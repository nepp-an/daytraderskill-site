#!/usr/bin/env node
/**
 * Build-time fetcher for Historical Bar Replay daily OHLC bars (2022-01-01 to 2025-12-31).
 * Run: node scripts/fetch-replay-bars.mjs
 * Writes public/data/bars/{spy,qqq,aapl,nvda}.json as arrays of [date, open, high, low, close].
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'public', 'data', 'bars');
const SYMBOLS = ['SPY', 'QQQ', 'AAPL', 'NVDA'];
const START_DATE = '2022-01-01';
const END_DATE = '2025-12-31';

// UTC epoch seconds covering 2022-01-01 00:00:00Z through 2026-01-02 00:00:00Z
const PERIOD1 = Math.floor(Date.UTC(2022, 0, 1) / 1000);
const PERIOD2 = Math.floor(Date.UTC(2026, 0, 2) / 1000);

function round2(n) {
  return Math.round(n * 100) / 100;
}

async function fetchYahoo(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol,
  )}?interval=1d&period1=${PERIOD1}&period2=${PERIOD2}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; DayTraderSkillBot/1.0; educational)',
      Accept: 'application/json',
    },
  });
  if (!res.ok) throw new Error(`Yahoo ${symbol} HTTP ${res.status}`);
  const json = await res.json();
  const result = json?.chart?.result?.[0];
  if (!result) throw new Error(`Yahoo ${symbol} empty chart`);
  const ts = result.timestamp || [];
  const q = result.indicators?.quote?.[0] || {};
  const byDate = new Map();
  for (let i = 0; i < ts.length; i++) {
    const o = q.open?.[i];
    const h = q.high?.[i];
    const l = q.low?.[i];
    const c = q.close?.[i];
    if (![o, h, l, c].every((x) => Number.isFinite(x) && x > 0)) continue;
    // Use US Eastern date (UTC-5 / UTC-4) or UTC date — Yahoo daily timestamps are 14:30/13:30 UTC (market open), so UTC date equals US trading date.
    const date = new Date(ts[i] * 1000).toISOString().slice(0, 10);
    if (date < START_DATE || date > END_DATE) continue;
    const open = round2(o);
    const close = round2(c);
    const high = Math.max(round2(h), open, close);
    const low = Math.min(round2(l), open, close);
    byDate.set(date, [date, open, high, low, close]);
  }
  return Array.from(byDate.values()).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

async function fetchStooq(symbol) {
  const url = `https://stooq.com/q/d/l/?s=${symbol.toLowerCase()}.us&d1=20220101&d2=20251231&i=d`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DayTraderSkillBot/1.0; educational)' },
  });
  if (!res.ok) throw new Error(`Stooq ${symbol} HTTP ${res.status}`);
  const text = await res.text();
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 100) throw new Error(`Stooq ${symbol} too few rows: ${lines.length}`);
  const byDate = new Map();
  for (let i = 1; i < lines.length; i++) {
    const [date, oStr, hStr, lStr, cStr] = lines[i].split(',');
    if (!date || date < START_DATE || date > END_DATE) continue;
    const o = Number(oStr);
    const h = Number(hStr);
    const l = Number(lStr);
    const c = Number(cStr);
    if (![o, h, l, c].every((x) => Number.isFinite(x) && x > 0)) continue;
    const open = round2(o);
    const close = round2(c);
    const high = Math.max(round2(h), open, close);
    const low = Math.min(round2(l), open, close);
    byDate.set(date, [date, open, high, low, close]);
  }
  return Array.from(byDate.values()).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

fs.mkdirSync(outDir, { recursive: true });

for (const symbol of SYMBOLS) {
  let bars;
  let source = 'yahoo';
  try {
    bars = await fetchYahoo(symbol);
  } catch (err) {
    console.warn(`Yahoo failed for ${symbol} (${err.message}), trying Stooq...`);
    source = 'stooq';
    bars = await fetchStooq(symbol);
  }
  if (bars.length < 950) {
    throw new Error(`${symbol} returned only ${bars.length} bars`);
  }
  const outPath = path.join(outDir, `${symbol.toLowerCase()}.json`);
  fs.writeFileSync(outPath, JSON.stringify(bars) + '\n');
  const first = bars[0];
  const last = bars[bars.length - 1];
  console.log(`${symbol} (${source}): ${bars.length} bars | ${first[0]} (${first[4]}) -> ${last[0]} (${last[4]})`);
  await new Promise((r) => setTimeout(r, 300));
}
