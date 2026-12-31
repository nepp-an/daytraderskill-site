import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { StockPortfolioSimulator } from '@/components/StockPortfolioSimulator';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Stock Simulator: Synthetic Multi-Name Paper Portfolio' },
  description:
    'Free stock simulator with fictional tickers: buy and sell share lots, move marks manually, and track a small paper portfolio. Not real listings. Not a broker.',
  alternates: { canonical: '/tools/stock-simulator/' },
  openGraph: {
    title: 'Stock Simulator: Synthetic Multi-Name Paper Portfolio',
    description: 'Practice share lots across synthetic stocks in the browser.',
    url: '/tools/stock-simulator/',
    images: [
      {
        url: '/og/stock-simulator.svg',
        width: 1200,
        height: 630,
        alt: 'Stock Simulator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/stock-simulator.svg'],
    card: 'summary_large_image',
    title: 'Stock Simulator: Synthetic Multi-Name Paper Portfolio',
    description: 'Multi-name paper portfolio — distinct from the day trading order ticket.',
  },
};

const faqs = [
  {
    q: 'Are SYN-A, SYN-B, and SYN-C real stocks?',
    a: 'No. They are educational labels with manual marks. Nothing here is a quote from an exchange.',
  },
  {
    q: 'Why not reuse the day trading simulator?',
    a: 'Stock-simulator intent is multi-name portfolio lots. Day-trading-simulator intent is single-scenario order mechanics with slippage and CSV. Different practice jobs.',
  },
];

export default function StockSimulatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Stock Simulator: Synthetic Multi-Name Paper Portfolio',
            description: 'Browser stock simulator for synthetic multi-name paper lots.',
            path: '/tools/stock-simulator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Stock Simulator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/stock-simulator/',
            description: 'Synthetic multi-name stock portfolio simulator for education.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Stock simulator
      </nav>
      <ToolsNav current="/tools/stock-simulator/" />
      <header className="article-head">
        <p className="eyebrow">Tools · Simulator</p>
        <h1>Stock Simulator</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Multi-name paper lots</span>
        </p>
      </header>
      <div className="tldr">
        This <strong>stock simulator</strong> lets you buy and sell fictional stocks in a tiny paper
        portfolio so you can feel how share count and mark changes interact across names. It is not
        a clone of the day trading simulator ticket.
      </div>
      <StockPortfolioSimulator />
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Intraday ticket with slippage and CSV.',
          },
          {
            href: '/tools/trading-simulator/',
            label: 'Trading simulator',
            description: 'Equity-path sequence model.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Position size calculator',
            description: 'Size from risk before you buy a lot.',
          },
          {
            href: '/compare/day-trading-simulator-vs-paper-trading/',
            label: 'Day trading simulator vs paper trading',
            description: 'Compare historical replay simulators against live-feed paper trading.',
          },
        ]}
      />
      <NextPath
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'When you need slippage fills.',
          },
          {
            href: '/paper-trading/',
            label: 'Paper trading concept',
            description: 'Definition and journal template.',
          },
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Beginners guide',
            description: 'Four-month plan.',
          },
        ]}
      />
    </article>
  );
}
