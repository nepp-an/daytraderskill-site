import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd, type FaqItem } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { DayTradingSimulatorModes } from '@/components/DayTradingSimulatorModes';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Day Trading Simulator — Historical Bars, Limit & Stop Orders' },
  description:
    'Free browser day trading simulator with delayed daily OHLC history for AAPL, SPY, QQQ and more. Place market, limit, and stop orders with adjustable slippage and fees, then export fills as CSV.',
  alternates: { canonical: '/tools/day-trading-simulator/' },
  openGraph: {
    title: 'Day Trading Simulator — Historical Bars, Limit & Stop Orders',
    description:
      'Replay delayed daily bars, trade multiple symbols, use limit and stop orders, tune slippage and fees, export the fill log.',
    url: '/tools/day-trading-simulator/',
    images: [
      {
        url: '/og/day-trading-simulator.svg',
        width: 1200,
        height: 630,
        alt: 'Day trading simulator with delayed daily bars, limit and stop orders — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/day-trading-simulator.svg'],
    title: 'Day Trading Simulator — Historical Bars, Limit & Stop Orders',
    description:
      'Multi-symbol delayed daily OHLC, market/limit/stop, slippage, fees, CSV export — browser only.',
  },
};

const faqs: FaqItem[] = [
  {
    q: 'Is this a real-time simulator?',
    a: "No. It replays end-of-day historical bars. For live paper trading use a broker's paper account.",
    render: (
      <>
        No. It replays end-of-day historical bars. For live paper trading use a{' '}
        <Link href="/paper-trading/">broker&apos;s paper account</Link>.
      </>
    ),
  },
  {
    q: 'Do I need an account?',
    a: 'No. Everything runs in your browser with no signup, and your last 5 replay runs stay in local storage on your device.',
  },
  {
    q: 'Is this a day trading simulator or a paper-trading definition page?',
    a: 'This page is the interactive day trading simulator (tool). The conceptual “what is paper trading?” guide lives at /paper-trading/. Use both: learn the idea there, rehearse fills here.',
  },
  {
    q: 'Where do the prices come from?',
    a: 'The simulator loads delayed daily OHLC history bundled for listed symbols (public market data snapshots built offline). Bars are end-of-day prices, not streaming quotes. You advance one trading day at a time and pending limit/stop orders fill against that day’s range.',
  },
  {
    q: 'Which order types are supported?',
    a: 'Bar Replay gives fast Buy, Sell, and Skip calls on 2022–2025 daily bars. Switch to the Order-Book Simulator tab for market, limit, and stop orders with adjustable slippage and fees.',
  },
  {
    q: 'Can I change slippage and fees, and export the log?',
    a: 'Yes. In the Order-Book Simulator tab, set buy slippage, sell slippage, and fee per fill, then Apply settings. Export builds a CSV in the browser and downloads it locally — nothing is uploaded from this tool.',
  },
];

export default function DayTradingSimulatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Day Trading Simulator — Historical Bars, Limit & Stop Orders',
            description:
              'Browser day trading simulator with historical bar replay (2022–2025), delayed daily OHLC, multiple symbols, market/limit/stop orders, slippage, fees, and CSV export.',
            path: '/tools/day-trading-simulator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-31',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Day Trading Simulator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/day-trading-simulator/',
            description:
              'Day trading simulator with 2022–2025 historical bar replay, delayed daily OHLC, limit and stop orders, adjustable slippage and fees, and CSV fill export.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Day trading simulator
      </nav>
      <ToolsNav current="/tools/day-trading-simulator/" />
      <header className="article-head">
        <p className="eyebrow">Tools · Simulator</p>
        <h1>Day Trading Simulator</h1>
        <p className="article-meta">
          <span>Updated 31 December 2026</span>
          <span>2022–2025 Bar Replay · Delayed daily OHLC</span>
        </p>
      </header>

      <DayTradingSimulatorModes />

      <div className="tldr">
        This <strong>day trading simulator</strong> runs two offline browser modes on delayed daily
        bars: <strong>Bar Replay</strong> (step through 2022–2025 SPY, QQQ, AAPL, and NVDA one
        candle at a time with Buy / Sell / Skip and a scorecard vs Buy &amp; Hold) and the{' '}
        <strong>Order-Book Simulator</strong> (market, limit, and stop orders with slippage, fees,
        and CSV export). For the definition of paper trading, open{' '}
        <Link href="/paper-trading/">what is paper trading</Link>.
      </div>

      <h2>How to use this day trading simulator</h2>
      <ol className="steps">
        <li>
          <strong>Pick a symbol and start date.</strong> In Bar Replay, choose SPY, QQQ, AAPL, or
          NVDA and pick a start date (or tap Random start) with 20 prior daily bars of context.
        </li>
        <li>
          <strong>Make the call before the next bar appears.</strong> Use Buy, Sell, or Skip to
          advance one trading day at a time without peeking ahead.
        </li>
        <li>
          <strong>Review your scorecard.</strong> Click Finish to inspect Total Return, Max
          Drawdown, Win Rate, Avg R:R, and performance vs Buy &amp; Hold, or share the exact run
          link.
        </li>
        <li>
          <strong>Need limit/stop orders and CSV fills?</strong> Switch to the Order-Book Simulator
          tab to rehearse slippage, fees, and working limit/stop triggers. Pair sizing with the{' '}
          <Link href="/tools/position-size-calculator/">position size calculator</Link>.
        </li>
      </ol>

      <h2>Bar replay: practice on real historical prices</h2>
      <p>
        Replay real daily bars one at a time and make the call before you see the next day. Each
        session opens with 20 preceding daily candles so you can read trend, support, and recent
        volatility without seeing what happens next.
      </p>
      <p>
        Because all four datasets (SPY, QQQ, AAPL, and NVDA across 2022–2025) are bundled directly
        into the page, every click is instant and works offline with zero external requests. Daily
        OHLC from public market data. Replay only — end-of-day prices, not live quotes.
      </p>
      <p>
        When you hit Finish, the scorecard compares your equity curve against Buy &amp; Hold over
        the exact same dates and encodes your run into a shareable{' '}
        <code>?s=&amp;t=&amp;r=</code> URL. Log your replay results in the{' '}
        <Link href="/tools/trading-journal/">trading journal</Link>, or drill real chart setups in
        the <Link href="/tools/candlestick-pattern-quiz/">candlestick pattern quiz</Link>.{' '}
        <Link href="/safety/">Educational only. Not financial advice.</Link>
      </p>

      <h2>Free day trading simulator</h2>
      <p>
        This day trading simulator is completely free. There is no sign-up, no account, and no
        credit card. Open the page and start practicing with a virtual paper balance right in your
        browser. Nothing to install, and nothing gets uploaded.
      </p>
      <p>
        That makes it a simple place for beginners to practice entries, exits, and position sizing
        without risking real money. Try a few replay windows across calm and volatile stretches of
        2022–2025, then switch to the Order-Book Simulator tab to test stops, limits, and fee drag.
        The bars are delayed daily history, so treat every result as practice, not a forecast.
      </p>

      <h2>How this page differs from related tools</h2>
      <ul>
        <li>
          <Link href="/paper-trading/">What is paper trading?</Link> — concept, checklist, and
          journal template (not the simulator keyword).
        </li>
        <li>
          <Link href="/tools/trading-simulator/">Trading simulator</Link> — multi-trade equity path
          from win rate and average win/loss (sequence risk).
        </li>
        <li>
          <Link href="/tools/stock-simulator/">Stock simulator</Link> — multi-name portfolio lot
          workbook.
        </li>
      </ul>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <div className="callout danger">
        <p>
          Educational only. Not financial advice. Not a broker and not a streaming quote feed — bars
          are delayed daily history. See our <Link href="/safety/">safety guide</Link> before
          risking real capital; the SEC&apos;s day-trading bulletin warns that many traders suffer
          severe losses early on.
        </p>
      </div>

      <Related
        links={[
          {
            href: '/paper-trading/',
            label: 'What is paper trading?',
            description: 'Concept page: definition, checklist, and journal — not this tool.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Position size calculator',
            description: 'Turn a risk budget and stop distance into share count.',
          },
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Day trading for beginners',
            description: 'Four-month plan and pre-account checklist.',
          },
          {
            href: '/tools/day-trading-calculator/',
            label: 'Day trading calculator',
            description: 'Combined size + R:R planning arithmetic.',
          },
          {
            href: '/compare/day-trading-simulator-vs-paper-trading/',
            label: 'Day trading simulator vs paper trading',
            description: 'Side-by-side split: historical bar replay vs broker paper sessions.',
          },
        ]}
      />
      <NextPath
        links={[
          {
            href: '/paper-trading/',
            label: 'Read the paper-trading concept',
            description: 'Keep definition and tool on separate intents.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Size the next practice trade',
            description: 'Risk budget → share count.',
          },
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Follow the beginner pillar',
            description: 'Mechanics before risking capital.',
          },
        ]}
      />
    </article>
  );
}
