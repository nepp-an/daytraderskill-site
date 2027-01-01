import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { CalculatorIcon, ScaleIcon } from '@/components/icons';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import { UPSTREAM_REPO } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Day Trading Tools: Calculators, Journal & Skill Guides' },
  description:
    'Free day trading tools for paper practice: day trading simulator, position size and risk/reward calculators, P&L, win rate, risk of ruin, and Day Trader Skill guides. Browser-only; no signals or orders.',
  alternates: { canonical: '/tools/' },
  openGraph: {
    title: 'Day Trading Tools: Calculators, Journal & Skill Guides',
    description:
      'Free paper-first day trading tools: position size and risk/reward calculators, a paper journal, and Day Trader Skill guides.',
    url: '/tools/',
    images: [
      {
        url: '/og/tools.svg',
        width: 1200,
        height: 630,
        alt: 'DayTraderSkill.com tools hub — paper-first calculators and guides',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Day Trading Tools: Calculators, Journal & Skill Guides',
    description: 'Position size and risk/reward calculators, a paper journal, and Day Trader Skill guides.',
    images: ['/og/tools.svg'],
  },
};

export default function ToolsHubPage() {
  return (
    <div className="hub-page">
      <JsonLd
        data={webPageJsonLd({
          name: 'Day Trading Tools: Calculators, Journal & Skill Guides',
          description:
            'Free day trading tools for paper practice: day trading simulator, position size and risk/reward calculators, P&L, win rate, risk of ruin, and Day Trader Skill guides. Browser-only; no signals or orders.',
          path: '/tools/',
          dateModified: '2026-12-31',
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools/' },
        ])}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Tools
      </nav>

      <header className="hub-intro">
        <p className="eyebrow">Tools</p>
        <h1>Day trading tools: calculators, journal, and skill guides</h1>
        <p className="lead">
          Free stock position size and risk/reward calculators in the browser, a paper session
          journal, and independent guides to the open-source Day Trader Skill pack. Start with the{' '}
          <Link href="/tools/position-size-calculator/">position size calculator</Link> for a written
          risk amount, then the{' '}
          <Link href="/tools/risk-reward-calculator/">risk/reward calculator</Link>. Every tool here
          has limits. None of it is a signal service, a broker, or a promise of profit. Testing automated rules? Pair these tools with our <Link href="/ai-trading/">ai trading</Link> guide.
        </p>
        <p className="compliance-note">
          <strong>Needs approval:</strong> if a tool can reach an order path, keep a human
          confirmation and do not set it to Always allow. Paper trading remains the default.
        </p>
      </header>

      <ToolsNav current="/tools/" />

      <section aria-labelledby="hub-scope-heading">
        <div className="section-head">
          <p className="eyebrow">Independent guide · paper first</p>
          <h2 id="hub-scope-heading">What this tools hub is, and what it is not</h2>
        </div>
        <p>
          This hub collects the browser tools and install guides that already live on
          DayTraderSkill.com. It is not a broker, not a signal desk, and not the official Day Trader
          Skill website. The software pack itself is the MIT repository at{' '}
          <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
            github.com/Jakeschincariol/day-trader-skill
          </a>
          . When this guide and the repository disagree about how a command currently behaves, verify
          the repository.
        </p>
        <p>
          A paper-first order of use is enough for most visits: size a practice position, check the
          planned payoff, write the session down, and only then consider installing Claude skills.
          Read the <Link href="/safety/">safety checklist</Link> before any order-capable connector.
          None of these pages promises a return, ranks a strategy, or trades on your behalf.
        </p>
        <ol className="steps">
          <li>
            Open the <Link href="/tools/position-size-calculator/">position size calculator</Link>{' '}
            with a written risk amount, entry, and stop — not a live quote feed.
          </li>
          <li>
            Check the planned payoff in the{' '}
            <Link href="/tools/risk-reward-calculator/">risk/reward calculator</Link>. The break-even
            hit rate it shows is arithmetic before costs.
          </li>
          <li>
            Record the rehearsal in the <Link href="/paper-trading/#paper-journal">paper journal</Link>{' '}
            on the paper-trading guide.
          </li>
          <li>
            If you still want the Claude pack, use the{' '}
            <Link href="/install/">Day Trader Skill install guide</Link> and keep Needs approval on
            anything that can reach an order path.
          </li>
        </ol>
      </section>

      <section aria-labelledby="calculators-heading">
        <div className="section-head">
          <p className="eyebrow">Free · no login · paper first</p>
          <h2 id="calculators-heading">Simulators and paper-first calculators</h2>
          <p>
            Browser-only tools for a written plan. None connect to a broker or place a live order.
            The day trading simulator replays delayed daily history; calculators do arithmetic for a
            paper plan.
          </p>
        </div>

        <div className="index-grid">
          <article className="index-card">
            <p className="card-kicker">Primary simulator</p>
            <h2>
              <Link href="/tools/day-trading-simulator/">Day trading simulator</Link>
            </h2>
            <p>
              Delayed daily OHLC for major symbols, market/limit/stop orders, adjustable slippage
              and fees, CSV fill export. Primary page for the <em>day trading simulator</em>{' '}
              keyword — not the paper-trading concept guide.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/day-trading-simulator/">Open the day trading simulator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Sequence model</p>
            <h2>
              <Link href="/tools/trading-simulator/">Trading simulator</Link>
            </h2>
            <p>
              Multi-trade equity paths from win rate and average win/loss. Distinct from the order
              ticket.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/trading-simulator/">Open the trading simulator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Portfolio lots</p>
            <h2>
              <Link href="/tools/stock-simulator/">Stock simulator</Link>
            </h2>
            <p>
              Synthetic multi-name share lots with manual marks. Stock-simulator intent, not a
              cloned day-trade ticket.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/stock-simulator/">Open the stock simulator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Local-first journal</p>
            <h2>
              <Link href="/tools/trading-journal/">Free trading journal</Link>
            </h2>
            <p>
              Log entry, stop, exit, R-multiple, and rule adherence in local storage. Auto-computes
              win rate, expectancy, cumulative R curve, CSV export, and Bar Replay import.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/trading-journal/">trading journal</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Daily chart drill</p>
            <h2>
              <Link href="/tools/candlestick-pattern-quiz/">Daily candlestick pattern quiz</Link>
            </h2>
            <p>
              5 daily real 2022–2025 SPY, QQQ, AAPL, and NVDA charts with 3 progressive hints,
              3-day outcome reveal, and shareable scorecard.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/candlestick-pattern-quiz/">candlestick pattern quiz</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <span className="tool-teaser-icon" aria-hidden="true">
              <CalculatorIcon size={22} />
            </span>
            <p className="card-kicker">Risk sizing</p>
            <h2>
              <Link href="/tools/position-size-calculator/">Position size calculator</Link>
            </h2>
            <p>
              Account size, risk percentage, entry price, and stop distance become a suggested share
              count and position value.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/position-size-calculator/">Open the position size calculator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <span className="tool-teaser-icon" aria-hidden="true">
              <ScaleIcon size={22} />
            </span>
            <p className="card-kicker">Payoff check</p>
            <h2>
              <Link href="/tools/risk-reward-calculator/">Risk-reward calculator</Link>
            </h2>
            <p>
              Entry, stop, and target become an R:R ratio, potential profit and loss, and a
              break-even hit rate before costs.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/risk-reward-calculator/">Open the risk-reward calculator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">P&amp;L</p>
            <h2>
              <Link href="/tools/profit-loss-calculator/">Profit loss calculator</Link>
            </h2>
            <p>Entry, exit, shares, side, and fees → gross and net P&amp;L.</p>
            <ul className="card-links">
              <li>
                <Link href="/tools/profit-loss-calculator/">Open the profit loss calculator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Sample stats</p>
            <h2>
              <Link href="/tools/win-rate-calculator/">Win rate calculator</Link>
            </h2>
            <p>Wins, losses, and average sizes → win rate and expectancy.</p>
            <ul className="card-links">
              <li>
                <Link href="/tools/win-rate-calculator/">Open the win rate calculator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Sizing warning</p>
            <h2>
              <Link href="/tools/risk-of-ruin-calculator/">Risk of ruin calculator</Link>
            </h2>
            <p>Educational ruin estimate from edge and risk units.</p>
            <ul className="card-links">
              <li>
                <Link href="/tools/risk-of-ruin-calculator/">Open the risk of ruin calculator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Combined plan</p>
            <h2>
              <Link href="/tools/day-trading-calculator/">Day trading calculator</Link>
            </h2>
            <p>Size + stop + target on one planning screen.</p>
            <ul className="card-links">
              <li>
                <Link href="/tools/day-trading-calculator/">Open the day trading calculator →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Options payoff</p>
            <h2>
              <Link href="/tools/options-profit-calculator/">Options profit calculator</Link>
            </h2>
            <p>
              Call or put, long or short, strike, premium, and contracts → breakeven, max profit,
              max loss, and expiry P/L table.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/options-profit-calculator/">options profit calculator</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Futures risk &amp; ticks</p>
            <h2>
              <Link href="/tools/futures-position-size-calculator/">
                Futures position size calculator
              </Link>
            </h2>
            <p>
              Verified CME presets for ES, MES, NQ, MNQ, CL, and GC plus custom contracts → whole
              contracts from dollar risk, fees, slippage, Standard vs. Micro comparison, and
              optional drawdown cap.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/futures-position-size-calculator/">
                  Open futures position size calculator →
                </Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Multi-lot cost basis</p>
            <h2>
              <Link href="/tools/stock-average-calculator/">Stock average calculator</Link>
            </h2>
            <p>
              Unlimited purchase lots with optional fees, visual cost-basis chart, breakeven % move,
              and reverse solver for exact shares needed to reach a target average price.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/stock-average-calculator/">
                  Open stock average calculator →
                </Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <span className="tool-teaser-icon" aria-hidden="true">
              <CalculatorIcon size={22} />
            </span>
            <p className="card-kicker">Practice record</p>
            <h2>
              <Link href="/paper-trading/#paper-journal">Paper checklist and journal</Link>
            </h2>
            <p>
              A first-session checklist and a printable journal embedded in the paper trading guide.
              No account is created.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/paper-trading/#paper-journal">Open the paper journal →</Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section aria-labelledby="tool-guides-heading">
        <div className="section-head">
          <h2 id="tool-guides-heading">Tool guides</h2>
          <p>Start with the general skill setup, then choose a specific workflow only if it fits.</p>
        </div>

        <div className="index-grid">
          <article className="index-card">
            <p className="card-kicker">Setup guide</p>
            <h2>
              <Link href="/tools/install-claude-skills/">How to install Claude skills</Link>
            </h2>
            <p>
              A vendor-neutral walkthrough: repository install, Claude Code plugins, manual skill
              folders, permission checks, testing, updates, and removal.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/install-claude-skills/">Read the install guide →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Featured tool</p>
            <h2>
              <Link href="/install/">Day Trader Skill install</Link>
            </h2>
            <p>
              Four install paths for the third-party Claude skills pack, plus Python and SEC
              identity notes. Independent guide; not the official project site.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/install/">Open the install guide →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Reference</p>
            <h2>
              <Link href="/skills/">The 11 skill modules</Link>
            </h2>
            <p>
              What each <code className="inline">trader-*</code> Claude command does, what it reads,
              what it writes, and where the human approval gate sits. Those names are commands, not
              website paths.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/skills/">Browse the module index →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Comparison</p>
            <h2>
              <Link href="/vs/">Claude trading tools compared</Link>
            </h2>
            <p>
              Workflow fit, broker reach, and update risk — compared without star-count theater or
              performance rankings.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/vs/">Read the comparison →</Link>
              </li>
            </ul>
          </article>

          <article className="index-card">
            <p className="card-kicker">Guardrail</p>
            <h2>
              <Link href="/safety/">Safety and approval gates</Link>
            </h2>
            <p>
              Paper default, typed confirmation, Needs approval, secret handling, and the claims this
              site refuses to make.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/safety/">Review the safety checklist →</Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="split-panel" aria-labelledby="selection-heading">
        <div>
          <p className="eyebrow">Before you install</p>
          <h2 id="selection-heading">A five-minute tool check</h2>
          <p>
            A tool can be useful and still be a bad fit. Check the source, the permissions, and the
            failure modes before you connect it to anything that matters.
          </p>
          <p>
            For trading workflows, test on paper first. A tool that cannot explain its output, or
            that asks for blanket approval, is not a shortcut — it is a new risk.
          </p>
        </div>
        <div>
          <ul className="checklist">
            <li>Who maintains it, and when was the last code push?</li>
            <li>Does it run code or make network requests?</li>
            <li>What permissions does it need, and can they be narrower?</li>
            <li>Does it require a typed confirmation before an order?</li>
            <li>Can you remove it cleanly and audit what it wrote?</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="calculator-limits-heading">
        <div className="section-head">
          <h2 id="calculator-limits-heading">Limits that stay in the browser</h2>
        </div>
        <p>
          The calculators run in your browser and do not store a trading account on this site. They
          cannot see a bid, an ask, a fill, or a margin rule. If your written plan uses a stop that
          a fast market can gap through, the “max loss” on the screen is only the loss at the planned
          stop price — the same caution as on the <Link href="/faq/">FAQ</Link> and{' '}
          <Link href="/safety/">safety</Link> pages.
        </p>
        <p>
          The Claude skill guides on this hub are tutorials, not a substitute for the official
          repository. Command names such as trader-scanner are Claude Code commands; this site’s
          scanner page is <Link href="/skills/scanner/">the scanner guide</Link>, listed with the
          other modules on the <Link href="/skills/">skills index</Link>.
        </p>
      </section>

      <div className="tool-note">
        <strong>Independence note.</strong>
        <p>
          Day Trader Skill is a third-party MIT project on GitHub. DayTraderSkill.com is an
          independent guide, <strong>not the official project site</strong> and not affiliated with
          its authors. Canonical source:{' '}
          <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
            github.com/Jakeschincariol/day-trader-skill
          </a>
          .
        </p>
      </div>

      <Related
        links={[
          {
            href: '/tools/install-claude-skills/',
            label: 'How to install Claude skills',
            description: 'General setup, testing, and permissions.',
          },
          {
            href: '/paper-trading/',
            label: 'Practice before real money',
            description: 'What a simulator can and cannot teach.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'The non-negotiables for trading tools.',
          },
          {
            href: '/compare/day-trading-simulator-vs-paper-trading/',
            label: 'Day trading simulator vs paper trading',
            description: 'When to use historical bar replay vs live-feed paper trading.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/tools/position-size-calculator/',
            label: 'Size a paper position',
            description: 'Risk budget and stop distance → suggested shares.',
          },
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Check the planned payoff',
            description: 'Entry, stop, and target → R:R before costs.',
          },
          {
            href: '/paper-trading/',
            label: 'Rehearse the workflow',
            description: 'Flow, checklist, and journal for a simulated session.',
          },
        ]}
      />
    </div>
  );
}
