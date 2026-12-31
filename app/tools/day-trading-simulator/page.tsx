import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { DayTradingSimulator } from '@/components/DayTradingSimulator';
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

const faqs = [
  {
    q: 'Is this a day trading simulator or a paper-trading definition page?',
    a: 'This page is the interactive day trading simulator (tool). The conceptual “what is paper trading?” guide lives at /paper-trading/. Use both: learn the idea there, rehearse fills here.',
  },
  {
    q: 'Where do the prices come from?',
    a: 'The simulator loads delayed daily OHLC history bundled for listed symbols (Yahoo Finance chart snapshots refreshed offline). Bars are not a live streaming quote. You advance one trading day at a time and pending limit/stop orders fill against that day’s range.',
  },
  {
    q: 'Which order types are supported?',
    a: 'Market orders fill immediately at the current mark plus your buy/sell slippage. Limit and stop orders stay working until a later daily bar trades through the trigger; then they fill with your fee and slippage settings.',
  },
  {
    q: 'Can I change slippage and fees, and export the log?',
    a: 'Yes. Set buy slippage, sell slippage, and fee per fill, then Apply settings. Export builds a CSV in the browser and downloads it locally — nothing is uploaded from this tool.',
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
              'Browser day trading simulator with delayed daily OHLC, multiple symbols, market/limit/stop orders, slippage, fees, and CSV export.',
            path: '/tools/day-trading-simulator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-12',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Day Trading Simulator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/day-trading-simulator/',
            description:
              'Day trading simulator with delayed daily historical bars, limit and stop orders, adjustable slippage and fees, and CSV fill export.',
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
          <span>Updated 12 December 2026</span>
          <span>Delayed daily OHLC · CSV export</span>
        </p>
      </header>
      <div className="tldr">
        This <strong>day trading simulator</strong> replays delayed daily bars for major stocks and
        ETFs so you can practice order mechanics: choose a symbol, set capital / slippage / fees,
        submit market, limit, or stop orders, step forward day by day, and export the fill log. For
        the definition of paper trading, open{' '}
        <Link href="/paper-trading/">what is paper trading</Link> — that page stays conceptual so the
        two URLs do not compete for the same keyword.
      </div>
      <h2>How to use this day trading simulator</h2>
      <ol className="steps">
        <li>
          <strong>Pick a symbol.</strong> Load delayed daily history for names such as AAPL, MSFT,
          SPY, QQQ, TSLA, NVDA, and others in the list.
        </li>
        <li>
          <strong>Set capital, slippage, and fees.</strong> Apply settings to reset the ledger so
          practice matches the costs you want to rehearse.
        </li>
        <li>
          <strong>Place market, limit, or stop orders.</strong> Market fills at the current mark.
          Limit and stop orders wait for a later daily bar to trade through your price.
        </li>
        <li>
          <strong>Advance the tape one day at a time.</strong> Each step applies that day’s OHLC to
          working orders, then marks the account to the close. Export CSV when you want a journal
          outside the browser. Pair sizing with the{' '}
          <Link href="/tools/position-size-calculator/">position size calculator</Link>.
        </li>
      </ol>
      <DayTradingSimulator />
      <h2>Free day trading simulator</h2>
      <p>
        This day trading simulator is completely free. There is no sign-up, no account, and no
        credit card. Open the page and start trading with a virtual paper balance right in your
        browser. Nothing to install, and nothing gets uploaded.
      </p>
      <p>
        That makes it a simple place for beginners to practice entries, stops, and position
        sizing without risking real money. Try a market order, set a stop below your entry, and
        see how the paper balance moves as you step through the days. Change the starting capital
        to match the account size you want to rehearse. If a trade goes wrong, reset and try
        again. The bars are delayed daily history, so treat every result as practice, not a
        forecast.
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
          Educational paper rehearsal only. Not a broker, not investment advice, and not a live
          quote feed — bars are delayed daily history. The SEC’s day-trading bulletin warns that many
          traders suffer severe losses early on; a simulated profit is not live money.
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
            description: 'Side-by-side split: historical bar replay vs live-feed paper sessions.',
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
            description: 'Mechanics before live capital.',
          },
        ]}
      />
    </article>
  );
}
