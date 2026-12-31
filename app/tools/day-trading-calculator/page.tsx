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
  { q: 'Does it support shorts?', a: 'This version is a long example only. Use the profit loss calculator for short P&L arithmetic.' },
  { q: 'Why do many paper traders cap risk at 0.5% to 1% per trade?', a: 'A fixed small percentage keeps a normal five-trade losing streak survivable. At 1% risk per trade, five straight losses draw the account down by about 5% instead of putting you in a deep hole.' },
  { q: 'What if the suggested share count costs more than my account balance?', a: 'Cap shares by your available cash or buying power. A very tight stop can output a large share count that requires margin; never ignore notional exposure just because the stop looks close.' },
  { q: 'Should I move my stop wider after entering to avoid getting stopped out?', a: 'No. Widening a stop after entry breaks the dollar risk limit you calculated before the trade. If the setup needs more room, cut share count before you click buy.' }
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
            dateModified: '2026-12-31',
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

      <h2>Worked 1% risk position-sizing example</h2>
      <p>
        Suppose you are planning a long paper trade on a <strong>$10,000</strong> practice account
        with a strict <strong>1% risk cap</strong> ($100 maximum loss at the stop):
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Step</th>
              <th>Formula</th>
              <th>Worked result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Dollar risk budget</td>
              <td>$10,000 × 1%</td>
              <td>$100 max loss</td>
            </tr>
            <tr>
              <td>2. Stop distance</td>
              <td>$40.00 entry − $39.50 stop</td>
              <td>$0.50 per share</td>
            </tr>
            <tr>
              <td>3. Share count</td>
              <td>$100 / $0.50</td>
              <td>200 shares ($8,000 notional)</td>
            </tr>
            <tr>
              <td>4. Target gain &amp; R:R</td>
              <td>($41.00 − $40.00) × 200 shares</td>
              <td>+$200 gross (2 : 1 R:R)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Common position-sizing mistakes to avoid</h2>
      <ul>
        <li>
          <strong>Sizing by buying power instead of stop distance:</strong> Buying a fixed 500
          shares on every ticker means a volatile $2 stop risks $1,000 while a quiet $0.20 stop
          risks $100. Always derive shares from your dollar risk cap and stop distance.
        </li>
        <li>
          <strong>Ignoring spread and slippage on tight stops:</strong> On a $0.15 stop, $0.05 of
          slippage turns a planned 1% loss into a 1.33% loss before commissions.
        </li>
        <li>
          <strong>Stacking correlated names at the same time:</strong> Taking three 1% long trades
          in semiconductor stocks simultaneously can behave like a single 3% bet when the sector
          reverses.
        </li>
      </ul>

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
