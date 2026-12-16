import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { DayTradingCalculator } from '@/components/DayTradingCalculator';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Day Trading Calculator: Size, Stop, Target & R:R' },
  description: 'Free day trading calculator for a paper long plan: account, risk %, entry, stop, and target → share count, risk at stop, gain at target, and R:R. Browser-only.',
  alternates: { canonical: '/tools/day-trading-calculator/' },
  openGraph: {
    title: 'Day Trading Calculator: Size, Stop, Target & R:R',
    description: 'Free day trading calculator for a paper long plan: account, risk %, entry, stop, and target → share count, risk at stop, gain at target, and R:R. Browser-only.',
    url: '/tools/day-trading-calculator/',
    images: [
      {
        url: '/og/day-trading-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Day Trading Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/day-trading-calculator.svg'],
    card: 'summary_large_image',
    title: 'Day Trading Calculator: Size, Stop, Target & R:R',
    description: 'Free day trading calculator for a paper long plan: account, risk %, entry, stop, and target → share count, risk at stop, gain at target, and R:R. Browser-only.',
  },
};

const faqs = [
{ q: 'Is this the same as the position size calculator?', a: 'No. This combines sizing with target/R:R in one long example. The dedicated position size page goes deeper on stop-distance sizing alone.' },
{ q: 'Does it support shorts?', a: 'This version is a long example only. Use the profit loss calculator for short P&L arithmetic.' }
];

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Day Trading Calculator: Size, Stop, Target & R:R',
            description: 'Free day trading calculator for a paper long plan: account, risk %, entry, stop, and target → share count, risk at stop, gain at target, and R:R. Browser-only.',
            path: '/tools/day-trading-calculator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Day Trading Calculator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/day-trading-calculator/',
            description: 'Free day trading calculator for a paper long plan: account, risk %, entry, stop, and target → share count, risk at stop, gain at target, and R:R. Browser-only.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Day Trading Calculator
      </nav>
      <ToolsNav current='/tools/day-trading-calculator/' />
      <header className="article-head">
        <p className="eyebrow">Tools · Free · browser-only</p>
        <h1>Day Trading Calculator</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Not financial advice</span>
        </p>
      </header>
      <div className="tldr">Free day trading calculator for a paper long plan: account, risk %, entry, stop, and target → share count, risk at stop, gain at target, and R:R. Browser-only.</div>
      <div className="callout danger">
        <p>
          Educational tool only. No broker connection, no live quotes, and no order path. Paper
          trading remains the default practice mode on this site.
        </p>
      </div>
      <h2>When to use the day trading calculator</h2>
      <p>
        Use this combined planner when you want size and payoff on one screen. For single-purpose
        depth, keep using the position size and risk/reward pages; for fills, open the day trading
        simulator.
      </p>

      <DayTradingCalculator />
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
{ href: '/tools/position-size-calculator/', label: 'Position size calculator', description: 'Deep dive on risk-budget sizing.' },
{ href: '/tools/risk-reward-calculator/', label: 'Risk/reward calculator', description: 'Dedicated R:R tool.' },
{ href: '/tools/day-trading-simulator/', label: 'Day trading simulator', description: 'Rehearse the plan with slippage.' }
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
