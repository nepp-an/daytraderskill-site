import type { Metadata } from 'next';
import Link from 'next/link';
import { faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

const PATH = '/ai-trading/';
const TITLE = 'AI Trading: What It Is, How It Works, and Free Tools to Test It';
const DESCRIPTION =
  'AI trading explained: what it is, how AI trading works, the limits and risks, and free browser tools to test it with paper money — no signup.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [
      {
        url: '/og/ai-trading.svg',
        width: 1200,
        height: 630,
        alt: 'AI Trading — what it is, how it works, the limits, and free tools to test it',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/ai-trading.svg'],
  },
};

const faqs = [
  {
    q: 'Is AI trading free to try?',
    a: 'Yes. You can test the exact rule sets behind AI trading with zero capital and no signup by using browser simulators, free position-size math, and a broker paper account. Pay for nothing until a written rule set survives months of out-of-sample paper fills with realistic spreads and fees.',
  },
  {
    q: 'How do I start AI trading as a beginner?',
    a: 'Start with market mechanics and risk math before touching any model or script. Learn how orders fill, rehearse one simple rule set in a paper simulator, size every trade from a fixed percent risk cap, and log every entry and exit for at least 50 paper trades.',
  },
  {
    q: 'Do I need a paid AI trading app or platform?',
    a: 'No. Most paid retail apps wrap basic technical indicators or a language model prompt in a subscription dashboard without giving you real edge or auditability. Free paper simulators, open-source scripts, and standard broker demo accounts let you inspect every rule yourself.',
  },
  {
    q: 'Does AI trading actually work?',
    a: 'It works as an automation and research layer — scanning tickers faster, enforcing stops without hesitation, and logging trades cleanly. It does not work as a crystal ball. Whether an AI trading setup makes or loses money depends on the underlying edge, transaction costs, and risk limits, not the AI label.',
  },
  {
    q: 'Can AI trading lose money?',
    a: 'Yes, and often faster than manual trading. A buggy script, an overfit backtest, a regime shift, or a wide spread during news can stack losing fills in seconds if hard position-size caps and daily loss limits are not enforced outside the model.',
  },
  {
    q: 'Can ChatGPT or Claude trade for me?',
    a: 'Not directly. A language model only outputs text or tool calls; it has no brokerage account, no live market feed, and no awareness of whether an order actually filled unless you wire it into external code and approve the path. See our Claude trading bot guide for what an LLM can safely assist with on paper.',
    link: { href: '/claude-trading-bot/', label: 'Claude trading bot guide' },
  },
];

const compareRows = [
  {
    approach: 'AI trading',
    decision:
      'A statistical model, ML classifier, or LLM scores inputs (prices, volume, text) and outputs a trade idea, size, or order inside hard guardrails.',
    coding: 'Usually yes (Python or API glue) for auditable setups; no-code apps hide the rules.',
    risk: 'Overfitting to past noise, silent regime drift, and hallucinated logic when inputs shift.',
  },
  {
    approach: 'Rule-based algo trading',
    decision:
      'Explicit if/then code (breakouts, moving-average filters, volatility stops) executes identically every time a condition triggers.',
    coding: 'Yes — Pine Script, Python, or broker rule builders.',
    risk: 'Brittle thresholds that bleed during choppy regimes, plus bugs or slippage on fast tape.',
  },
  {
    approach: 'Manual trading',
    decision:
      'A human reads the chart, checks the plan, sizes the trade, and clicks buy or sell.',
    coding: 'None.',
    risk: 'Hesitation, revenge sizing, moving stops, and inconsistent execution across sessions.',
  },
];

const pipelineStages = [
  {
    num: '01',
    title: '01 Data',
    body: 'Every AI trading system starts with historical and live inputs: OHLCV bars, bid-ask quotes, volume, earnings dates, or news headlines. If the dataset drops delisted stocks (survivorship bias) or fails to adjust for stock splits and dividends, the model learns ghost patterns that never existed in real time. Clean timestamp alignment matters just as much as the model itself, because mixing daily closes with intraday signals quietly leaks future information into the training set.',
    miss: 'Free delayed feeds and unadjusted CSV downloads often look fine on a chart while hiding bad ticks, missing halts, and split jumps that corrupt every downstream calculation.',
  },
  {
    num: '02',
    title: '02 Signals',
    body: 'Once data is normalized, the model converts raw inputs into a score, class, or structured trade candidate — for example, ranking momentum setups, tagging earnings sentiment, or flagging abnormal volume relative to a 20-day baseline. A signal is not an order; it is just a hypothesis that a specific condition has historically skewed outcomes slightly in one direction. Good pipelines separate signal generation from trade approval so one noisy feature cannot force a position.',
    miss: 'Adding twenty correlated indicators rarely creates twenty independent votes — it usually just makes the model overconfident on the same price move.',
  },
  {
    num: '03',
    title: '03 Backtest',
    body: 'Before a rule set touches even a paper account, you replay it across past data that the model did not see during tuning (out-of-sample and walk-forward windows). A realistic backtest deducts commissions, half-spread or full-spread crossing costs, and conservative slippage on every fill, especially around the market open and close. If a strategy only survives at zero slippage or collapses when you shift one parameter by 10%, the edge is almost certainly curve-fit noise.',
    miss: 'A smooth backtest equity curve is a warning sign, not proof — real strategies go through flat months and ugly drawdowns when market volatility changes.',
  },
  {
    num: '04',
    title: '04 Position sizing & stops',
    body: 'Signals tell you where a setup might exist; position sizing and stops decide whether a losing streak damages your account. A disciplined workflow fixes dollar risk per trade (often 0.5% to 1% of equity), derives share count from the distance between entry and invalidation stop, and caps total daily and open-portfolio risk. Those limits must live in deterministic code outside the model so neither a language model nor a classifier can talk itself into doubling down.',
    miss: 'Two traders can run the exact same entry signal and get opposite results simply because one sizes by fixed risk and the other bets a random share count.',
  },
  {
    num: '05',
    title: '05 Execution',
    body: 'Execution turns an approved ticket into a broker API request, tracks whether the order fills completely, partially, or times out, and logs the actual fill price against the expected price. In live markets, liquidity vanishes during news spikes, limit orders get skipped by a penny, and market orders absorb wide spreads. That is why every change to an automated workflow belongs in paper trading first, with human confirmation on any order-capable path.',
    miss: 'Paper accounts and backtests assume clean fills at the quoted price, whereas live orders face queue priority, partial fills, rejects, and API disconnects.',
  },
];

const riskItems = [
  {
    title: 'Backtest overfitting',
    body: 'Machine learning models are built to minimize error on the data you hand them. Give a flexible model enough features and historical bars and it will memorize past quirks — specific Fed days, one sector squeeze, or a low-volatility summer — instead of a repeatable market mechanic. The moment live data looks slightly different, that fitted curve falls apart.',
  },
  {
    title: 'Data latency and costs',
    body: 'Institutional desks pay thousands per month for consolidated tick feeds, borrow-rate tables, and co-located servers. Retail scripts usually run on free or low-cost REST APIs with rate limits, delayed bars, or incomplete order-book depth. Trying to compete on speed with a home Python script or a cloud LLM call puts you last in line on every fast move.',
  },
  {
    title: 'Black swans',
    body: 'Models learn from distributions that already happened, so sudden shocks — trading halts, surprise macro prints, overnight gap-downs, or liquidity freezes — sit outside their training data. When correlations jump to one and bid-ask spreads blow out fivefold, an automated rule can keep firing into a falling knife unless a hard circuit breaker shuts it off.',
  },
  {
    title: 'An LLM has no market awareness',
    body: 'Language models predict probable next tokens from text; they do not feel tape speed, know your live margin headroom, or verify whether a quote is stale. Feed an LLM an outdated screenshot or an ambiguous prompt and it will write a confident, fluent trade plan built on wrong numbers. Treat an LLM as a junior research assistant that must be checked, never as an autonomous trader.',
  },
  {
    title: 'Execution and broker risk',
    body: 'Even a sound rule set can lose money to plumbing failures: duplicate orders after a network retry, a stop-loss rejected outside regular hours, short-locate fees, or an API token with overly broad permissions. Keep broker keys scoped to paper mode while testing, never grant withdrawal permissions, and build hard order-count and daily-loss kill switches outside the model.',
  },
];

const freeTools = [
  {
    title: 'Trading Simulator',
    href: '/tools/trading-simulator/',
    desc: 'Rehearse entries, stops, and trade management on real historical bars with paper money and zero signup.',
  },
  {
    title: 'Day Trading Simulator',
    href: '/tools/day-trading-simulator/',
    desc: 'Practice intraday long and short fills with a written trade plan, risk cap, and session review log.',
  },
  {
    title: 'Position Size Calculator',
    href: '/tools/position-size-calculator/',
    desc: 'Convert account size, percent risk cap, entry, and stop price into an exact share count before placing a ticket.',
  },
  {
    title: 'Risk of Ruin Calculator',
    href: '/tools/risk-of-ruin-calculator/',
    desc: 'Stress-test how win rate, reward-to-risk, and per-trade risk affect the odds of hitting a major drawdown.',
  },
];

export default function AiTradingPage() {
  return (
    <article className="article ai-trading-page">
      <JsonLd
        data={[
          webPageJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            path: PATH,
            dateModified: '2026-12-31',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'AI Trading', path: PATH },
          ]),
          faqJsonLd(faqs.map(({ q, a }) => ({ q, a }))),
        ]}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">&gt;</span>{' '}
        <span aria-current="page">AI Trading</span>
      </nav>

      <header className="ai-hero">
        <p className="eyebrow">Independent guide · Paper first</p>
        <h1>AI Trading</h1>
        <p className="lead ai-hero-def">
          AI trading is when software uses machine learning or a language model to generate trading
          ideas, size positions, or place orders. The model does not predict prices — it automates a
          rule set, and the rule set decides whether you make or lose money.
        </p>

        <ul className="ai-jump-strip" aria-label="Page highlights">
          <li>
            <a href="#how-ai-trading-works">How it works</a>
          </li>
          <li>
            <a href="#limits-and-risks">The limits</a>
          </li>
          <li>
            <a href="#free-ai-trading-tools">Free tools</a>
          </li>
        </ul>

        <div className="cta-row ai-hero-actions">
          <Link className="btn primary" href="/tools/trading-simulator/">
            Try the free trading simulator
          </Link>
          <Link className="ai-text-link" href="/paper-trading/">
            Or read the paper trading guide &rarr;
          </Link>
        </div>
      </header>

      <section aria-labelledby="what-is-ai-trading">
        <h2 id="what-is-ai-trading">What is AI trading?</h2>

        <h3>Rule automation, not price prophecy</h3>
        <p>
          In retail marketing, &quot;AI trading&quot; gets pitched like a weather satellite for
          stocks — plug in capital, let a neural network read the future, and collect steady wins.
          Real trading desks do not use AI that way. Markets are noisy, competitive, and constantly
          repricing new information, which means no model can reliably tell you tomorrow&apos;s
          closing price.
        </p>
        <p>
          What AI actually does in a working workflow is compress repetitive work around a defined
          rule set: cleaning data, scoring whether current conditions resemble past setups,
          summarizing filings or earnings transcripts, and enforcing position-sizing checklists
          without emotional drift. When the underlying rule set has no positive expectancy after
          spreads and fees, wrapping it in machine learning or a language model only automates losing
          trades faster.
        </p>

        <h3>How AI trading compares to algo and manual trading</h3>
        <p>
          Most confusion disappears once you compare who makes the decision, whether code is
          involved, and where each approach tends to break first.
        </p>

        <div
          className="table-scroll"
          style={{ overflowX: 'auto', maxWidth: '100%', WebkitOverflowScrolling: 'touch' }}
          tabIndex={0}
          role="region"
          aria-label="Comparison of AI trading, rule-based algo trading, and manual trading"
        >
          <table className="data ai-compare">
            <thead>
              <tr>
                <th scope="col">Approach</th>
                <th scope="col">Who makes the decision</th>
                <th scope="col">Coding required?</th>
                <th scope="col">Where the main risk sits</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.approach}>
                  <th scope="row">{row.approach}</th>
                  <td>{row.decision}</td>
                  <td>{row.coding}</td>
                  <td>{row.risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Where retail traders actually use it</h3>
        <p>
          Individual traders get the most mileage out of AI at the edges of a trade rather than on
          the buy button itself. Common practical uses include screening watchlists against
          pre-market volume rules, drafting and debugging backtest scripts, checking whether a
          planned entry violates daily risk limits, and tagging post-session journal notes to spot
          recurring mistakes. Notice what all four have in common: you can inspect the output, test
          it on paper, and keep final order approval in your own hands.
        </p>
      </section>

      <section id="how-ai-trading-works" aria-labelledby="how-ai-trading-works-heading">
        <h2 id="how-ai-trading-works-heading">How AI trading works</h2>
        <p>
          Strip away the buzzwords and every serious automated trading workflow runs through the
          same five stages. A weakness in any single stage quietly breaks the stages that follow.
        </p>

        <div className="ai-stage-list">
          {pipelineStages.map((stage) => (
            <div key={stage.num} className="ai-stage-card">
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
              <p className="ai-miss">
                <strong>What beginners miss:</strong> {stage.miss}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="types-of-ai-trading">
        <h2 id="types-of-ai-trading">Types of AI trading</h2>
        <p>
          Five very different tools all get lumped under the &quot;AI trading&quot; label. Knowing
          which one you are looking at saves you from paying for a black box when a simple script or
          calculator would do a better job.
        </p>

        <h3>Rule-based algorithmic trading</h3>
        <p>
          Classic algorithmic trading uses explicit, human-written conditions — for example, buying
          an opening-range breakout only when relative volume exceeds 1.5x and placing a stop below
          the range low. There is no black-box neural network here, which is actually a strength:
          every entry, exit, and parameter can be audited line by line. Many retail products
          advertised as &quot;AI&quot; are simply rule-based scripts under the hood.
        </p>

        <h3>Machine-learning prediction models</h3>
        <p>
          Supervised models such as gradient-boosted trees, random forests, or neural networks train
          on engineered features (volatility regimes, order-flow ratios, cross-asset returns) to
          estimate short-term probabilities or rank tickers. They require strict train/validation
          splits, purge gaps to prevent look-ahead leakage, and ongoing monitoring for regime drift.
          Without clean data hygiene, an ML model memorizes noise much faster than a simple rule.
        </p>

        <h3>LLM trading agents</h3>
        <p>
          Large language models like Claude or ChatGPT read unstructured text — earnings releases,
          news feeds, and trading checklists — and can call external scripts to run scans or format
          a trade plan. Because an LLM cannot verify live fills or hold real market intuition, it
          belongs in a paper-first research loop with human approval before any order path. Read our{' '}
          <Link href="/claude-trading-bot/">Claude trading bot</Link> guide for a full breakdown of
          what an LLM agent can and cannot safely do.
        </p>

        <h3>AI chart-analysis apps</h3>
        <p>
          Chart-analysis apps let you upload a candlestick screenshot or connect a ticker feed and
          return annotated support levels, trend labels, or pattern summaries. They can speed up
          routine visual tagging, but a static screenshot omits bid-ask spread, order-book depth,
          upcoming news catalysts, and your account&apos;s risk budget. Treat their output as a
          second pair of eyes for study, never as a ready-made trade signal.
        </p>

        <h3>AI trading bots</h3>
        <p>
          An AI trading bot packages data feeds, signal logic, and broker execution into one
          automated loop — though many retail bots hide their rules behind marketing claims. See our{' '}
          <Link href="/ai-trading-bot/">AI trading bot</Link> guide for red flags, audit checks, and
          how to test any bot safely on paper.
        </p>
      </section>

      <section id="limits-and-risks" aria-labelledby="limits-and-risks-heading">
        <h2 id="limits-and-risks-heading">What AI trading can&apos;t do (limits and risks)</h2>
        <p>
          Automation removes typing friction, not market risk. Before trusting any model or script
          with real money, understand the five failure modes that wipe out retail setups most
          often.
        </p>

        <div className="ai-risk-grid">
          {riskItems.map((item) => (
            <div key={item.title} className="ai-risk-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>

        <p className="callout compliance">
          <strong>Educational only. Not financial advice.</strong> Read our{' '}
          <Link href="/safety/">safety checklist</Link> before connecting any script, agent, or API
          key to a brokerage account.
        </p>
      </section>

      <section aria-labelledby="how-to-test-free">
        <h2 id="how-to-test-free">How to test AI trading for free</h2>
        <p>
          You do not need a subscription or a funded live account to find out whether a rule set
          holds up. Walk through these four paper-first steps in order:
        </p>
        <ol className="steps">
          <li>
            <strong>Learn the basics.</strong> Review order types, spreads, and intraday session
            structure in <Link href="/learn/what-is-day-trading/">what is day trading</Link> before
            automating anything.
          </li>
          <li>
            <strong>Run the simulator.</strong> Rehearse your entry and exit rules on historical
            bars in the <Link href="/tools/trading-simulator/">trading simulator</Link> until you
            can execute the same checklist consistently.
          </li>
          <li>
            <strong>Size the position.</strong> Plug your account balance, percent risk cap, entry,
            and stop into the{' '}
            <Link href="/tools/position-size-calculator/">position size calculator</Link> so no
            single trade can blow up a session.
          </li>
          <li>
            <strong>Check risk of ruin.</strong> Feed your paper win rate and average payoff into
            the <Link href="/tools/risk-of-ruin-calculator/">risk of ruin calculator</Link> to see
            how a normal losing streak affects your drawdown odds.
          </li>
        </ol>
      </section>

      <section id="free-ai-trading-tools" aria-labelledby="free-ai-trading-tools-heading">
        <h2 id="free-ai-trading-tools-heading">Free AI trading tools on this site</h2>
        <p>
          Every tool below runs in your browser with paper math — no account, no broker login, and
          no credit card.
        </p>

        <div className="ai-tools-grid">
          {freeTools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="ai-tool-card">
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="ai-trading-faq">
        <h2 id="ai-trading-faq">Frequently asked questions</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>
                {item.link ? (
                  <>
                    Not directly. A language model only outputs text or tool calls; it has no
                    brokerage account, no live market feed, and no awareness of whether an order
                    actually filled unless you wire it into external code and approve the path. See
                    our <Link href={item.link.href}>{item.link.label}</Link> for what an LLM can
                    safely assist with on paper.
                  </>
                ) : (
                  item.a
                )}
              </p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
