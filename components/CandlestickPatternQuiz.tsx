'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { REPLAY_BARS } from '@/lib/bar-replay-data';
import {
  DAILY_QUIZ_LENGTH,
  PATTERN_CATALOG,
  QUIZ_STORAGE_KEY,
  buildPatternPool,
  buildQuizShareParams,
  getDailyNumber,
  getDailyQuizSet,
  getRandomQuizSet,
  getUtcDateString,
  parseQuizShareParams,
  type PatternId,
  type QuizRound,
  type SharedQuizResult,
} from '@/lib/candlestick-quiz';

type RoundAnswer = {
  selected: PatternId;
  correct: boolean;
  hintsUsed: number;
};

type StoredQuizStats = {
  streak: number;
  lastCompletedDate: string | null;
  completedDates: Record<string, { score: number; hints: number }>;
};

const EMPTY_STATS: StoredQuizStats = {
  streak: 0,
  lastCompletedDate: null,
  completedDates: {},
};

function previousUtcDate(dateStr: string): string {
  const ms = Date.parse(`${dateStr}T00:00:00Z`);
  if (!Number.isFinite(ms)) return '';
  return new Date(ms - 86400000).toISOString().slice(0, 10);
}

function tierBadge(correct: boolean, hintsUsed: number): { label: string; emoji: string; cls: string } {
  if (!correct) return { label: 'Miss', emoji: '🟥', cls: 'miss' };
  if (hintsUsed === 0) return { label: 'Gold (0 hints)', emoji: '🟩', cls: 'gold' };
  if (hintsUsed <= 2) return { label: `Silver (${hintsUsed}h)`, emoji: '🟨', cls: 'silver' };
  return { label: 'Assisted (3h)', emoji: '🟦', cls: 'assisted' };
}

export function CandlestickPatternQuiz() {
  const pool = useMemo(() => buildPatternPool(REPLAY_BARS), []);

  // Use deterministic initial date for SSR stability (0 CLS), then sync to live UTC date on mount
  const [quizDate, setQuizDate] = useState('2026-12-31');
  const [mode, setMode] = useState<'daily' | 'practice'>('daily');
  const [rounds, setRounds] = useState<QuizRound[]>(() => getDailyQuizSet(pool, '2026-12-31'));
  const [roundIdx, setRoundIdx] = useState(0);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [answers, setAnswers] = useState<(RoundAnswer | null)[]>(() =>
    Array(DAILY_QUIZ_LENGTH).fill(null)
  );
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState<StoredQuizStats>(EMPTY_STATS);
  const [sharedChallenge, setSharedChallenge] = useState<SharedQuizResult | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    const utcToday = getUtcDateString();
    const shared = parseQuizShareParams(window.location.search);
    if (shared) {
      setSharedChallenge(shared);
      setQuizDate(shared.date);
      setRounds(getDailyQuizSet(pool, shared.date));
    } else if (utcToday !== '2026-12-31') {
      setQuizDate(utcToday);
      setRounds(getDailyQuizSet(pool, utcToday));
    }

    try {
      const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredQuizStats>;
        setStats({
          streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
          lastCompletedDate:
            typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null,
          completedDates:
            parsed.completedDates && typeof parsed.completedDates === 'object'
              ? parsed.completedDates
              : {},
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, [pool]);

  const currentRound = rounds[roundIdx];
  const currentAnswer = answers[roundIdx];
  const dailyNum = getDailyNumber(quizDate);

  const totalScore = answers.filter((a) => a?.correct).length;
  const totalHints = answers.reduce((acc, a) => acc + (a ? a.hintsUsed : 0), 0);

  function handleRevealHint() {
    if (currentAnswer || hintsRevealed >= 3) return;
    setHintsRevealed((h) => Math.min(3, h + 1));
  }

  function handleSelectOption(option: PatternId) {
    if (!currentRound || currentAnswer) return;
    const correct = option === currentRound.puzzle.patternId;
    const nextAnswers = [...answers];
    nextAnswers[roundIdx] = {
      selected: option,
      correct,
      hintsUsed: hintsRevealed,
    };
    setAnswers(nextAnswers);
  }

  function handleNextRound() {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx(roundIdx + 1);
      setHintsRevealed(0);
      return;
    }

    // Complete quiz & persist daily streak
    setFinished(true);
    if (mode === 'daily') {
      setStats((prev) => {
        const alreadyDone = Boolean(prev.completedDates[quizDate]);
        const nextStreak = alreadyDone
          ? prev.streak
          : prev.lastCompletedDate === previousUtcDate(quizDate)
            ? prev.streak + 1
            : 1;
        const updated: StoredQuizStats = {
          streak: nextStreak,
          lastCompletedDate: alreadyDone ? prev.lastCompletedDate : quizDate,
          completedDates: {
            ...prev.completedDates,
            [quizDate]: { score: totalScore, hints: totalHints },
          },
        };
        try {
          window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage errors
        }
        return updated;
      });
    }
  }

  function startPracticeRandom() {
    setMode('practice');
    setRounds(getRandomQuizSet(pool));
    setRoundIdx(0);
    setHintsRevealed(0);
    setAnswers(Array(DAILY_QUIZ_LENGTH).fill(null));
    setFinished(false);
    setShareFeedback(null);
  }

  function startDailyChallenge() {
    const today = getUtcDateString();
    setMode('daily');
    setQuizDate(today);
    setRounds(getDailyQuizSet(pool, today));
    setRoundIdx(0);
    setHintsRevealed(0);
    setAnswers(Array(DAILY_QUIZ_LENGTH).fill(null));
    setFinished(false);
    setShareFeedback(null);
  }

  async function handleShareResult() {
    const qs = buildQuizShareParams(quizDate, totalScore, totalHints);
    const shareUrl = `https://daytraderskill.com/tools/candlestick-pattern-quiz/?${qs}`;
    const grid = answers
      .map((a) => (a ? tierBadge(a.correct, a.hintsUsed).emoji : '⬜'))
      .join('');
    const label = mode === 'daily' ? `Daily #${dailyNum} (${quizDate})` : 'Practice 5';
    const text = `Candlestick Pattern Quiz — ${label}: ${totalScore}/${DAILY_QUIZ_LENGTH} (${totalHints} hints)\n${grid}\nPlay the same real charts: ${shareUrl}`;

    try {
      await navigator.clipboard.writeText(text);
      setShareFeedback('Copied score + clickable challenge link to clipboard.');
    } catch {
      setShareFeedback(`Share link: ${shareUrl}`);
    }
  }

  function handleDownloadScoreCard() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#0a1017';
    ctx.fillRect(0, 0, 1200, 630);
    ctx.strokeStyle = '#263648';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 1144, 574);

    // Header
    ctx.fillStyle = '#59d39a';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      mode === 'daily'
        ? `DAILY CANDLESTICK PATTERN QUIZ · DAILY #${dailyNum} (${quizDate})`
        : 'CANDLESTICK PATTERN QUIZ · PRACTICE 5',
      68,
      96
    );

    ctx.fillStyle = '#e9f0f7';
    ctx.font = '800 72px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${totalScore} / ${DAILY_QUIZ_LENGTH} Correct`, 68, 190);

    ctx.fillStyle = '#9bafc4';
    ctx.font = '500 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `${totalHints} hint${totalHints === 1 ? '' : 's'} used · Real 2022–2025 SPY, QQQ, AAPL & NVDA daily bars`,
      68,
      244
    );

    // 5-round tiles
    answers.forEach((ans, idx) => {
      const x = 68 + idx * 214;
      const y = 294;
      const w = 194;
      const h = 158;
      const badge = ans ? tierBadge(ans.correct, ans.hintsUsed) : { label: '—', cls: 'miss' };
      ctx.fillStyle =
        badge.cls === 'gold'
          ? '#123326'
          : badge.cls === 'silver'
            ? '#332b14'
            : badge.cls === 'assisted'
              ? '#152940'
              : '#361b1b';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle =
        badge.cls === 'gold'
          ? '#59d39a'
          : badge.cls === 'silver'
            ? '#e5bd6b'
            : badge.cls === 'assisted'
              ? '#8ab8ff'
              : '#ef8c7e';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = '#9bafc4';
      ctx.font = '600 18px system-ui, sans-serif';
      ctx.fillText(`Round ${idx + 1}`, x + 16, y + 34);

      const round = rounds[idx];
      ctx.fillStyle = '#e9f0f7';
      ctx.font = '700 20px system-ui, sans-serif';
      ctx.fillText(round ? PATTERN_CATALOG[round.puzzle.patternId].name : '', x + 16, y + 78);

      ctx.fillStyle = '#9bafc4';
      ctx.font = '500 16px system-ui, sans-serif';
      ctx.fillText(round ? `${round.puzzle.symbol} · ${round.puzzle.date}` : '', x + 16, y + 112);
      ctx.fillText(badge.label, x + 16, y + 140);
    });

    // Footer with clickable URL text
    ctx.fillStyle = '#8ab8ff';
    ctx.font = '700 26px system-ui, -apple-system, sans-serif';
    ctx.fillText('daytraderskill.com/tools/candlestick-pattern-quiz/', 68, 540);
    ctx.fillStyle = '#9bafc4';
    ctx.font = '500 18px system-ui, sans-serif';
    ctx.fillText('Educational only · Not financial advice · Free offline chart quiz', 68, 574);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `candlestick-quiz-${quizDate}-${totalScore}of5.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShareFeedback('Downloaded 1200×630 PNG scorecard (includes site URL).');
  }

  // SVG Candlestick Chart Geometry
  const svgW = 720;
  const svgH = 290;
  const padL = 56;
  const padR = 24;
  const padT = 22;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const puzzle = currentRound?.puzzle;
  const showOutcome = Boolean(currentAnswer);
  const visibleBars = puzzle
    ? showOutcome
      ? [...puzzle.bars, ...puzzle.outcomeBars]
      : [...puzzle.bars]
    : [];

  // Keep fixed 15-slot width so revealing 3 outcome bars doesn't jump layout
  const totalSlots = 15;
  const slotW = plotW / totalSlots;
  const candleW = Math.max(10, Math.min(24, slotW * 0.62));

  let minP = Infinity;
  let maxP = -Infinity;
  for (const bar of visibleBars) {
    if (bar[3] < minP) minP = bar[3];
    if (bar[2] > maxP) maxP = bar[2];
  }
  if (!Number.isFinite(minP) || !Number.isFinite(maxP)) {
    minP = 90;
    maxP = 110;
  }
  const pricePad = Math.max((maxP - minP) * 0.1, 0.5);
  const lo = minP - pricePad;
  const hi = maxP + pricePad;
  const span = Math.max(hi - lo, 0.01);
  const yOf = (p: number) => padT + ((hi - p) / span) * plotH;

  const patternStartIdx = puzzle ? puzzle.bars.length - puzzle.patternLength : 11;
  const patternEndIdx = puzzle ? puzzle.bars.length - 1 : 11;

  return (
    <section className="cq-shell" aria-label="Daily candlestick pattern quiz">
      {sharedChallenge && (
        <div className="cq-challenge-banner" role="status">
          <span>
            Friend challenge for <strong>Daily #{getDailyNumber(sharedChallenge.date)}</strong> (
            {sharedChallenge.date}): they scored{' '}
            <strong>
              {sharedChallenge.score}/{DAILY_QUIZ_LENGTH}
            </strong>{' '}
            using {sharedChallenge.hints} hint{sharedChallenge.hints === 1 ? '' : 's'}. Can you beat
            it?
          </span>
        </div>
      )}

      <div className="cq-topbar">
        <div className="cq-mode-info">
          <span className="cq-pill">
            {mode === 'daily' ? `Daily #${dailyNum} · ${quizDate}` : 'Practice Random 5'}
          </span>
          <span className="cq-meta">
            {stats.streak > 0 ? `Streak: ${stats.streak}d` : '96 real 2022–2025 charts'}
          </span>
        </div>

        <div className="cq-progress" aria-label="Quiz progress">
          {answers.map((ans, i) => {
            const cls = ans
              ? tierBadge(ans.correct, ans.hintsUsed).cls
              : i === roundIdx && !finished
                ? 'current'
                : 'pending';
            return (
              <span key={i} className={`cq-dot ${cls}`}>
                {i + 1}
              </span>
            );
          })}
        </div>
      </div>

      {!finished && puzzle && currentRound ? (
        <>
          <div className="cq-chart-wrap">
            <div className="cq-chart-header">
              <span>
                Puzzle {roundIdx + 1} of {rounds.length} ·{' '}
                {showOutcome ? (
                  <strong>
                    {puzzle.symbol} · {puzzle.date}
                  </strong>
                ) : (
                  <span className="muted">Ticker &amp; date hidden until answered</span>
                )}
              </span>
              <span className="cq-chart-tag">
                Highlighted: last {puzzle.patternLength} candle
                {puzzle.patternLength === 1 ? '' : 's'}
              </span>
            </div>

            <svg
              className="cq-svg"
              viewBox={`0 0 ${svgW} ${svgH}`}
              width={svgW}
              height={svgH}
              role="img"
              aria-label={`Candlestick chart for puzzle ${roundIdx + 1}`}
            >
              {/* Grid lines */}
              {[0, 0.33, 0.66, 1].map((frac, idx) => {
                const price = hi - frac * span;
                const y = yOf(price);
                return (
                  <g key={idx}>
                    <line
                      x1={padL}
                      x2={svgW - padR}
                      y1={y}
                      y2={y}
                      stroke="#1d2d3e"
                      strokeWidth="1"
                    />
                    <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#8aa2ba">
                      ${price.toFixed(price >= 100 ? 0 : 2)}
                    </text>
                  </g>
                );
              })}

              {/* Highlight zone around the target 1-3 candles */}
              <rect
                x={padL + patternStartIdx * slotW + 2}
                y={padT}
                width={(patternEndIdx - patternStartIdx + 1) * slotW - 4}
                height={plotH}
                rx="6"
                fill="rgba(138, 184, 255, 0.1)"
                stroke="rgba(138, 184, 255, 0.45)"
                strokeDasharray="4 3"
              />

              {/* Outcome zone placeholder or revealed 3-day bars */}
              <rect
                x={padL + 12 * slotW + 2}
                y={padT}
                width={3 * slotW - 4}
                height={plotH}
                rx="6"
                fill={showOutcome ? 'rgba(89, 211, 154, 0.06)' : 'rgba(255, 255, 255, 0.02)'}
                stroke={showOutcome ? 'rgba(89, 211, 154, 0.35)' : '#1e2f41'}
                strokeDasharray="3 3"
              />
              {!showOutcome && (
                <text
                  x={padL + 13.5 * slotW}
                  y={padT + plotH / 2 + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#6c849d"
                >
                  Next 3d?
                </text>
              )}

              {/* Candlesticks */}
              {visibleBars.map((bar, i) => {
                const [, open, high, low, close] = bar;
                const cx = padL + i * slotW + slotW / 2;
                const isUp = close >= open;
                const isOutcome = i >= 12;
                const color = isUp ? '#59d39a' : '#ef8c7e';
                const topY = yOf(Math.max(open, close));
                const botY = yOf(Math.min(open, close));
                const bodyH = Math.max(2, botY - topY);

                return (
                  <g key={i} opacity={isOutcome ? 0.85 : 1}>
                    <line
                      x1={cx}
                      x2={cx}
                      y1={yOf(high)}
                      y2={yOf(low)}
                      stroke={color}
                      strokeWidth="1.8"
                    />
                    <rect
                      x={cx - candleW / 2}
                      y={topY}
                      width={candleW}
                      height={bodyH}
                      rx="1.5"
                      fill={color}
                    />
                  </g>
                );
              })}

              <text x={padL + 4} y={svgH - 8} fontSize="11" fill="#8aa2ba">
                Prior trend (12 daily bars)
              </text>
              <text x={svgW - padR} y={svgH - 8} textAnchor="end" fontSize="11" fill="#8aa2ba">
                {showOutcome
                  ? `Next 3d: ${puzzle.outcome3dPct >= 0 ? '+' : ''}${puzzle.outcome3dPct.toFixed(2)}%`
                  : 'Answer to reveal next 3 sessions'}
              </text>
            </svg>
          </div>

          {/* Progressive 3-Step Hint Bar */}
          <div className="cq-hints">
            <div className="cq-hints-head">
              <span className="cq-hints-label">Progressive hints ({hintsRevealed}/3 used)</span>
              <button
                type="button"
                className="btn secondary cq-hint-btn"
                onClick={handleRevealHint}
                disabled={Boolean(currentAnswer) || hintsRevealed >= 3}
              >
                {hintsRevealed === 0
                  ? 'Show Hint 1 (Trend)'
                  : hintsRevealed === 1
                    ? 'Show Hint 2 (Geometry)'
                    : hintsRevealed === 2
                      ? 'Show Hint 3 (Bias)'
                      : 'All 3 hints shown'}
              </button>
            </div>
            {hintsRevealed > 0 && (
              <ol className="cq-hint-list">
                {hintsRevealed >= 1 && (
                  <li>
                    <strong>Trend:</strong> {puzzle.hint1}
                  </li>
                )}
                {hintsRevealed >= 2 && (
                  <li>
                    <strong>Geometry:</strong> {puzzle.hint2}
                  </li>
                )}
                {hintsRevealed >= 3 && (
                  <li>
                    <strong>Bias:</strong> {puzzle.hint3}
                  </li>
                )}
              </ol>
            )}
          </div>

          {/* 4 Multiple-Choice Options */}
          <div className="cq-options" role="group" aria-label="Pattern choices">
            {currentRound.options.map((optId) => {
              const meta = PATTERN_CATALOG[optId];
              let stateCls = '';
              if (currentAnswer) {
                if (optId === puzzle.patternId) stateCls = 'correct';
                else if (optId === currentAnswer.selected) stateCls = 'wrong';
                else stateCls = 'dim';
              }
              return (
                <button
                  key={optId}
                  type="button"
                  className={`cq-opt-btn ${stateCls}`}
                  onClick={() => handleSelectOption(optId)}
                  disabled={Boolean(currentAnswer)}
                >
                  <span className="cq-opt-name">{meta.name}</span>
                  <span className="cq-opt-sub">
                    {meta.candles} candle{meta.candles === 1 ? '' : 's'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instant Reveal Panel */}
          {currentAnswer && (
            <div className={`cq-reveal ${currentAnswer.correct ? 'ok' : 'miss'}`} role="status">
              <div className="cq-reveal-head">
                <strong>
                  {currentAnswer.correct ? 'Correct — ' : 'Not quite — '}
                  {PATTERN_CATALOG[puzzle.patternId].name}
                </strong>
                <span className="cq-reveal-meta">
                  {puzzle.symbol} · {puzzle.date} · Next 3 trading days:{' '}
                  <strong className={puzzle.outcome3dPct >= 0 ? 'pos' : 'neg'}>
                    {puzzle.outcome3dPct >= 0 ? '+' : ''}
                    {puzzle.outcome3dPct.toFixed(2)}%
                  </strong>
                </span>
              </div>
              <p>{PATTERN_CATALOG[puzzle.patternId].explanation}</p>
              <button type="button" className="btn primary" onClick={handleNextRound}>
                {roundIdx + 1 < rounds.length ? 'Next chart →' : 'See final scorecard →'}
              </button>
            </div>
          )}
        </>
      ) : (
        /* Final Scorecard */
        <div className="cq-scorecard" role="region" aria-label="Quiz scorecard">
          <div className="cq-score-hero">
            <div>
              <p className="eyebrow">
                {mode === 'daily' ? `Daily #${dailyNum} complete` : 'Practice set complete'}
              </p>
              <h2 className="cq-score-num">
                {totalScore} / {DAILY_QUIZ_LENGTH}
              </h2>
            </div>
            <div className="cq-score-kpis">
              <span>
                Hints used: <strong>{totalHints}</strong>
              </span>
              <span>
                Daily streak: <strong>{stats.streak}</strong>
              </span>
            </div>
          </div>

          <div className="cq-score-rows">
            {rounds.map((r, idx) => {
              const ans = answers[idx];
              const badge = ans ? tierBadge(ans.correct, ans.hintsUsed) : tierBadge(false, 0);
              return (
                <div key={r.puzzle.id} className="cq-score-row">
                  <span className="cq-score-idx">#{idx + 1}</span>
                  <span className="cq-score-pat">{PATTERN_CATALOG[r.puzzle.patternId].name}</span>
                  <span className="cq-score-chart">
                    {r.puzzle.symbol} · {r.puzzle.date}
                  </span>
                  <span className={`cq-score-3d ${r.puzzle.outcome3dPct >= 0 ? 'pos' : 'neg'}`}>
                    3d: {r.puzzle.outcome3dPct >= 0 ? '+' : ''}
                    {r.puzzle.outcome3dPct.toFixed(2)}%
                  </span>
                  <span className={`cq-tier ${badge.cls}`}>{badge.label}</span>
                </div>
              );
            })}
          </div>

          <div className="cq-score-actions">
            <button type="button" className="btn primary" onClick={handleShareResult}>
              Share Result
            </button>
            <button type="button" className="btn secondary" onClick={handleDownloadScoreCard}>
              Download Score Card (PNG)
            </button>
            <button type="button" className="btn secondary" onClick={startPracticeRandom}>
              Practice Random 5
            </button>
            {mode === 'practice' && (
              <button type="button" className="btn secondary" onClick={startDailyChallenge}>
                Back to Daily #{getDailyNumber(getUtcDateString())}
              </button>
            )}
          </div>

          {shareFeedback && (
            <p className="cq-share-feedback" role="status">
              {shareFeedback}
            </p>
          )}
        </div>
      )}

      <p className="cq-disclaimer">
        Educational tool only. Not financial advice. Patterns show historical market structure, not
        guaranteed outcomes. Read our <Link href="/safety/">safety guide</Link>.
      </p>
    </section>
  );
}
