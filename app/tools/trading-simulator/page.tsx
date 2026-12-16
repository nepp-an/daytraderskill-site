import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { SessionEquitySimulator } from '@/components/SessionEquitySimulator';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Trading Simulator: Session Equity Path from Win Rate' },
  description:
    'Free trading simulator for multi-trade equity paths: starting capital, win rate, average win/loss, drawdown. Different from the day trading order ticket. Educational only.',
  alternates: { canonical: '/tools/trading-simulator/' },
  openGraph: {
    title: 'Trading Simulator: Session Equity Path from Win Rate',
    description: 'Study sequence risk with a seeded equity-path trading simulator.',
    url: '/tools/trading-simulator/',
    images: [
      {
        url: '/og/trading-simulator.svg',
        width: 1200,
        height: 630,
        alt: 'Trading Simulator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/trading-simulator.svg'],
    card: 'summary_large_image',
    title: 'Trading Simulator: Session Equity Path from Win Rate',
    description: 'Multi-trade equity path simulator — not an order ticket clone.',
  },
};

const faqs = [
  {
    q: 'How is this trading simulator different from the day trading simulator?',
    a: 'This page models a sequence of wins and losses from your assumed win rate and average sizes. The day trading simulator is an order ticket with capital, slippage, fees, and CSV fills. They answer different practice questions.',
  },
  {
    q: 'Are the paths random?',
    a: 'Outcomes are drawn with a seeded generator so you can resample. They are not market data and not a prediction.',
  },
];

export default function TradingSimulatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Trading Simulator: Session Equity Path from Win Rate',
            description:
              'Educational trading simulator focused on multi-trade equity paths and drawdowns.',
            path: '/tools/trading-simulator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Trading Simulator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/trading-simulator/',
            description: 'Session equity-path trading simulator for educational sequence-risk study.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Trading simulator
      </nav>
      <ToolsNav current="/tools/trading-simulator/" />
      <header className="article-head">
        <p className="eyebrow">Tools · Simulator</p>
        <h1>Trading Simulator</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Equity-path model</span>
        </p>
      </header>
      <div className="tldr">
        This <strong>trading simulator</strong> is for broader sequence practice: how a streak of
        wins and losses can move equity and drawdown when you assume a win rate and average
        win/loss. It is intentionally <em>not</em> a renamed copy of the{' '}
        <Link href="/tools/day-trading-simulator/">day trading simulator</Link> order ticket.
      </div>
      <h2>Why a separate trading simulator page</h2>
      <p>
        Searchers looking for a trading simulator often want either ticket mechanics or path-level
        outcomes. Cloning one widget under three titles would confuse both users and search engines.
        Here the intent is path risk; ticket mechanics stay on the day-trading tool; named stock
        lots stay on the <Link href="/tools/stock-simulator/">stock simulator</Link>.
      </p>
      <SessionEquitySimulator />
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Buy/sell ticket with slippage and CSV export.',
          },
          {
            href: '/tools/win-rate-calculator/',
            label: 'Win rate calculator',
            description: 'Estimate expectancy before you sample a path.',
          },
          {
            href: '/tools/stock-simulator/',
            label: 'Stock simulator',
            description: 'Multi-name synthetic portfolio lots.',
          },
        ]}
      />
      <NextPath
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Open the day trading simulator',
            description: 'When you need fills, not paths.',
          },
          {
            href: '/tools/win-rate-calculator/',
            label: 'Check win rate maths',
            description: 'Expectancy from a sample.',
          },
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Beginner pillar',
            description: 'Plan before you simulate.',
          },
        ]}
      />
    </article>
  );
}
