import type { BarTuple, ReplaySymbol } from './bar-replay';
const QUIZ_SYMBOLS: readonly ReplaySymbol[] = ['SPY', 'QQQ', 'AAPL', 'NVDA'];

export const PATTERN_IDS = [
  'bullish-engulfing',
  'bearish-engulfing',
  'hammer',
  'shooting-star',
  'doji',
  'morning-star',
  'evening-star',
  'inside-bar',
] as const;

export type PatternId = (typeof PATTERN_IDS)[number];

export type PatternMeta = {
  id: PatternId;
  name: string;
  candles: number;
  bias: 'Bullish reversal' | 'Bearish reversal' | 'Indecision' | 'Consolidation';
  structure: string;
  typicalContext: string;
  failureMode: string;
  hint2: string;
  hint3: string;
  explanation: string;
};

export const PATTERN_CATALOG: Record<PatternId, PatternMeta> = {
  'bullish-engulfing': {
    id: 'bullish-engulfing',
    name: 'Bullish Engulfing',
    candles: 2,
    bias: 'Bullish reversal',
    structure: 'Small red bar followed by a larger green body that wraps the prior body.',
    typicalContext: 'After a short pullback or downswing into support.',
    failureMode: 'Fails in steep downtrends when buyers only cover shorts for one session.',
    hint2: 'Compare the last two real bodies: the final green body completely wraps the previous red body.',
    hint3: 'This is a 2-bar bullish reversal pattern appearing after recent selling pressure.',
    explanation:
      'Sellers controlled the prior session, then buyers stepped in on the highlighted bar and closed well above the previous open. That full body wrap marks a clean shift in short-term control.',
  },
  'bearish-engulfing': {
    id: 'bearish-engulfing',
    name: 'Bearish Engulfing',
    candles: 2,
    bias: 'Bearish reversal',
    structure: 'Small green bar followed by a larger red body that wraps the prior body.',
    typicalContext: 'After a rally or upswing into resistance.',
    failureMode: 'Gets squeezed quickly in strong bull trends if follow-through volume dries up.',
    hint2: 'Look at the last two real bodies: the final red body completely swallows the previous green body.',
    hint3: 'This is a 2-bar bearish reversal pattern forming after an upward move.',
    explanation:
      'Price opened near or above the prior close and then sold off through the entire previous green body. The full wrap shows supply overwhelming late buyers.',
  },
  hammer: {
    id: 'hammer',
    name: 'Hammer',
    candles: 1,
    bias: 'Bullish reversal',
    structure: 'Small body near the top of the range with a lower wick at least 2x the body.',
    typicalContext: 'At a local swing low after several down sessions.',
    failureMode: 'Breaks down fast if the next session loses the hammer low.',
    hint2: 'Measure the shadows on the final bar: the lower wick is more than twice the real body, with almost no upper wick.',
    hint3: 'This is a single-candle bullish reversal signal after a downswing.',
    explanation:
      'Sellers pushed price sharply lower intraday, but buyers bid it back near the session high before the close. The long lower tail shows active demand rejecting lower prices.',
  },
  'shooting-star': {
    id: 'shooting-star',
    name: 'Shooting Star',
    candles: 1,
    bias: 'Bearish reversal',
    structure: 'Small body near the bottom of the range with an upper wick at least 2x the body.',
    typicalContext: 'At a local swing high after a multi-day advance.',
    failureMode: 'Strong trend leaders often pause one day and then push straight through the wick high.',
    hint2: 'Check the shadows on the final bar: the upper wick is more than twice the real body, while the close sits near the low.',
    hint3: 'This is a single-candle bearish reversal signal after an upswing.',
    explanation:
      'Buyers drove price higher during the session, only for sellers to erase most of the gain before the close. That long upper wick marks overhead supply rejecting the breakout.',
  },
  doji: {
    id: 'doji',
    name: 'Doji',
    candles: 1,
    bias: 'Indecision',
    structure: 'Open and close are nearly identical, leaving a razor-thin body with wicks on both sides.',
    typicalContext: 'After a directional move or right at a major pivot level.',
    failureMode: 'Meaningless in the middle of choppy sideways ranges with no prior trend.',
    hint2: 'Look at the real body on the highlighted candle: the open and close are almost the exact same price, with tails above and below.',
    hint3: 'This is a single-candle indecision pattern showing a stalemate between buyers and sellers.',
    explanation:
      'Neither side held control by the closing bell despite intraday movement in both directions. A Doji does not predict direction by itself — it warns that the prior push has paused.',
  },
  'morning-star': {
    id: 'morning-star',
    name: 'Morning Star',
    candles: 3,
    bias: 'Bullish reversal',
    structure: 'Large red bar, small-bodied pause bar, then a strong green bar closing past the first bar midpoint.',
    typicalContext: 'At the end of a pullback or short-term selloff.',
    failureMode: 'Weak third-bar closes or low conviction bounce into heavy overhead resistance.',
    hint2: 'Read the last 3 candles as a sequence: a strong red bar, a small pause candle in the middle, then a strong green recovery bar.',
    hint3: 'This is a 3-candle bullish reversal sequence transitioning from selling to buying.',
    explanation:
      'Selling momentum peaked on bar 1, stalled into a narrow-body pause on bar 2, and flipped decisively on bar 3 as buyers reclaimed more than half of the first bar.',
  },
  'evening-star': {
    id: 'evening-star',
    name: 'Evening Star',
    candles: 3,
    bias: 'Bearish reversal',
    structure: 'Large green bar, small-bodied stall bar, then a strong red bar closing past the first bar midpoint.',
    typicalContext: 'After an extended upswing or short-term rally.',
    failureMode: 'Dip buyers can invalidate the sequence if price quickly reclaims the middle bar high.',
    hint2: 'Read the last 3 candles together: a strong green push, a small hesitation candle, then a sharp red bar cutting back through the first bar.',
    hint3: 'This is a 3-candle bearish reversal sequence marking fading upside momentum.',
    explanation:
      'Upside momentum ran out of steam on the small middle bar, and sellers confirmed the shift on bar 3 by closing deep inside the first green candle.',
  },
  'inside-bar': {
    id: 'inside-bar',
    name: 'Inside Bar',
    candles: 2,
    bias: 'Consolidation',
    structure: 'Second candle high and low stay completely inside the prior mother bar range.',
    typicalContext: 'Pause after an expansion bar, setting up a breakout in either direction.',
    failureMode: 'False breakouts out of one side that immediately snap back through the mother bar.',
    hint2: 'Compare the high and low of the final bar against the bar right before it: the entire range fits inside the prior candle.',
    hint3: 'This is a 2-bar volatility-contraction (consolidation) pattern rather than a directional reversal.',
    explanation:
      'Price coiled inside the previous session high-to-low range, showing compressed volatility. Traders watch for a clean break beyond the mother bar rather than guessing direction early.',
  },
};

export const WINDOW_BARS = 12;
export const OUTCOME_BARS = 3;
export const DAILY_QUIZ_LENGTH = 5;
export const QUIZ_EPOCH_UTC = '2026-12-30'; // 2026-12-31 => Daily #1
export const QUIZ_STORAGE_KEY = 'dts_candle_quiz_v1';

export type QuizPuzzle = {
  id: string;
  symbol: ReplaySymbol;
  endIndex: number;
  date: string;
  patternId: PatternId;
  patternLength: number;
  bars: readonly BarTuple[]; // 12 bars ending at endIndex
  outcomeBars: readonly BarTuple[]; // next 3 bars after endIndex
  outcome3dPct: number;
  hint1: string;
  hint2: string;
  hint3: string;
  quality: number;
};

export type QuizRound = {
  puzzle: QuizPuzzle;
  options: readonly PatternId[]; // 4 options including puzzle.patternId
};

export type SharedQuizResult = {
  date: string;
  score: number;
  hints: number;
};

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function barMetrics(bar: BarTuple) {
  const [, open, high, low, close] = bar;
  const range = Math.max(high - low, 0.0001);
  const body = Math.abs(close - open);
  const bodyTop = Math.max(open, close);
  const bodyBottom = Math.min(open, close);
  const upperWick = Math.max(0, high - bodyTop);
  const lowerWick = Math.max(0, bodyBottom - low);
  const isGreen = close > open;
  const isRed = close < open;
  const bodyRatio = body / range;
  return {
    open,
    high,
    low,
    close,
    range,
    body,
    bodyTop,
    bodyBottom,
    upperWick,
    lowerWick,
    isGreen,
    isRed,
    bodyRatio,
  };
}

function priorTrendPct(bars: readonly BarTuple[], endIndex: number, patternLength: number): number {
  const refIdx = endIndex - patternLength;
  const startIdx = Math.max(0, refIdx - 5);
  const startClose = bars[startIdx][4];
  const refClose = bars[refIdx][4];
  if (!startClose) return 0;
  return ((refClose - startClose) / startClose) * 100;
}

function buildTrendHint(trendPct: number, patternLength: number): string {
  const targetLabel = patternLength === 1 ? 'highlighted candle' : `highlighted ${patternLength}-bar sequence`;
  if (trendPct <= -1.2) {
    return `Look at the prior 5 sessions before the ${targetLabel}: price was trending lower (down ${Math.abs(round2(trendPct))}%).`;
  }
  if (trendPct >= 1.2) {
    return `Look at the prior 5 sessions before the ${targetLabel}: price was pushing higher (up ${round2(trendPct)}%).`;
  }
  return `Look at the prior 5 sessions before the ${targetLabel}: price moved in a tight range before this bar formed.`;
}

function avgRange(bars: readonly BarTuple[], endIndex: number): number {
  let sum = 0;
  let count = 0;
  for (let i = Math.max(0, endIndex - 10); i < endIndex; i++) {
    sum += bars[i][2] - bars[i][3];
    count += 1;
  }
  return count > 0 ? sum / count : 1;
}

function detectPatternAt(
  bars: readonly BarTuple[],
  i: number
): { patternId: PatternId; quality: number } | null {
  const cur = barMetrics(bars[i]);
  const prev = barMetrics(bars[i - 1]);
  const prev2 = barMetrics(bars[i - 2]);
  const avgR = Math.max(avgRange(bars, i), 0.01);

  // 1. Morning Star (3 bars)
  const trend3 = priorTrendPct(bars, i, 3);
  if (
    trend3 <= -1.0 &&
    prev2.isRed &&
    prev2.bodyRatio >= 0.5 &&
    prev2.range >= avgR * 0.75 &&
    prev.bodyRatio <= 0.35 &&
    prev.body <= prev2.body * 0.45 &&
    cur.isGreen &&
    cur.bodyRatio >= 0.5 &&
    cur.close > (prev2.open + prev2.close) / 2
  ) {
    const quality = cur.bodyRatio + prev2.bodyRatio + Math.min(2, Math.abs(trend3) / 3);
    return { patternId: 'morning-star', quality };
  }

  // 2. Evening Star (3 bars)
  if (
    trend3 >= 1.0 &&
    prev2.isGreen &&
    prev2.bodyRatio >= 0.5 &&
    prev2.range >= avgR * 0.75 &&
    prev.bodyRatio <= 0.35 &&
    prev.body <= prev2.body * 0.45 &&
    cur.isRed &&
    cur.bodyRatio >= 0.5 &&
    cur.close < (prev2.open + prev2.close) / 2
  ) {
    const quality = cur.bodyRatio + prev2.bodyRatio + Math.min(2, Math.abs(trend3) / 3);
    return { patternId: 'evening-star', quality };
  }

  // 3. Bullish Engulfing (2 bars)
  const trend2 = priorTrendPct(bars, i, 2);
  if (
    trend2 <= -1.0 &&
    prev.isRed &&
    prev.bodyRatio >= 0.28 &&
    cur.isGreen &&
    cur.bodyRatio >= 0.55 &&
    cur.open <= prev.close * 1.001 &&
    cur.close >= prev.open * 0.999 &&
    cur.body >= prev.body * 1.15
  ) {
    const quality = cur.body / Math.max(prev.body, 0.01) + cur.bodyRatio;
    return { patternId: 'bullish-engulfing', quality };
  }

  // 4. Bearish Engulfing (2 bars)
  if (
    trend2 >= 1.0 &&
    prev.isGreen &&
    prev.bodyRatio >= 0.28 &&
    cur.isRed &&
    cur.bodyRatio >= 0.55 &&
    cur.open >= prev.close * 0.999 &&
    cur.close <= prev.open * 1.001 &&
    cur.body >= prev.body * 1.15
  ) {
    const quality = cur.body / Math.max(prev.body, 0.01) + cur.bodyRatio;
    return { patternId: 'bearish-engulfing', quality };
  }

  // 5. Hammer (1 bar)
  const trend1 = priorTrendPct(bars, i, 1);
  if (
    trend1 <= -1.2 &&
    cur.range >= avgR * 0.7 &&
    cur.bodyRatio >= 0.08 &&
    cur.bodyRatio <= 0.34 &&
    cur.lowerWick >= cur.body * 2.1 &&
    cur.upperWick <= cur.range * 0.16 &&
    cur.low <= Math.min(bars[i - 1][3], bars[i - 2][3], bars[i - 3][3]) * 1.002
  ) {
    const quality = cur.lowerWick / Math.max(cur.body, 0.01) + Math.min(2, Math.abs(trend1) / 3);
    return { patternId: 'hammer', quality };
  }

  // 6. Shooting Star (1 bar)
  if (
    trend1 >= 1.2 &&
    cur.range >= avgR * 0.7 &&
    cur.bodyRatio >= 0.08 &&
    cur.bodyRatio <= 0.34 &&
    cur.upperWick >= cur.body * 2.1 &&
    cur.lowerWick <= cur.range * 0.16 &&
    cur.high >= Math.max(bars[i - 1][2], bars[i - 2][2], bars[i - 3][2]) * 0.998
  ) {
    const quality = cur.upperWick / Math.max(cur.body, 0.01) + Math.min(2, Math.abs(trend1) / 3);
    return { patternId: 'shooting-star', quality };
  }

  // 7. Doji (1 bar)
  if (
    cur.range >= avgR * 0.75 &&
    cur.bodyRatio <= 0.075 &&
    cur.upperWick >= cur.range * 0.28 &&
    cur.lowerWick >= cur.range * 0.28
  ) {
    const symmetry = 1 - Math.abs(cur.upperWick - cur.lowerWick) / cur.range;
    const quality = (1 - cur.bodyRatio * 10) + symmetry + Math.min(1, cur.range / avgR);
    return { patternId: 'doji', quality };
  }

  // 8. Inside Bar (2 bars)
  if (
    prev.range >= avgR * 1.05 &&
    cur.high < prev.high * 0.999 &&
    cur.low > prev.low * 1.001 &&
    cur.range <= prev.range * 0.62 &&
    cur.range >= prev.range * 0.22
  ) {
    const compression = 1 - cur.range / prev.range;
    const quality = compression + Math.min(1.5, prev.range / avgR);
    return { patternId: 'inside-bar', quality };
  }

  return null;
}

/**
 * Scans the real 2022–2025 SPY/QQQ/AAPL/NVDA static OHLC bars and returns a curated,
 * balanced, non-overlapping pool of unmistakable candlestick pattern puzzles.
 */
export function buildPatternPool(
  barsBySymbol: Record<ReplaySymbol, readonly BarTuple[]>,
  maxPerPattern = 12
): QuizPuzzle[] {
  const candidatesByPattern: Record<PatternId, QuizPuzzle[]> = {
    'bullish-engulfing': [],
    'bearish-engulfing': [],
    hammer: [],
    'shooting-star': [],
    doji: [],
    'morning-star': [],
    'evening-star': [],
    'inside-bar': [],
  };

  for (const symbol of QUIZ_SYMBOLS) {
    const bars = barsBySymbol[symbol];
    if (!bars || bars.length < WINDOW_BARS + OUTCOME_BARS + 2) continue;
    const minIdx = WINDOW_BARS - 1;
    const maxIdx = bars.length - 1 - OUTCOME_BARS;

    for (let i = minIdx; i <= maxIdx; i++) {
      const match = detectPatternAt(bars, i);
      if (!match) continue;
      const meta = PATTERN_CATALOG[match.patternId];
      const windowBars = bars.slice(i - (WINDOW_BARS - 1), i + 1);
      const outcomeBars = bars.slice(i + 1, i + 1 + OUTCOME_BARS);
      const endClose = bars[i][4];
      const outcomeClose = outcomeBars[outcomeBars.length - 1][4];
      const outcome3dPct = endClose > 0 ? round2(((outcomeClose - endClose) / endClose) * 100) : 0;
      const trendPct = priorTrendPct(bars, i, meta.candles);

      candidatesByPattern[match.patternId].push({
        id: `${symbol}-${bars[i][0]}-${match.patternId}`,
        symbol,
        endIndex: i,
        date: bars[i][0],
        patternId: match.patternId,
        patternLength: meta.candles,
        bars: windowBars,
        outcomeBars,
        outcome3dPct,
        hint1: buildTrendHint(trendPct, meta.candles),
        hint2: meta.hint2,
        hint3: meta.hint3,
        quality: round2(match.quality),
      });
    }
  }

  // Pick top quality non-overlapping instances per pattern (min 12-bar spacing per symbol)
  const pool: QuizPuzzle[] = [];
  for (const patternId of PATTERN_IDS) {
    const sorted = [...candidatesByPattern[patternId]].sort((a, b) => {
      if (b.quality !== a.quality) return b.quality - a.quality;
      return a.id.localeCompare(b.id);
    });

    const chosen: QuizPuzzle[] = [];
    for (const candidate of sorted) {
      if (chosen.length >= maxPerPattern) break;
      const overlaps = chosen.some(
        (c) => c.symbol === candidate.symbol && Math.abs(c.endIndex - candidate.endIndex) < 12
      );
      if (!overlaps) {
        chosen.push(candidate);
      }
    }
    pool.push(...chosen);
  }

  return pool;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: PatternId, rng: () => number): PatternId[] {
  const distractors = shuffleWithRng(
    PATTERN_IDS.filter((id) => id !== correct),
    rng
  ).slice(0, 3);
  return shuffleWithRng([correct, ...distractors], rng);
}

export function getUtcDateString(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function getDailyNumber(dateStr: string): number {
  const epochMs = Date.parse(`${QUIZ_EPOCH_UTC}T00:00:00Z`);
  const targetMs = Date.parse(`${dateStr}T00:00:00Z`);
  if (!Number.isFinite(epochMs) || !Number.isFinite(targetMs)) return 1;
  const diffDays = Math.floor((targetMs - epochMs) / 86400000);
  return Math.max(1, diffDays);
}

/**
 * Selects a deterministic 5-puzzle daily challenge for a given YYYY-MM-DD date.
 * Guarantees 5 distinct pattern types per daily set.
 */
export function getDailyQuizSet(pool: readonly QuizPuzzle[], dateStr: string): QuizRound[] {
  const rng = mulberry32(hashSeed(`dts-candle-daily-${dateStr}`));
  const byPattern = new Map<PatternId, QuizPuzzle[]>();
  for (const p of pool) {
    const arr = byPattern.get(p.patternId) ?? [];
    arr.push(p);
    byPattern.set(p.patternId, arr);
  }

  const availablePatterns = PATTERN_IDS.filter((id) => (byPattern.get(id)?.length ?? 0) > 0);
  const pickedPatterns = shuffleWithRng(availablePatterns, rng).slice(0, DAILY_QUIZ_LENGTH);

  return pickedPatterns.map((patternId) => {
    const list = byPattern.get(patternId)!;
    const puzzle = list[Math.floor(rng() * list.length)];
    return {
      puzzle,
      options: buildOptions(puzzle.patternId, rng),
    };
  });
}

export function getRandomQuizSet(
  pool: readonly QuizPuzzle[],
  rng: () => number = Math.random
): QuizRound[] {
  const byPattern = new Map<PatternId, QuizPuzzle[]>();
  for (const p of pool) {
    const arr = byPattern.get(p.patternId) ?? [];
    arr.push(p);
    byPattern.set(p.patternId, arr);
  }
  const availablePatterns = PATTERN_IDS.filter((id) => (byPattern.get(id)?.length ?? 0) > 0);
  const pickedPatterns = shuffleWithRng(availablePatterns, rng).slice(0, DAILY_QUIZ_LENGTH);

  return pickedPatterns.map((patternId) => {
    const list = byPattern.get(patternId)!;
    const puzzle = list[Math.floor(rng() * list.length)];
    return {
      puzzle,
      options: buildOptions(puzzle.patternId, rng),
    };
  });
}

export function buildQuizShareParams(date: string, score: number, hints: number): string {
  const params = new URLSearchParams();
  params.set('d', date);
  params.set('s', String(Math.max(0, Math.min(DAILY_QUIZ_LENGTH, Math.round(score)))));
  params.set('h', String(Math.max(0, Math.min(DAILY_QUIZ_LENGTH * 3, Math.round(hints)))));
  return params.toString();
}

export function parseQuizShareParams(search: string): SharedQuizResult | null {
  const params = new URLSearchParams(search);
  const d = params.get('d');
  const sRaw = params.get('s');
  const hRaw = params.get('h');
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
  if (sRaw == null || hRaw == null) return null;
  const score = Number(sRaw);
  const hints = Number(hRaw);
  if (
    !Number.isInteger(score) ||
    score < 0 ||
    score > DAILY_QUIZ_LENGTH ||
    !Number.isInteger(hints) ||
    hints < 0 ||
    hints > DAILY_QUIZ_LENGTH * 3
  ) {
    return null;
  }
  return { date: d, score, hints };
}
