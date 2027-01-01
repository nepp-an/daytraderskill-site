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
  { q: 'Should I include fees in averages?', a: 'If you want net realism, fold commissions and average slippage into your average win and average loss figures before calculating.' },
  { q: 'What is the break-even win rate formula?', a: 'Break-even win rate = 1 / (1 + Reward / Risk). At a 1:2 risk-to-reward ratio, you need 1 / (1 + 2) = 33.3% winners before fees to break even.' },
  { q: 'How many paper trades do I need before trusting my win rate?', a: 'Ten trades can easily be pure luck. Aim for at least 30 to 50 closed paper trades under the same setup rules before treating win rate or expectancy as meaningful.' },
  { q: 'Can a 40% win rate still be profitable?', a: 'Yes, if your average win is meaningfully larger than your average loss. For example, at a 1:2 payoff (average win $200, average loss $100), 40% wins yields +$20 expectancy per trade before costs.' }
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
            dateModified: '2026-12-31',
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
      <div id="calculator" className="tool-anchor">
        <WinRateCalculator />
      </div>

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

      

      <h2>Break-even win rate and expectancy formulas</h2>
      <p>
        Two quick equations tell you whether a paper sample has positive math before costs:
      </p>
      <ul>
        <li>
          <strong>Break-even win rate</strong> = <code>1 / (1 + Average Win / Average Loss)</code>
        </li>
        <li>
          <strong>Expectancy per trade</strong> ={' '}
          <code>(Win Rate × Average Win) − (Loss Rate × Average Loss)</code>
        </li>
      </ul>
      <p>
        If your actual hit rate sits below the break-even line for your payoff ratio, scaling up
        share size only speeds up losses. Fix the exit discipline or cut low-quality entries on
        paper first.
      </p>

      <h2>Worked risk-to-reward reference table</h2>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Risk : Reward</th>
              <th>Example Avg Loss / Avg Win</th>
              <th>Break-even win rate</th>
              <th>Expectancy at 45% wins</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 : 1</td>
              <td>$100 loss / $100 win</td>
              <td>50.0%</td>
              <td>-$10.00 / trade</td>
            </tr>
            <tr>
              <td>1 : 1.5</td>
              <td>$100 loss / $150 win</td>
              <td>40.0%</td>
              <td>+$12.50 / trade</td>
            </tr>
            <tr>
              <td>1 : 2</td>
              <td>$100 loss / $200 win</td>
              <td>33.3%</td>
              <td>+$35.00 / trade</td>
            </tr>
            <tr>
              <td>1 : 3</td>
              <td>$100 loss / $300 win</td>
              <td>25.0%</td>
              <td>+$80.00 / trade</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        These figures are gross arithmetic before commissions, borrow fees, and slippage. When you
        take tight intraday stops, even $0.03 to $0.05 per share of slippage pushes your real
        break-even win rate several percentage points higher.
      </p>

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
