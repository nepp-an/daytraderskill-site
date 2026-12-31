import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DAILY_QUIZ_LENGTH,
  OUTCOME_BARS,
  PATTERN_IDS,
  WINDOW_BARS,
  buildPatternPool,
  buildQuizShareParams,
  getDailyNumber,
  getDailyQuizSet,
  parseQuizShareParams,
} from './candlestick-quiz.ts';

function loadBars() {
  const root = process.cwd();
  return {
    SPY: JSON.parse(fs.readFileSync(path.join(root, 'public/data/bars/spy.json'), 'utf8')),
    QQQ: JSON.parse(fs.readFileSync(path.join(root, 'public/data/bars/qqq.json'), 'utf8')),
    AAPL: JSON.parse(fs.readFileSync(path.join(root, 'public/data/bars/aapl.json'), 'utf8')),
    NVDA: JSON.parse(fs.readFileSync(path.join(root, 'public/data/bars/nvda.json'), 'utf8')),
  };
}

test('buildPatternPool finds >= 40 real instances covering all 8 classic patterns from 2022-2025 bars', () => {
  const pool = buildPatternPool(loadBars());
  assert.ok(pool.length >= 40, `Expected >= 40 real puzzles, got ${pool.length}`);

  const counts = Object.fromEntries(PATTERN_IDS.map((id) => [id, 0]));
  for (const puzzle of pool) {
    counts[puzzle.patternId] += 1;
    assert.equal(puzzle.bars.length, WINDOW_BARS);
    assert.equal(puzzle.outcomeBars.length, OUTCOME_BARS);
    assert.ok(puzzle.hint1.length > 15);
    assert.ok(puzzle.hint2.length > 15);
    assert.ok(puzzle.hint3.length > 15);
  }

  for (const id of PATTERN_IDS) {
    assert.ok(counts[id] >= 3, `Expected >= 3 real instances for ${id}, got ${counts[id]}`);
  }
});

test('getDailyQuizSet is deterministic and produces 5 distinct patterns with 4 options each', () => {
  const pool = buildPatternPool(loadBars());
  const setA = getDailyQuizSet(pool, '2026-12-31');
  const setB = getDailyQuizSet(pool, '2026-12-31');
  const setNext = getDailyQuizSet(pool, '2027-01-01');

  assert.equal(setA.length, DAILY_QUIZ_LENGTH);
  assert.deepEqual(
    setA.map((r) => r.puzzle.id),
    setB.map((r) => r.puzzle.id)
  );
  assert.notDeepEqual(
    setA.map((r) => r.puzzle.id),
    setNext.map((r) => r.puzzle.id)
  );

  const uniquePatterns = new Set(setA.map((r) => r.puzzle.patternId));
  assert.equal(uniquePatterns.size, DAILY_QUIZ_LENGTH);

  for (const round of setA) {
    assert.equal(round.options.length, 4);
    assert.equal(new Set(round.options).size, 4);
    assert.ok(round.options.includes(round.puzzle.patternId));
  }
});

test('share URL params encode, parse, and reject invalid inputs', () => {
  const qs = buildQuizShareParams('2026-12-31', 4, 2);
  assert.equal(qs, 'd=2026-12-31&s=4&h=2');
  assert.deepEqual(parseQuizShareParams('?' + qs), { date: '2026-12-31', score: 4, hints: 2 });
  assert.equal(parseQuizShareParams('?d=bad&s=4&h=2'), null);
  assert.equal(parseQuizShareParams('?d=2026-12-31&s=9&h=2'), null);
  assert.equal(getDailyNumber('2026-12-31'), 1);
});
