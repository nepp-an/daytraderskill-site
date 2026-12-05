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
  title: { absolute: 'Day Trading Simulator: Paper Orders, Slippage & CSV Log' },
  description:
    'Free day trading simulator in your browser: set starting capital, place buy/sell orders with slippage and fees, and export the trade log as CSV. Paper only — not a broker.',
  alternates: { canonical: '/tools/day-trading-simulator/' },
  openGraph: {
    title: 'Day Trading Simulator: Paper Orders, Slippage & CSV Log',
    description:
      'Interactive day trading simulator with starting capital, simulated fills, slippage, and CSV export. Educational synthetic scenario.',
    url: '/tools/day-trading-simulator/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Day Trading Simulator: Paper Orders, Slippage & CSV Log',
    description: 'Starting capital, buy/sell, slippage, fees, and CSV trade log — browser only.',
  },
};

const faqs = [
  {
    q: 'Is this a day trading simulator or a paper-trading definition page?',
    a: 'This page is the interactive day trading simulator (tool). The conceptual “what is paper trading?” guide lives at /paper-trading/. Use both: learn the idea there, rehearse fills here.',
  },
  {
    q: 'Can I set my own starting capital and slippage?',
    a: 'Yes. Enter starting capital, mark price, buy slippage, sell slippage, and fee per order, then Apply scenario. That resets the ledger and clears the trade log.',
  },
  {
    q: 'Does the CSV export leave my computer?',
    a: 'No. Export builds a CSV blob in the browser and downloads it locally. Nothing is uploaded from this tool.',
  },
  {
    q: 'Is this real market data?',
    a: 'No. The mark moves only when you press the advance buttons. Fills apply your slippage and fee inputs. It is arithmetic for rehearsal, not a live venue.',
  },
];

export default function DayTradingSimulatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Day Trading Simulator: Paper Orders, Slippage & CSV Log',
            description:
              'Browser day trading simulator with starting capital, buy/sell orders, slippage, fees, and CSV export.',
            path: '/tools/day-trading-simulator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Day Trading Simulator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/day-trading-simulator/',
            description:
              'Paper day trading simulator with capital, slippage, fees, and CSV trade-log export.',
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
          <span>Reviewed 5 December 2026</span>
          <span>Interactive · CSV export</span>
        </p>
      </header>
      <div className="tldr">
        Use this <strong>day trading simulator</strong> to rehearse same-session order mechanics:
        choose starting capital, apply buy/sell slippage and fees, place simulated orders, move the
        synthetic mark, and export the trade log. For the definition of paper trading, open{' '}
        <Link href="/paper-trading/">what is paper trading</Link> — that page stays conceptual so the
        two URLs do not compete for the same keyword.
      </div>
      <div className="callout danger">
        <p>
          Synthetic scenario only. Not a broker, not a quote feed, and not financial advice. The
          SEC’s day-trading bulletin warns that many traders suffer severe losses early on; a
          simulated profit is not live money.
        </p>
      </div>
      <h2>How this day trading simulator is meant to be used</h2>
      <ol className="steps">
        <li>
          <strong>Set the scenario.</strong> Starting capital, mark, slippage, and fee should match
          the paper plan you are studying — not a fantasy balance.
        </li>
        <li>
          <strong>Place buys and sells.</strong> Whole shares only. The ledger tracks cash, shares,
          fees, and realised P&amp;L using the same rules as our synthetic workbook.
        </li>
        <li>
          <strong>Move the mark deliberately.</strong> There is no live tape. Advancing the mark is
          how you rehearse what happens when price changes after entry.
        </li>
        <li>
          <strong>Export the CSV.</strong> Download the trade log for journaling outside the browser
          session. Pair it with the{' '}
          <Link href="/tools/position-size-calculator/">position size calculator</Link> when sizing
          the next rehearsal.
        </li>
      </ol>
      <DayTradingSimulator />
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
          <Link href="/tools/stock-simulator/">Stock simulator</Link> — multi-name synthetic stock
          portfolio lots.
        </li>
      </ul>
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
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
