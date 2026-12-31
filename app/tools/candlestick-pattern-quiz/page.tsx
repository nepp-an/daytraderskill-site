import type { Metadata } from 'next';
import Link from 'next/link';
import { CandlestickPatternQuiz } from '@/components/CandlestickPatternQuiz';
import { FaqList, faqJsonLd, type FaqItem } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { PATTERN_CATALOG, PATTERN_IDS } from '@/lib/candlestick-quiz';
import { breadcrumbJsonLd, webPageJsonLd, withPageOg } from '@/lib/seo';
import { BRAND, SITE_ORIGIN } from '@/lib/site';

const PAGE_PATH = '/tools/candlestick-pattern-quiz/';
const PAGE_TITLE = 'Daily Candlestick Pattern Quiz: Real Market Charts & Hints (Free)';
const PAGE_DESC =
  'Practice reading real daily candlestick patterns from 2022–2025 SPY, QQQ, AAPL and NVDA charts. 5 daily puzzles with 3 progressive hints, explanations and score sharing.';

export const metadata: Metadata = withPageOg({
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_PATH,
    images: [
      {
        url: '/og/candlestick-pattern-quiz.svg',
        width: 1200,
        height: 630,
        alt: 'Daily Candlestick Pattern Quiz — real 2022–2025 charts with progressive hints',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ['/og/candlestick-pattern-quiz.svg'],
  },
});

const FAQS: FaqItem[] = [
  {
    q: 'Are the charts in this candlestick quiz real market data?',
    a: 'Yes. Every puzzle is sliced from real 2022–2025 daily OHLC bars for SPY, QQQ, AAPL, and NVDA bundled statically with the page. Ticker and date stay hidden until you answer so you read the price action first.',
  },
  {
    q: 'How does the daily challenge work?',
    a: 'Each UTC day unlocks a deterministic 5-chart set (Daily #1, #2, and so on) with 5 distinct patterns so everyone sees the exact same puzzles. After finishing, you can keep drilling with Practice Random 5.',
  },
  {
    q: 'How do the 3 progressive hints work?',
    a: 'Hint 1 describes the prior 5-session trend context, Hint 2 highlights the candle body and wick geometry without naming the pattern, and Hint 3 gives the directional or consolidation bias. Answering with 0 hints earns a Gold badge.',
  },
  {
    q: 'Why does the quiz show the next 3 trading days after I answer?',
    a: 'To reinforce that candlestick patterns are probabilities, not guarantees. Even a textbook Hammer or Bullish Engulfing fails regularly — seeing the real 3-day follow-through keeps expectations grounded.',
  },
  {
    q: 'Does this quiz work offline without an account?',
    a: 'Yes. All 4,012 historical bars are bundled at build time, so the quiz makes zero runtime network calls, requires no login, and stores your streak locally in your browser.',
  },
  {
    q: 'How do I share my daily score with a friend?',
    a: 'Click Share Result on the final scorecard to copy your emoji grid and a clickable ?d=&s=&h= link, or click Download Score Card (PNG) to save a 1200×630 image with the site URL.',
  },
];

const WEB_APP_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Daily Candlestick Pattern Quiz',
  url: `${SITE_ORIGIN}${PAGE_PATH}`,
  description: PAGE_DESC,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Any (web browser)',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  publisher: {
    '@type': 'Organization',
    name: BRAND,
    url: SITE_ORIGIN,
  },
};

export default function CandlestickPatternQuizPage() {
  return (
    <article className="article-page">
      <JsonLd
        data={webPageJsonLd({
          name: PAGE_TITLE,
          description: PAGE_DESC,
          path: PAGE_PATH,
          dateModified: '2026-12-31',
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools/' },
          { name: 'Candlestick Pattern Quiz', path: PAGE_PATH },
        ])}
      />
      <JsonLd data={WEB_APP_LD} />
      <JsonLd data={faqJsonLd(FAQS)} />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Candlestick Pattern Quiz
      </nav>

      <header className="page-header">
        <p className="eyebrow">Daily 5-chart challenge · real 2022–2025 bars · offline</p>
        <h1>Daily Candlestick Pattern Quiz</h1>
        <p className="lead">
          Read 5 real daily candlestick charts from 2022–2025 SPY, QQQ, AAPL, and NVDA history. Use up
          to 3 progressive hints without spoiling the answer, then see what price actually did over
          the next 3 trading days.
        </p>
      </header>

      <ToolsNav current={PAGE_PATH} />

      <CandlestickPatternQuiz />

      <h2>The 8 candlestick patterns in this quiz</h2>
      <p>
        Every puzzle in the daily pool comes from one of these 8 classic structures. Notice the last
        column: knowing when a pattern fails is just as useful as spotting its shape.
      </p>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Pattern</th>
              <th>Candles</th>
              <th>Structure</th>
              <th>Typical context</th>
              <th>Common failure mode</th>
            </tr>
          </thead>
          <tbody>
            {PATTERN_IDS.map((id) => {
              const p = PATTERN_CATALOG[id];
              return (
                <tr key={id}>
                  <td>
                    <strong>{p.name}</strong>
                  </td>
                  <td>{p.candles}</td>
                  <td>{p.structure}</td>
                  <td>{p.typicalContext}</td>
                  <td>{p.failureMode}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2>Why real charts look messier than textbook diagrams</h2>
      <ol className="steps">
        <li>
          <strong>Gaps and overnight news distort symmetry.</strong> Textbook illustrations draw
          neat, equal-sized bars. Real equities gap on earnings, CPI prints, and Fed days, so focus
          on who controlled the close relative to the prior range rather than pixel-perfect ratios.
        </li>
        <li>
          <strong>Context matters more than the single bar.</strong> A Hammer after a five-day
          pullback into support means something very different from the exact same candle sitting in
          the middle of sideways chop. That is why every puzzle here shows 12 bars of context and
          why Hint 1 always starts with trend.
        </li>
        <li>
          <strong>A pattern is an entry trigger, not a risk plan.</strong> Even clean setups fail
          regularly — watch the 3-day outcome reveal after each question. Always pair chart reading
          with a written stop in the{' '}
          <Link href="/tools/risk-reward-calculator/">risk/reward calculator</Link>, rehearse full
          entries and exits in the{' '}
          <Link href="/tools/day-trading-simulator/">day trading simulator</Link>, and log every
          practice trade in your <Link href="/tools/trading-journal/">trading journal</Link>. New to
          the mechanics? Start with{' '}
          <Link href="/learn/day-trading-for-beginners/">day trading for beginners</Link>.
        </li>
      </ol>

      <h2>Frequently asked questions</h2>
      <FaqList items={FAQS} />

      <div className="callout">
        <p>
          Educational tool only. Not financial advice. Historical daily patterns show past market
          structure, not guaranteed future returns. Read our{' '}
          <Link href="/safety/">safety checklist</Link> before risking real capital.
        </p>
      </div>

      <Related
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Replay 2022–2025 daily bars one candle at a time and test Buy/Sell/Skip.',
          },
          {
            href: '/tools/trading-journal/',
            label: 'Free trading journal',
            description: 'Log practice trades, track R-multiples, and review rule adherence.',
          },
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Risk/reward calculator',
            description: 'Check stop distance, target payoff, and break-even win rate.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Position size calculator',
            description: 'Convert a fixed dollar risk into share count before entering.',
          },
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Day trading for beginners',
            description: 'Step-by-step roadmap before opening a funded account.',
          },
        ]}
      />
      <NextPath
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Practice live decisions in Bar Replay',
            description: 'Move from spotting patterns to timing entries and exits.',
          },
          {
            href: '/tools/trading-journal/',
            label: 'Track your trades in the journal',
            description: 'Measure win rate, expectancy, and rule adherence locally.',
          },
          {
            href: '/paper-trading/',
            label: 'Read the paper trading guide',
            description: 'Build a written checklist before trading real money.',
          },
        ]}
      />
    </article>
  );
}
