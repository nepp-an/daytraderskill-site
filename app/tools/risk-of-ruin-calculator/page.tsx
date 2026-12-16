import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { RiskOfRuinCalculator } from '@/components/RiskOfRuinCalculator';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Risk of Ruin Calculator: Edge, Payoff & Risk Units' },
  description: 'Educational risk of ruin calculator using win rate, average win/loss payoff, and how many equal risk units the account holds. Simplified model — not a forecast.',
  alternates: { canonical: '/tools/risk-of-ruin-calculator/' },
  openGraph: {
    title: 'Risk of Ruin Calculator: Edge, Payoff & Risk Units',
    description: 'Educational risk of ruin calculator using win rate, average win/loss payoff, and how many equal risk units the account holds. Simplified model — not a forecast.',
    url: '/tools/risk-of-ruin-calculator/',
    images: [
      {
        url: '/og/risk-of-ruin-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Risk of Ruin Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/risk-of-ruin-calculator.svg'],
    card: 'summary_large_image',
    title: 'Risk of Ruin Calculator: Edge, Payoff & Risk Units',
    description: 'Educational risk of ruin calculator using win rate, average win/loss payoff, and how many equal risk units the account holds. Simplified model — not a forecast.',
  },
};

const faqs = [
{ q: 'Is this exact?', a: 'No. It is a teaching approximation. Real returns are correlated, sized dynamically, and include fees.' },
{ q: 'What if expectancy is negative?', a: 'The estimate treats non-positive edge as certain ruin over an infinite horizon for finite capital in this simplified model.' }
];

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Risk of Ruin Calculator: Edge, Payoff & Risk Units',
            description: 'Educational risk of ruin calculator using win rate, average win/loss payoff, and how many equal risk units the account holds. Simplified model — not a forecast.',
            path: '/tools/risk-of-ruin-calculator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Risk of Ruin Calculator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/risk-of-ruin-calculator/',
            description: 'Educational risk of ruin calculator using win rate, average win/loss payoff, and how many equal risk units the account holds. Simplified model — not a forecast.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Risk of Ruin Calculator
      </nav>
      <ToolsNav current='/tools/risk-of-ruin-calculator/' />
      <header className="article-head">
        <p className="eyebrow">Tools · Free · browser-only</p>
        <h1>Risk of Ruin Calculator</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Not financial advice</span>
        </p>
      </header>
      <div className="tldr">Educational risk of ruin calculator using win rate, average win/loss payoff, and how many equal risk units the account holds. Simplified model — not a forecast.</div>
      <div className="callout danger">
        <p>
          Educational tool only. No broker connection, no live quotes, and no order path. Paper
          trading remains the default practice mode on this site.
        </p>
      </div>
      <h2>How to read this risk of ruin calculator</h2>
      <p>
        Risk units means account size divided by dollars risked per trade (for example $10,000
        risking $100 → 100 units). The model is a simplified educational estimate assuming
        independent trades and a fixed edge. Treat a high result as a prompt to reduce size — not as
        a precise probability.
      </p>

      <RiskOfRuinCalculator />
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
{ href: '/tools/win-rate-calculator/', label: 'Win rate calculator', description: 'Estimate expectancy from a sample.' },
{ href: '/tools/position-size-calculator/', label: 'Position size calculator', description: 'Choose risk per trade before counting units.' },
{ href: '/safety/#risk', label: 'Risk basics', description: 'Hard rules around any size decision.' }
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
