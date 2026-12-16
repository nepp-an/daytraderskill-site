import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { ProfitLossCalculator } from '@/components/ProfitLossCalculator';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Profit Loss Calculator: Gross & Net P&L from Entry/Exit' },
  description: 'Free profit loss calculator: entry, exit, shares, side, and fees to estimate gross and net P&L. Browser-only arithmetic for paper plans.',
  alternates: { canonical: '/tools/profit-loss-calculator/' },
  openGraph: {
    title: 'Profit Loss Calculator: Gross & Net P&L from Entry/Exit',
    description: 'Free profit loss calculator: entry, exit, shares, side, and fees to estimate gross and net P&L. Browser-only arithmetic for paper plans.',
    url: '/tools/profit-loss-calculator/',
    images: [
      {
        url: '/og/profit-loss-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Profit Loss Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/profit-loss-calculator.svg'],
    card: 'summary_large_image',
    title: 'Profit Loss Calculator: Gross & Net P&L from Entry/Exit',
    description: 'Free profit loss calculator: entry, exit, shares, side, and fees to estimate gross and net P&L. Browser-only arithmetic for paper plans.',
  },
};

const faqs = [
{ q: 'Does this place a trade?', a: 'No. It is browser arithmetic only.' },
{ q: 'Can I model shorts?', a: 'Yes. Choose Short so P&L uses (entry − exit) × shares − fees.' },
{ q: 'Are taxes included?', a: 'No. Taxes, borrow fees, and overnight financing are out of scope.' }
];

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Profit Loss Calculator: Gross & Net P&L from Entry/Exit',
            description: 'Free profit loss calculator: entry, exit, shares, side, and fees to estimate gross and net P&L. Browser-only arithmetic for paper plans.',
            path: '/tools/profit-loss-calculator/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Profit Loss Calculator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: 'https://daytraderskill.com/tools/profit-loss-calculator/',
            description: 'Free profit loss calculator: entry, exit, shares, side, and fees to estimate gross and net P&L. Browser-only arithmetic for paper plans.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Profit Loss Calculator
      </nav>
      <ToolsNav current='/tools/profit-loss-calculator/' />
      <header className="article-head">
        <p className="eyebrow">Tools · Free · browser-only</p>
        <h1>Profit Loss Calculator</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Not financial advice</span>
        </p>
      </header>
      <div className="tldr">Free profit loss calculator: entry, exit, shares, side, and fees to estimate gross and net P&L. Browser-only arithmetic for paper plans.</div>
      <div className="callout danger">
        <p>
          Educational tool only. No broker connection, no live quotes, and no order path. Paper
          trading remains the default practice mode on this site.
        </p>
      </div>
      <h2>What this profit loss calculator does</h2>
      <p>
        Enter the planned entry and exit, share count, long or short, and total fees. The tool
        reports per-share move, gross P&amp;L, and net P&amp;L versus notional. It does not know
        your broker&apos;s fee schedule unless you type fees yourself.
      </p>

      <ProfitLossCalculator />
      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
{ href: '/tools/day-trading-calculator/', label: 'Day trading calculator', description: 'Size + R:R in one planning view.' },
{ href: '/tools/win-rate-calculator/', label: 'Win rate calculator', description: 'Win rate and expectancy from a sample.' },
{ href: '/tools/day-trading-simulator/', label: 'Day trading simulator', description: 'Rehearse fills with slippage.' }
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
