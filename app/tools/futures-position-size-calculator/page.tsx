import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { FuturesPositionSizeCalculator } from '@/components/FuturesPositionSizeCalculator';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { CME_PRESET_LIST, CME_SPECS_VERIFIED_DATE } from '@/lib/futures-calculator';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Futures Position Size & Tick Calculator (ES, MES, NQ, MNQ, CL, GC)';
const PAGE_DESCRIPTION =
  'Free futures position size and tick calculator with verified CME specs for ES, MES, NQ, MNQ, CL, and GC. Size whole contracts from dollar risk, fees, slippage, and optional prop-firm drawdown.';
const PAGE_PATH = '/tools/futures-position-size-calculator/';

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
        url: '/og/futures-position-size-calculator.svg',
        width: 1200,
        height: 630,
        alt: 'Futures Position Size and Tick Calculator — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og/futures-position-size-calculator.svg'],
  },
};

const faqs = [
  {
    q: 'How do you calculate futures position size?',
    a: 'Divide your dollar risk budget by the total dollar risk per contract, then round down to a whole contract: Contracts = floor(Risk Budget / (Stop Ticks × Tick Value + Slippage Ticks × Tick Value + Round-Trip Fee)). Never round up, or a single stop-out will exceed your written risk limit.',
  },
  {
    q: 'What is the difference between a tick and a point in futures?',
    a: 'A tick is the smallest allowed price increment for a contract, while a point is a full 1.00 move in the quoted price. For ES and MES, 1 tick is 0.25 points (4 ticks per point), so ES moves $12.50 per tick and $50 per point, while MES moves $1.25 per tick and $5 per point.',
  },
  {
    q: 'When should I trade MES or MNQ instead of ES or NQ?',
    a: 'Switch to Micros whenever 1 full E-mini contract would force you above your dollar risk cap or leave you with only 1 contract and zero room to scale. Because MES and MNQ are exactly one-tenth the size of ES and NQ, you can match your dollar risk much more precisely on smaller accounts or wide-volatility stops.',
  },
  {
    q: 'Why should I include round-trip fees and slippage in contract sizing?',
    a: 'On tight intraday stops (such as 10–20 ticks on ES or NQ), a $4.50 round-trip commission plus 1–2 ticks of market-order stop slippage can add 10%–25% to your real loss. Counting friction upfront keeps your actual stop-out inside your daily loss limit.',
  },
  {
    q: 'How does the optional prop-firm drawdown constraint work?',
    a: 'Turn on the drawdown checkbox and type the remaining daily loss limit or trailing drawdown dollar buffer from your own account rules. The calculator compares your normal account-risk size against what fits inside that dollar buffer and outputs whichever contract count is smaller.',
  },
  {
    q: 'Does this calculator work for stock shares or options?',
    a: 'No—futures trade in fixed contract multipliers and tick values rather than per-share dollar risk. For equities, use our stock position size calculator; for calls and puts, use the options profit calculator.',
  },
];

export default function FuturesPositionSizeCalculatorPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          webPageJsonLd({
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: PAGE_PATH,
            dateModified: CME_SPECS_VERIFIED_DATE,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/tools/' },
            { name: 'Futures Position Size Calculator', path: PAGE_PATH },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Futures Position Size & Tick Calculator',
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
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Futures Position Size
        Calculator
      </nav>

      <header className="article-head">
        <p className="eyebrow">Futures risk &amp; tick tool · paper first</p>
        <h1>Futures position size &amp; tick calculator</h1>
        <p className="lead">
          Turn a written dollar risk budget and stop distance into whole futures contracts—before
          you touch an order ticket. Includes verified CME presets for <strong>ES, MES, NQ, MNQ,
          CL, and GC</strong>, round-trip fees, slippage ticks, Standard vs. Micro comparison, and
          an optional remaining drawdown cap.
        </p>
        <div className="article-meta">
          <span>CME specs verified: {CME_SPECS_VERIFIED_DATE}</span>
          <span>Browser-only · No broker connection</span>
        </div>
      </header>

      <ToolsNav current={PAGE_PATH} />

      <FuturesPositionSizeCalculator />

      <h2>How futures contract sizing works</h2>
      <p>
        Unlike stocks—where you can buy 37 or 142 shares to hit an exact dollar risk—futures trade
        in discrete contracts with fixed tick sizes and dollar multipliers. Every contract must be
        rounded <strong>down</strong> to a whole number so one stop-out never breaches your written
        risk limit.
      </p>

      {/* Original inline SVG diagram matching Worked Example 1 (ES vs MES) */}
      <figure className="fc-diagram">
        <svg
          viewBox="0 0 760 220"
          role="img"
          aria-label="Diagram comparing 1 ES contract versus 11 MES contracts on a $500 risk budget with a 32-tick stop"
        >
          <rect width="760" height="220" rx="14" fill="#0d1822" stroke="#223648" strokeWidth="1.5" />
          <text x="28" y="34" fill="#59d39a" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">
            SAME $500 RISK BUDGET · SAME 8-POINT (32-TICK) STOP · 1 TICK SLIPPAGE
          </text>

          {/* Left box: ES */}
          <rect x="28" y="54" width="336" height="140" rx="10" fill="#10202e" stroke="#2d4963" />
          <text x="48" y="84" fill="#e9f0f7" fontSize="18" fontWeight="700" fontFamily="system-ui, sans-serif">
            E-mini S&amp;P 500 (ES)
          </text>
          <text x="48" y="108" fill="#9bafc4" fontSize="13" fontFamily="system-ui, sans-serif">
            32 ticks × $12.50 + $12.50 slip + $4.50 fee = $417.00 / ct
          </text>
          <rect x="48" y="124" width="296" height="14" rx="7" fill="#1a2c3d" />
          <rect x="48" y="124" width="247" height="14" rx="7" fill="#59d39a" />
          <text x="48" y="164" fill="#59d39a" fontSize="16" fontWeight="800" fontFamily="system-ui, sans-serif">
            1 contract · $417.00 risk ($83 unused)
          </text>

          {/* Right box: MES */}
          <rect x="396" y="54" width="336" height="140" rx="10" fill="#10202e" stroke="#2d4963" />
          <text x="416" y="84" fill="#e9f0f7" fontSize="18" fontWeight="700" fontFamily="system-ui, sans-serif">
            Micro E-mini S&amp;P 500 (MES)
          </text>
          <text x="416" y="108" fill="#9bafc4" fontSize="13" fontFamily="system-ui, sans-serif">
            32 ticks × $1.25 + $1.25 slip + $1.24 fee = $42.49 / ct
          </text>
          <rect x="416" y="124" width="296" height="14" rx="7" fill="#1a2c3d" />
          <rect x="416" y="124" width="276" height="14" rx="7" fill="#8ab8ff" />
          <text x="416" y="164" fill="#8ab8ff" fontSize="16" fontWeight="800" fontFamily="system-ui, sans-serif">
            11 contracts · $467.39 risk ($32.61 unused)
          </text>
        </svg>
        <figcaption>
          Micro contracts let you dial in risk to the nearest $42 instead of jumping in $417 steps—and
          let you take partial profits at 1R or 2R while keeping a runner.
        </figcaption>
      </figure>

      <pre className="code-block">
        <code>
          {
            'Stop Ticks          = |Entry Price - Stop Price| / Tick Size\n' +
            'Risk per Contract   = (Stop Ticks × Tick Value) + (Slippage Ticks × Tick Value) + Round-Trip Fee\n' +
            'Max Whole Contracts = floor(Effective Risk Budget / Risk per Contract)'
          }
        </code>
      </pre>

      <h2>Verified CME contract specifications</h2>
      <p>
        All preset tick sizes, tick values, and point multipliers below were verified against
        official{' '}
        <a
          href="https://www.cmegroup.com/markets/equities.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          CME Group contract specifications
        </a>{' '}
        on <strong>{CME_SPECS_VERIFIED_DATE}</strong>. Always confirm your broker&apos;s exact
        commission schedule and margin requirements before trading live.
      </p>

      <div className="fc-table-wrap">
        <table className="fc-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Contract</th>
              <th>Exchange</th>
              <th>Contract Unit</th>
              <th>Tick Size</th>
              <th>Tick Value</th>
              <th>Point Value</th>
            </tr>
          </thead>
          <tbody>
            {CME_PRESET_LIST.map((c) => (
              <tr key={c.code}>
                <td className="fc-mono fc-strong">{c.code}</td>
                <td>{c.name}</td>
                <td>{c.exchange}</td>
                <td>{c.contractUnit}</td>
                <td className="fc-mono">{c.tickSize}</td>
                <td className="fc-mono">${c.tickValue.toFixed(2)}</td>
                <td className="fc-mono">${c.pointValue.toLocaleString('en-US')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Worked examples</h2>

      <h3>1. ES Long vs. MES on a $50,000 account (1% risk)</h3>
      <p>
        Suppose you risk 1% ($500) on a Long ES entry at 6,000.00 with a stop at 5,992.00 (8.00
        points = 32 ticks), 1 tick of stop slippage, and $4.50 round-trip fees. Each ES contract
        risks <code>32 × $12.50 + $12.50 + $4.50 = $417.00</code>, which fits{' '}
        <strong>1 ES contract</strong> ($417.00 actual risk). Switching to MES on the exact same
        32-tick stop with $1.24 fees risks <code>$42.49</code> per contract, fitting{' '}
        <strong>11 MES contracts</strong> ($467.39 actual risk) and letting you scale out in
        pieces.
      </p>

      <h3>2. NQ Short with a remaining prop-firm drawdown cap</h3>
      <p>
        On a $100,000 account with a $1,000 normal risk budget, an NQ Short with a 60-tick (15-point)
        stop, $4.50 fee, and 0 slippage risks <code>60 × $5.00 + $4.50 = $304.50</code> per
        contract. Account risk allows <strong>3 NQ contracts</strong> ($913.50). If you already took
        a loss earlier in the session and only have <strong>$650</strong> of remaining daily loss
        buffer, turning on the drawdown cap trims your size to <strong>2 NQ contracts</strong>{' '}
        ($609.00) so one stop-out does not violate your limit.
      </p>

      <h3>3. WTI Crude Oil (CL) when 1 contract is too big</h3>
      <p>
        On a $10,000 account risking 2% ($200), a 50-tick ($0.50) stop on CL with $5.10 fees risks{' '}
        <code>50 × $10.00 + $5.10 = $505.10</code> per contract. The calculator returns{' '}
        <strong>0 contracts</strong> instead of silently rounding up to 1, flagging that you need a
        smaller contract (such as Micro WTI MCL via Custom mode: tick 0.01, $1.00/tick) or a wider
        account buffer.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <div className="compliance-strip">
        <p>
          <strong>Risk disclosure:</strong> Futures trading involves substantial risk of loss and is
          not suitable for every trader. This calculator is an educational paper-planning tool only
          and does not guarantee fills, prevent slippage past stop orders, or constitute financial
          advice.
        </p>
      </div>

      <Related
        links={[
          {
            href: '/tools/position-size-calculator/',
            label: 'Stock position size calculator',
            description: 'Size equity share counts from account risk, entry, and stop price.',
          },
          {
            href: '/tools/stock-average-calculator/',
            label: 'Stock average calculator',
            description: 'Multi-lot cost basis, breakeven %, and reverse target-average solver.',
          },
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Risk/reward calculator',
            description: 'Check breakeven win rate and R-multiple payoff before entering.',
          },
          {
            href: '/tools/trading-journal/',
            label: 'Free trading journal',
            description: 'Log paper or live fills locally and review R-multiples and discipline.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Check R:R expectancy',
            description: 'Pair your contract size with target payoff and breakeven win rate.',
          },
          {
            href: '/tools/trading-journal/',
            label: 'Log the rehearsal',
            description: 'Track whether you respected your stop and contract cap.',
          },
          {
            href: '/tools/',
            label: 'All trading tools',
            description: 'Explore every free browser calculator and simulator.',
          },
        ]}
      />
    </article>
  );
}
