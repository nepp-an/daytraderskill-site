import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { StockAverageCalculator } from '@/components/StockAverageCalculator';
import { ToolsNav } from '@/components/ToolsNav';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Stock Average & Average Down Calculator: Multi-Lot Cost & Target Solver';
const PAGE_DESCRIPTION =
  'Free stock average calculator for unlimited purchase lots with fees, visual cost-basis chart, breakeven move, and reverse solver to find exact shares needed for your target average price.';
const PAGE_PATH = '/tools/stock-average-calculator/';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_PATH,
    images: [
      {
        url: '/og/stock-average-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Stock Average and Average Down Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og/stock-average-calculator.svg'],
  },
};

const faqs = [
  {
    q: 'How is weighted average stock price calculated?',
    a: 'Add up the total dollars spent across every purchase lot—including any broker fees or commissions—and divide by total shares held: Weighted Average Cost = (Σ(Shares × Buy Price) + Σ Fees) / Σ Shares. A simple average of buy prices is wrong whenever lot sizes differ.',
  },
  {
    q: 'How do I calculate how many shares to buy to reach a target average price?',
    a: 'Use the reverse formula: Shares Needed = (Current Cost Basis + New Fee − Target Average × Current Shares) / (Target Average − Next Buy Price). Because most equity orders execute in whole shares, round up to the next whole share and verify the resulting average.',
  },
  {
    q: 'Why does the solver say my target average is impossible?',
    a: 'When averaging down, your new weighted average must stay strictly between the next buy price and your current average. You can never reach or beat the next buy price itself while holding higher-priced shares, and buying at a lower price cannot raise your average.',
  },
  {
    q: 'Does this calculator work for averaging up as well as averaging down?',
    a: 'Yes. Enter a next buy price higher than your current average and a target average between your current average and the next buy price. The reverse solver automatically switches to averaging-up mode and shows exact and whole shares needed.',
  },
  {
    q: 'Should I include trading commissions and fees?',
    a: 'If your broker charges commissions, SEC/FINRA fees, or foreign-exchange fees, include them in each lot so your breakeven price reflects true cost basis. On small share counts, even a $5–$10 fee noticeably lifts your weighted average.',
  },
  {
    q: 'Is averaging down always a good strategy?',
    a: 'No. Lowering your average price reduces the percent bounce required to break even, but it simultaneously increases your total dollar exposure to a losing trade. Always check your maximum position size and hard stop before adding to any position.',
  },
];

export default function StockAverageCalculatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          webPageJsonLd({
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: PAGE_PATH,
            dateModified: '2027-01-01',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/tools/' },
            { name: 'Stock Average Calculator', path: PAGE_PATH },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Stock Average & Average Down Calculator',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: `https://daytraderskill.com${PAGE_PATH}`,
            description: PAGE_DESCRIPTION,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Stock Average Calculator
      </nav>

      <header className="article-head">
        <p className="eyebrow">Cost basis &amp; scaling tool · paper first</p>
        <h1>Stock average &amp; average down calculator</h1>
        <p className="lead">
          Calculate your true weighted average cost across unlimited purchase lots—with optional
          fees, unrealized P/L, breakeven % move, a live visual cost-basis chart, and a reverse
          solver that tells you exactly how many shares to buy to hit a target average price.
        </p>
        <div className="article-meta">
          <span>Updated: 2027-01-01</span>
          <span>Browser-only · Saves locally</span>
        </div>
      </header>

      <ToolsNav current={PAGE_PATH} />

      <StockAverageCalculator />

      <h2>Formulas used by this calculator</h2>
      <p>
        Every number above updates directly from two straightforward cost-basis identities—no hidden
        rounding inside intermediate steps, and whole-share rounding clearly separated in the
        reverse solver.
      </p>

      <pre className="code-block">
        <code>
          {
            'Weighted Average Cost  = (Σ(Shares_i × Price_i) + Σ Fees_i) / Σ Shares_i\n' +
            'Breakeven % Move       = ((Weighted Average Cost - Current Price) / Current Price) × 100\n' +
            'Reverse Shares Needed  = (Current Cost + New Fee - Target Avg × Current Shares) / (Target Avg - Next Buy Price)'
          }
        </code>
      </pre>

      <h2>Worked examples</h2>

      <div className="fc-table-wrap">
        <table className="fc-table">
          <thead>
            <tr>
              <th>Scenario</th>
              <th>Starting Position</th>
              <th>Action / Target</th>
              <th>Exact Result</th>
              <th>Key Takeaway</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fc-strong">1. Multi-lot with fees</td>
              <td>100 @ $150 ($5 fee), 50 @ $120 ($5 fee), 50 @ $100 ($0 fee)</td>
              <td>Current price $125.00</td>
              <td className="fc-mono">200 sh · $130.05 avg · −$1,010 P/L</td>
              <td>Needs +4.04% bounce to break even; fees add $0.05/sh.</td>
            </tr>
            <tr>
              <td className="fc-strong">2. Average down target</td>
              <td>100 sh @ $50.00 ($5,000 basis)</td>
              <td>Buy @ $30.00 to hit $40.00 avg ($0 fee)</td>
              <td className="fc-mono">Buy 100 shares ($3,000) → $40.00 avg</td>
              <td>Matching the midpoint requires doubling your share count.</td>
            </tr>
            <tr>
              <td className="fc-strong">3. Average up target</td>
              <td>100 sh @ $20.00 ($2,000 basis)</td>
              <td>Buy @ $30.00 to hit $24.00 avg ($0 fee)</td>
              <td className="fc-mono">66.67 exact → 67 whole sh ($2,010)</td>
              <td>Rounding up to 67 shares lands at $24.01/sh across 167 sh.</td>
            </tr>
            <tr>
              <td className="fc-strong">4. Impossible target</td>
              <td>100 sh @ $50.00 ($5,000 basis)</td>
              <td>Buy @ $30.00 to hit $30.00 or $25.00 avg</td>
              <td className="fc-mono">Blocked with plain-English note</td>
              <td>Buying at $30 can approach $30, but never equal or beat it.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Risk check before averaging down</h2>
      <p>
        Averaging down makes the breakeven percentage look friendlier, but it also concentrates
        more capital into a position that is currently moving against you. Before placing an add-on
        lot, check your total dollar risk in the{' '}
        <Link href="/tools/position-size-calculator/">stock position size calculator</Link> and
        verify that your combined position still respects your max loss per idea.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <div className="compliance-strip">
        <p>
          <strong>Risk disclosure:</strong> This calculator is an educational cost-basis and
          position-planning tool only. It does not account for wash-sale tax rules, partial-lot tax
          elections (FIFO/LIFO), or live broker execution, and is not financial or tax advice.
        </p>
      </div>

      <Related
        links={[
          {
            href: '/tools/position-size-calculator/',
            label: 'Stock position size calculator',
            description: 'Cap total dollar risk before adding to a losing or winning position.',
          },
          {
            href: '/tools/profit-loss-calculator/',
            label: 'Profit & loss calculator',
            description: 'Check net P/L and return % after commissions on a planned exit.',
          },
          {
            href: '/tools/futures-position-size-calculator/',
            label: 'Futures position size calculator',
            description: 'Size ES, MES, NQ, MNQ, CL, and GC contracts by ticks and dollar risk.',
          },
          {
            href: '/tools/trading-journal/',
            label: 'Free trading journal',
            description: 'Track scaled entries and review whether add-ons helped or hurt.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/tools/profit-loss-calculator/',
            label: 'Model your exit P/L',
            description: 'Plug your new weighted average into the P/L calculator.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Verify max risk cap',
            description: 'Ensure the combined share count still fits your risk budget.',
          },
          {
            href: '/tools/',
            label: 'All trading tools',
            description: 'Browse all free browser calculators and simulators.',
          },
        ]}
      />
    </article>
  );
}
