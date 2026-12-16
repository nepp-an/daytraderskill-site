import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { WinRateCalculator } from '@/components/WinRateCalculator';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Win Rate Calculator: Expectancy from Wins & Losses' },
  description: 'Free win rate calculator: wins, losses, average win, and average loss to estimate win rate, expectancy, and break-even hit rate. Educational only.',
  alternates: { canonical: '/tools/win-rate-calculator/' },
  openGraph: {
    title: 'Win Rate Calculator: Expectancy from Wins & Losses',
    description: 'Free win rate calculator: wins, losses, average win, and average loss to estimate win rate, expectancy, and break-even hit rate. Educational only.',
    url: '/tools/win-rate-calculator/',
    images: [
      {
        url: '/og/win-rate-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Win Rate Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/win-rate-calculator.svg'],
    card: 'summary_large_image',
    title: 'Win Rate Calculator: Expectancy from Wins & Losses',
    description: 'Free win rate calculator: wins, losses, average win, and average loss to estimate win rate, expectancy, and break-even hit rate. Educational only.',
  },
};

const faqs = [
{ q: 'Is a high win rate enough?', a: 'No. A high win rate with tiny wins and large losses can still have negative expectancy.' },
{ q: 'Should I include fees in averages?', a: 'If you want net realism, fold fees into the average win and loss figures before calculating.' }
];

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Win Rate Calculator: Expectancy from Wins & Losses',
            description: 'Free win rate calculator: wins, losses, average win, and average loss to estimate win rate, expectancy, and break-even hit rate. Educational only.',
            path: '/tools/win-rate-calculator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Win Rate Calculator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/win-rate-calculator/',
            description: 'Free win rate calculator: wins, losses, average win, and average loss to estimate win rate, expectancy, and break-even hit rate. Educational only.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Win Rate Calculator
      </nav>
      <ToolsNav current='/tools/win-rate-calculator/' />
      <header className="article-head">
        <p className="eyebrow">Tools · Free · browser-only</p>
        <h1>Win Rate Calculator</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Not financial advice</span>
        </p>
      </header>
      <div className="tldr">Free win rate calculator: wins, losses, average win, and average loss to estimate win rate, expectancy, and break-even hit rate. Educational only.</div>
      <div className="callout danger">
        <p>
          Educational tool only. No broker connection, no live quotes, and no order path. Paper
          trading remains the default practice mode on this site.
        </p>
      </div>
      <h2>What this win rate calculator shows</h2>
      <p>
        Win rate alone is incomplete. Pair it with average win and average loss to see expectancy
        per trade and the break-even win rate implied by your payoff. Use closed paper-sample counts,
        not hopes.
      </p>

      <WinRateCalculator />
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
{ href: '/tools/risk-of-ruin-calculator/', label: 'Risk of ruin calculator', description: 'Rough ruin probability from edge and risk units.' },
{ href: '/tools/risk-reward-calculator/', label: 'Risk/reward calculator', description: 'Single-trade R:R arithmetic.' },
{ href: '/tools/trading-simulator/', label: 'Trading simulator', description: 'Sample equity paths from win rate assumptions.' }
        ]}
      />
      <NextPath
        links={[
          {
            href: '/tools/',
            label: 'Back to tools hub',
            description: 'All calculators and simulators.',
          },
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Beginner pillar',
            description: 'Four-month plan and pre-account checklist.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Paper defaults and approvals.',
          },
        ]}
      />
    </article>
  );
}
