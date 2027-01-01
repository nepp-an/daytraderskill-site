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
  { q: 'Are taxes included?', a: 'No. Taxes, borrow fees, and overnight financing are out of scope.' },
  { q: 'How should I enter slippage in a profit/loss check?', a: 'Either worsen your entry and exit prices by your expected per-share slippage (for example, add $0.03 to a long entry and subtract $0.03 from the exit) or add total estimated slippage dollars into the fees field.' },
  { q: 'Why does percentage return look smaller than dollar P&L on leveraged accounts?', a: 'Notional return is measured against full position value (entry × shares), not margin posted. Always compare dollar risk and net P&L against your total account equity.' }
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
            dateModified: '2026-12-31',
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
      <div id="calculator" className="tool-anchor">
        <ProfitLossCalculator />
      </div>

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
        your broker&apos;s fee schedule unless you type fees yourself. Planning calls or puts
        instead of shares? Use the{' '}
        <Link href="/tools/options-profit-calculator/">options profit calculator</Link> for strike,
        premium, breakeven, and expiry P/L.
      </p>

      

      <h2>Long and short P&amp;L formulas</h2>
      <p>
        Before logging a paper fill, check both gross price move and net result after costs:
      </p>
      <ul>
        <li>
          <strong>Long trade net P&amp;L</strong> = <code>(Exit − Entry) × Shares − Fees</code>
        </li>
        <li>
          <strong>Short trade net P&amp;L</strong> = <code>(Entry − Exit) × Shares − Fees</code>
        </li>
        <li>
          <strong>Return on notional</strong> ={' '}
          <code>Net P&amp;L / (Entry × Shares) × 100%</code>
        </li>
      </ul>

      <h2>Worked trade example with commission and slippage</h2>
      <p>
        Suppose you test a 200-share long paper trade at a $50.00 planned entry ($10,000 notional)
        and exit at $51.40, with $2.00 total commissions/regulatory fees and $0.05 per share of
        round-trip slippage ($10.00 total):
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Line item</th>
              <th>Calculation</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gross move</td>
              <td>($51.40 − $50.00) × 200 shares</td>
              <td>+$280.00</td>
            </tr>
            <tr>
              <td>Slippage ($0.05/sh)</td>
              <td>$0.05 × 200 shares</td>
              <td>-$10.00</td>
            </tr>
            <tr>
              <td>Commissions &amp; fees</td>
              <td>Entry + exit tickets</td>
              <td>-$2.00</td>
            </tr>
            <tr>
              <td><strong>Net P&amp;L</strong></td>
              <td>$280.00 − $12.00 total friction</td>
              <td><strong>+$268.00 (+2.68%)</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        On a short trade of 200 shares from $50.00 down to $49.10 with the same $12.00 friction,
        gross profit is <code>($50.00 − $49.10) × 200 = +$180.00</code> and net P&amp;L is{' '}
        <code>+$168.00</code>. Small-target scalps get hit hardest by friction, so always compare
        your average win against realistic round-trip costs.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />
      <Related
        links={[
          {
            href: '/tools/stock-average-calculator/',
            label: 'Stock average calculator',
            description: 'Combine multiple stock purchase lots with fees and solve for target average price.',
          },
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
