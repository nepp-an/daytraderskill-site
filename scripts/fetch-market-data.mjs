#!/usr/bin/env node
/**
 * Downloads delayed daily OHLC bars for the day trading simulator.
 * Run: node scripts/fetch-market-data.mjs
 * Writes public/market-data/{SYMBOL}.json and index.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'public', 'market-data');
const symbols = ['AAPL', 'MSFT', 'SPY', 'QQQ', 'TSLA', 'NVDA', 'AMZN', 'META', 'GOOGL', 'AMD'];

async function fetchSymbol(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol,
  )}?interval=1d&range=1y`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; DayTraderSkillBot/1.0; educational)',
      Accept: 'application/json',
    },
  });
  if (!res.ok) throw new Error(`${symbol} HTTP ${res.status}`);
  const json = await res.json();
  const result = json?.chart?.result?.[0];
  if (!result) throw new Error(`${symbol} empty chart`);
  const ts = result.timestamp || [];
  const q = result.indicators?.quote?.[0] || {};
  const bars = [];
  for (let i = 0; i < ts.length; i++) {
    const o = q.open?.[i];
    const h = q.high?.[i];
    const l = q.low?.[i];
    const c = q.close?.[i];
    const v = q.volume?.[i];
    if (![o, h, l, c].every((x) => Number.isFinite(x))) continue;
    bars.push({
      date: new Date(ts[i] * 1000).toISOString().slice(0, 10),
      open: Math.round(o * 100) / 100,
      high: Math.round(h * 100) / 100,
      low: Math.round(l * 100) / 100,
      close: Math.round(c * 100) / 100,
      volume: Number.isFinite(v) ? Math.round(v) : 0,
    });
  }
  const payload = {
    symbol,
    source: 'Yahoo Finance chart API (delayed daily OHLC)',
    interval: '1d',
    fetchedAt: new Date().toISOString(),
    currency: result.meta?.currency || 'USD',
    exchangeName: result.meta?.exchangeName || null,
    bars,
  };
  fs.writeFileSync(path.join(outDir, `${symbol}.json`), JSON.stringify(payload));
  return bars.length;
}

fs.mkdirSync(outDir, { recursive: true });
const index = [];
for (const symbol of symbols) {
  const n = await fetchSymbol(symbol);
  console.log(symbol, n);
  index.push({ symbol, file: `/market-data/${symbol}.json`, bars: n });
  await new Promise((r) => setTimeout(r, 400));
}
fs.writeFileSync(
  path.join(outDir, 'index.json'),
  JSON.stringify(
    {
      updatedAt: new Date().toISOString(),
      note: 'Delayed daily OHLC snapshots for the day trading simulator. Not live quotes.',
      symbols: index,
    },
    null,
    2,
  ),
);
console.log('wrote', index.length, 'symbols to', outDir);
