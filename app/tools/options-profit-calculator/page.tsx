import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { OptionsProfitCalculator } from '@/components/OptionsProfitCalculator';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Options Profit Calculator: Call & Put P/L, Breakeven, Max Loss';
const PAGE_DESCRIPTION =
  'Free options profit calculator: enter call or put, strike, premium and contracts to see breakeven, max profit, max loss and P/L at any price. Paper-first, not financial advice.';
const PAGE_PATH = '/tools/options-profit-calculator/';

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
        url: '/og/options-profit-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Options Profit Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og/options-profit-calculator.svg'],
  },
};

const faqs = [
  {
    q: 'Is this options profit calculator free?',
    a: 'Yes. It is completely free, runs locally in your browser, and has no usage limits or paywalls.',
  },
  {
    q: 'How do you calculate options profit?',
    a: 'At expiration, a long call pays (max(0, stock price − strike) − premium) × 100 × contracts, and a long put pays (max(0, strike − stock price) − premium) × 100 × contracts. Short positions flip the sign: you keep the premium minus any intrinsic value owed.',
  },
  {
    q: 'What is the breakeven for a call option?',
    a: 'For both long and short calls at expiration, breakeven is strike price plus premium per share (K + premium). For example, a $100 call bought for $3.00 breaks even at $103.00 before commissions.',
  },
  {
    q: 'What is the max loss on a long call?',
    a: 'Your maximum loss on a long call is the total premium paid: premium × 100 × contracts. Even if the stock drops well below the strike, the option simply expires worthless and you cannot lose more than the debit you paid.',
  },
  {
    q: 'Does it handle short calls and short puts?',
    a: 'Yes. Switch Position to Short (Sell) to calculate credit received, breakeven, capped max profit, and max loss—including unlimited upside risk on a naked short call and downside assignment risk on a short put.',
  },
  {
    q: 'Do I need an account or a broker connection?',
    a: 'No. There is no login, no broker link, and no order routing. Type your own strike, premium, and test prices to rehearse option math on paper.',
  },
];

export default function OptionsProfitCalculatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          webPageJsonLd({
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: PAGE_PATH,
            dateModified: '2026-12-31',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/tools/' },
            { name: 'Options Profit Calculator', path: PAGE_PATH },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Options Profit Calculator',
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
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Options Profit Calculator
      </nav>
      <ToolsNav current={PAGE_PATH} />

      <header className="article-head">
        <p className="eyebrow">Tools · Free · browser-only</p>
        <h1>Options Profit Calculator</h1>
        <p className="article-meta">
          <span>Reviewed 31 December 2026</span>
          <span>Not financial advice</span>
        </p>
      </header>

      <div className="tldr">
        Enter call or put, long or short, strike, premium, and contract count to see breakeven, max
        profit, max loss, and expiry P/L across stock prices. Runs locally in your browser.
      </div>

      <OptionsProfitCalculator />

      <h2>Options profit formula</h2>
      <p>
        Standard US equity options control <strong>100 shares per contract</strong>. At expiration,
        time value drops to zero, so P/L comes down to intrinsic value versus the premium paid or
        collected:
      </p>
      <ul>
        <li>
          <strong>Long call:</strong>{' '}
          <code>P/L = (max(0, S − K) − premium) × 100 × contracts</code>.{' '}
          <code>Breakeven = K + premium</code>. Max loss is capped at the debit paid (
          <code>premium × 100</code> per contract); upside is uncapped.
        </li>
        <li>
          <strong>Long put:</strong>{' '}
          <code>P/L = (max(0, K − S) − premium) × 100 × contracts</code>.{' '}
          <code>Breakeven = K − premium</code>. Max loss is <code>premium × 100</code> per contract;
          max profit occurs if the stock falls to $0.
        </li>
        <li>
          <strong>Short call:</strong>{' '}
          <code>P/L = (premium − max(0, S − K)) × 100 × contracts</code>.{' '}
          <code>Breakeven = K + premium</code>. Max profit is <code>premium × 100</code> per
          contract, while max loss on an uncovered call is <strong>unlimited</strong>.
        </li>
        <li>
          <strong>Short put:</strong>{' '}
          <code>P/L = (premium − max(0, K − S)) × 100 × contracts</code>.{' '}
          <code>Breakeven = K − premium</code>. Max profit is <code>premium × 100</code> per
          contract; max loss down to $0 is <code>(K − premium) × 100</code> per contract.
        </li>
        <li>
          <strong>Vertical spread:</strong>{' '}
          <code>Max profit = spread width − net debit</code> (times <code>100 × contracts</code>)
          for a debit spread, with max loss capped at the net debit. For a credit spread, max profit
          is the net credit and max loss is <code>spread width − net credit</code>.
        </li>
      </ul>
      <p>
        Comparing a planned option trade against a straight equity plan? Check payoff ratios in the{' '}
        <Link href="/tools/risk-reward-calculator/">risk-reward calculator</Link> or share P/L with
        fees in the <Link href="/tools/profit-loss-calculator/">profit loss calculator</Link>.
      </p>

      <h2>Worked examples</h2>
      <p>
        Each example below uses 1 contract (100 shares) before commissions, exchange fees, or
        assignment charges. Rehearse these numbers in{' '}
        <Link href="/paper-trading/">paper trading</Link> before risking real cash, and review the{' '}
        <Link href="/safety/">safety checklist</Link> if you use any order-capable software.
      </p>

      <h3>1. Long call</h3>
      <p>
        You buy 1 call with strike <strong>$100</strong> for a <strong>$3.00</strong> premium ($300
        total cost). If the stock finishes at $110, the call has $10 of intrinsic value ($1,000),
        leaving a <strong>+$700</strong> net gain. At $102 it still has $2 of value ($200) but nets
        a <strong>-$100</strong> loss because it finished below the $103 breakeven.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Calculation</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Total cost (max loss)</td>
              <td>$3.00 × 100</td>
              <td>$300 (at $100 or below)</td>
            </tr>
            <tr>
              <td>Breakeven</td>
              <td>$100 + $3.00</td>
              <td>$103.00</td>
            </tr>
            <tr>
              <td>P/L at $110 expiry</td>
              <td>($10 − $3.00) × 100</td>
              <td>+$700</td>
            </tr>
            <tr>
              <td>P/L at $102 expiry</td>
              <td>($2 − $3.00) × 100</td>
              <td>-$100</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>2. Long put</h3>
      <p>
        You buy 1 put with strike <strong>$100</strong> for <strong>$2.50</strong> ($250 total
        cost). The trade breaks even when the stock drops to <strong>$97.50</strong>. If it closes
        at $90 at expiration, the put is worth $10 per share ($1,000), netting <strong>+$750</strong>{' '}
        after the $250 cost.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Calculation</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Total cost (max loss)</td>
              <td>$2.50 × 100</td>
              <td>$250 (at $100 or above)</td>
            </tr>
            <tr>
              <td>Breakeven</td>
              <td>$100 − $2.50</td>
              <td>$97.50</td>
            </tr>
            <tr>
              <td>P/L at $90 expiry</td>
              <td>($10 − $2.50) × 100</td>
              <td>+$750</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>3. Short put (cash-secured)</h3>
      <p>
        You sell 1 cash-secured put at strike <strong>$50</strong> and collect{' '}
        <strong>$1.20</strong> ($120 credit), holding $5,000 cash aside in case of assignment. If
        the stock finishes at $48, you are assigned 100 shares at $50: net outlay is $5,000 − $120 ={' '}
        <strong>$4,880</strong>, or <strong>$48.80</strong> per share (your breakeven). If the stock
        stays at or above $50, you keep the full <strong>$120</strong> max profit.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Calculation</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Max profit</td>
              <td>$1.20 × 100</td>
              <td>+$120 (at $50 or above)</td>
            </tr>
            <tr>
              <td>Breakeven / net cost basis</td>
              <td>($5,000 − $120) / 100</td>
              <td>$48.80 per share ($4,880 total)</td>
            </tr>
            <tr>
              <td>P/L at $48 expiry</td>
              <td>($1.20 − $2.00) × 100</td>
              <td>-$80</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>4. Bull call spread</h3>
      <p>
        You buy the <strong>$100 call</strong> at $3.00 and sell the <strong>$110 call</strong> at
        $1.20 for a net debit of <strong>$1.80</strong> ($180). Selling the higher strike lowers
        your upfront cost and moves breakeven down to <strong>$101.80</strong>, while capping upside
        at the $10 spread width minus the $1.80 debit (<strong>+$820</strong> at $110 or above).
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Calculation</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Net debit (max loss)</td>
              <td>($3.00 − $1.20) × 100</td>
              <td>$180 (at $100 or below)</td>
            </tr>
            <tr>
              <td>Breakeven</td>
              <td>$100 + $1.80</td>
              <td>$101.80</td>
            </tr>
            <tr>
              <td>Max profit (at $110+)</td>
              <td>($10 − $1.80) × 100</td>
              <td>+$820</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>5. Covered call</h3>
      <p>
        You already hold <strong>100 shares</strong> bought at $100 and sell 1{' '}
        <strong>$105 call</strong> for $2.00 ($200 credit). If the stock finishes at $105 or higher,
        your shares are called away for ($105 − $100) + $2.00 = <strong>$7.00/share</strong>{' '}
        (<strong>+$700</strong> total). The $2.00 credit cushions downside to a{' '}
        <strong>$98.00</strong> breakeven; at $95, the combined position is down $3.00/share (
        <strong>-$300</strong>).
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Calculation</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Max profit (called away at $105+)</td>
              <td>(($105 − $100) + $2.00) × 100</td>
              <td>+$700 ($7.00/share)</td>
            </tr>
            <tr>
              <td>Breakeven stock price</td>
              <td>$100 − $2.00</td>
              <td>$98.00</td>
            </tr>
            <tr>
              <td>Combined P/L at $95</td>
              <td>(($95 − $100) + $2.00) × 100</td>
              <td>-$300 (-$3.00/share)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Options terms explained</h2>
      <dl className="terms-dl">
        <dt>Strike</dt>
        <dd>
          The fixed price per share (<code>K</code>) at which a call buyer can buy shares or a put
          buyer can sell shares if the contract is exercised.
        </dd>

        <dt>Premium</dt>
        <dd>
          The quoted price per share of the option contract. Multiply by 100 to get the dollar cost
          (for buyers) or credit (for sellers) of one standard equity contract.
        </dd>

        <dt>Intrinsic value</dt>
        <dd>
          The built-in exercise value of an option right now: <code>max(0, S − K)</code> for a call
          and <code>max(0, K − S)</code> for a put. It can never be negative.
        </dd>

        <dt>Time value</dt>
        <dd>
          The portion of the premium above intrinsic value (<code>premium − intrinsic value</code>).
          It reflects remaining time to expiration and expected price swings, and decays to $0 at
          expiry.
        </dd>

        <dt>Breakeven</dt>
        <dd>
          The stock price at expiration where total P/L equals $0 before fees: <code>K + premium</code>{' '}
          for calls and <code>K − premium</code> for puts.
        </dd>

        <dt>In the money / At the money / Out of the money</dt>
        <dd>
          <strong>ITM</strong> means the option has positive intrinsic value (call with{' '}
          <code>S &gt; K</code>, put with <code>S &lt; K</code>). <strong>ATM</strong> means the
          stock sits right at the strike (<code>S = K</code>). <strong>OTM</strong> means intrinsic
          value is zero and the contract expires worthless if nothing changes.
        </dd>

        <dt>Assignment</dt>
        <dd>
          The obligation placed on an option seller when a buyer exercises: a short call seller
          delivers 100 shares at the strike, and a short put seller buys 100 shares at the strike.
        </dd>

        <dt>Implied volatility</dt>
        <dd>
          The market&apos;s forecast of how much the stock could move, backed out of option prices.
          Higher implied volatility makes both calls and puts more expensive before expiration,
          though expiry payoff still depends only on the final stock price.
        </dd>

        <dt>Theta</dt>
        <dd>
          The rate at which an option loses time value each day as expiration approaches, all else
          equal. Theta works against option buyers and in favor of option sellers.
        </dd>
      </dl>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <Related
        links={[
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Risk-reward calculator',
            description: 'Compare planned risk, target reward, and break-even win rate.',
          },
          {
            href: '/tools/profit-loss-calculator/',
            label: 'Profit loss calculator',
            description: 'Calculate long and short stock P/L including fees.',
          },
          {
            href: '/paper-trading/',
            label: 'Paper trading guide',
            description: 'Rehearse trade plans and log sessions before risking live money.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Paper-first guardrails and human-approval rules.',
          },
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
            href: '/paper-trading/',
            label: 'Practice on paper first',
            description: 'Walk through the paper workflow and session journal.',
          },
          {
            href: '/safety/',
            label: 'Review the safety checklist',
            description: 'Hard rules and approval boundaries.',
          },
        ]}
      />
    </article>
  );
}
