import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd, type FaqItem } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { TradingJournal } from '@/components/TradingJournal';
import { breadcrumbJsonLd, webPageJsonLd, withPageOg } from '@/lib/seo';
import { BRAND, SITE_ORIGIN } from '@/lib/site';

const PAGE_PATH = '/tools/trading-journal/';
const PAGE_TITLE = 'Free Trading Journal: Log Trades, R-Multiples & Win Rate (No Signup)';
const PAGE_DESC =
  'Free browser trading journal: log entry, stop, exit, R-multiple and rule adherence in local storage. Auto-calculates win rate, expectancy, cumulative R curve and CSV export.';

export const metadata: Metadata = withPageOg({
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_PATH,
    images: [
      {
        url: '/og/trading-journal.svg',
        width: 1200,
        height: 630,
        alt: 'Free Trading Journal — R-multiples, rule adherence, and equity curve',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ['/og/trading-journal.svg'],
  },
});

const FAQS: FaqItem[] = [
  {
    q: 'Is this trading journal free and private?',
    a: 'Yes. It is completely free, requires no account or login, and never sends your trades to a server. Everything runs locally in your browser.',
  },
  {
    q: 'Where is my trade data stored?',
    a: 'Entries are saved in your browser localStorage under dts_trading_journal_v1. Clearing site data or switching browsers will start a fresh log, so use Export CSV whenever you want a backup.',
  },
  {
    q: 'How is R-multiple calculated?',
    a: '1R is the planned risk per share between your entry and initial stop. For a long trade, R = (Exit − Entry) ÷ (Entry − Stop). For a short trade, R = (Entry − Exit) ÷ (Stop − Entry).',
  },
  {
    q: 'How does this differ from a spreadsheet or printable template?',
    a: 'A blank spreadsheet makes you wire up formulas and charts by hand. This tool validates stops, computes R-multiples, splits plan-followed vs rule-break averages, plots your cumulative R curve automatically, and still exports clean CSV when you want a spreadsheet copy.',
  },
  {
    q: 'Can I export my journal to CSV?',
    a: 'Yes. Click Export CSV at the top of the journal to download a standard RFC-4180 CSV file of your current filtered view — it works offline too.',
  },
  {
    q: 'Can I import my Bar Replay simulator runs?',
    a: 'Yes. After finishing a session in the Day Trading Simulator Bar Replay mode, return here and click Import Bar Replay runs to pull those saved runs straight into your journal.',
  },
];

const WEB_APP_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Free Trading Journal',
  url: `${SITE_ORIGIN}${PAGE_PATH}`,
  description: PAGE_DESC,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any (web browser)',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  publisher: {
    '@type': 'Organization',
    name: BRAND,
    url: SITE_ORIGIN,
  },
};

export default function TradingJournalPage() {
  return (
    <article className="article-page">
      <JsonLd
        data={webPageJsonLd({
          name: PAGE_TITLE,
          description: PAGE_DESC,
          path: PAGE_PATH,
          dateModified: '2026-12-31',
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools/' },
          { name: 'Trading Journal', path: PAGE_PATH },
        ])}
      />
      <JsonLd data={WEB_APP_LD} />
      <JsonLd data={faqJsonLd(FAQS)} />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / Trading Journal
      </nav>

      <header className="page-header">
        <p className="eyebrow">Free browser tool · local storage · no signup</p>
        <h1>Free Trading Journal</h1>
        <p className="lead">
          Log entry, stop, exit, setup tag, and whether you followed your plan. The journal tracks
          win rate, expectancy, rule adherence, and your cumulative R-multiple curve locally in your
          browser — with one-click CSV export and Bar Replay import.
        </p>
      </header>

      <ToolsNav current={PAGE_PATH} />

      <TradingJournal />

      <h2>Why R-multiples beat raw dollar P/L</h2>
      <p>
        Dollar P/L hides risk. Making $200 on a trade where you risked $100 (+2.00R) is a solid
        outcome; making $200 on a trade where you risked $600 (+0.33R) is thin compensation for a
        wide stop. When you switch tickers, scale share size up, or move from paper to a small live
        account, dollar totals stop being comparable.
      </p>
      <p>
        Scoring every trade in R-multiples puts a 20-share NVDA trade and a 65-share SPY trade on
        the exact same yardstick. It also exposes the single biggest leak in most retail logs:
        moving a stop wider turns a planned −1.00R loss into −1.75R or −2.50R, which quietly wipes
        out two good winners.
      </p>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Trade</th>
              <th>Entry / Stop / Exit</th>
              <th>Shares</th>
              <th>Dollar P/L</th>
              <th>R-Multiple</th>
              <th>What it tells you</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SPY Long</td>
              <td>586.40 / 584.90 / 589.70</td>
              <td>65</td>
              <td>+$214.50</td>
              <td>+2.20R</td>
              <td>Clean payoff relative to a tight $1.50 stop.</td>
            </tr>
            <tr>
              <td>NVDA Long</td>
              <td>132.50 / 130.50 / 130.50</td>
              <td>50</td>
              <td>−$100.00</td>
              <td>−1.00R</td>
              <td>Normal planned loss; stop respected.</td>
            </tr>
            <tr>
              <td>AAPL Long</td>
              <td>248.00 / 246.80 / 245.90</td>
              <td>80</td>
              <td>−$168.00</td>
              <td>−1.75R</td>
              <td>Rule break: held past stop and took extra damage.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to review your journal in 5 minutes after the close</h2>
      <p>
        A journal only helps if you actually fill it out while the session is fresh. Keep the
        end-of-day pass short enough that you never skip it:
      </p>
      <ol className="steps">
        <li>
          <strong>Tag the setup honestly.</strong> If a trade did not fit Breakout, Pullback, VWAP
          Reclaim, or Gap Fade, tag it <em>Other</em>. After 20 trades, filter by setup to see which
          pattern actually carries your expectancy.
        </li>
        <li>
          <strong>Grade rule adherence before looking at P/L.</strong> Mark{' '}
          <em>Followed plan: No</em> any time you chased early, skipped a stop, or sized up out of
          frustration. Compare <em>Plan Avg R</em> against <em>Break Avg R</em> in the dashboard
          above.
        </li>
        <li>
          <strong>Separate good losses from bad wins.</strong> A −1.00R stop-out that followed your
          checklist is a good trade; a +0.80R win where you removed your stop is a habit that
          eventually blows up. Check your sample math in the{' '}
          <Link href="/tools/win-rate-calculator/">win rate calculator</Link> and{' '}
          <Link href="/tools/risk-of-ruin-calculator/">risk of ruin calculator</Link>.
        </li>
        <li>
          <strong>Feed the numbers back into tomorrow&apos;s sizing.</strong> Before the next open,
          compute exact share count in the{' '}
          <Link href="/tools/position-size-calculator/">position size calculator</Link>, rehearse
          execution in the <Link href="/tools/day-trading-simulator/">day trading simulator</Link>,
          or sharpen chart reading with the{' '}
          <Link href="/tools/candlestick-pattern-quiz/">candlestick pattern quiz</Link>.
        </li>
      </ol>

      <h2>Frequently asked questions</h2>
      <FaqList items={FAQS} />

      <div className="callout">
        <p>
          Need a static printable log or first-session checklist instead? See the{' '}
          <Link href="/paper-trading/#paper-journal">printable paper journal template</Link> on our
          paper trading guide. Educational tool only — not financial advice.
        </p>
      </div>

      <Related
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Replay 2022–2025 daily bars and import your finished runs right here.',
          },
          {
            href: '/tools/candlestick-pattern-quiz/',
            label: 'Daily candlestick pattern quiz',
            description: '5 daily real-chart puzzles with progressive hints and 3-day outcomes.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Position size calculator',
            description: 'Turn a fixed risk budget and stop distance into exact share count.',
          },
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Risk/reward calculator',
            description: 'Check planned R-multiple and break-even win rate before entering.',
          },
          {
            href: '/paper-trading/',
            label: 'Paper trading guide',
            description: 'Concept overview, first-session checklist, and printable log.',
          },
        ]}
      />
      <NextPath
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Run a Bar Replay session',
            description: 'Practice on real 2022–2025 daily bars, then import the run.',
          },
          {
            href: '/tools/candlestick-pattern-quiz/',
            label: 'Take today’s 5-chart quiz',
            description: 'Drill real price action with 3-step hints.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Size your next practice trade',
            description: 'Lock 1R before you place an order.',
          },
        ]}
      />
    </article>
  );
}
