import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { SITE_ORIGIN } from '@/lib/site';
import { articleJsonLd, withPageOg } from '@/lib/seo';

const TITLE = 'AI Trading Bot: How They Work, Types, Risks & Free Paper Setup';
const DESCRIPTION =
  'Honest guide to AI trading bots: rule-based vs quant vs LLM agent bots compared, real costs, scam red flags, and how to test an open-source workflow on paper first.';
const PATH = '/ai-trading-bot/';

export const metadata: Metadata = withPageOg({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    images: [
      {
        url: '/og/ai-trading-bot.svg',
        width: 1200,
        height: 630,
        alt: 'AI trading bot — how they work, types, risks, and a free paper setup',
      },
    ],
  },
  twitter: {
    images: ['/og/ai-trading-bot.svg'],
  },
});

const faqs = [
  {
    q: 'Do AI trading bots actually work?',
    a: 'They work as rule followers: they watch data, check conditions, and send alerts or orders without getting tired or second-guessing. They do not work as fortune tellers. Results depend on the rules, the costs, and the market, and a bot repeats a bad rule just as fast as a good one. Judge any bot by a paper log you can read, not by its marketing.',
  },
  {
    q: 'Is there a free AI trading bot?',
    a: 'Yes, in the sense that free options exist. Many brokers include basic alerts or automation, and open-source projects let you run a workflow on your own machine at no license cost. Free rarely means zero cost, though: market data, broker fees, slippage, and model usage can still add up. Check what each piece costs before you rely on it.',
  },
  {
    q: 'Are AI trading bots legal?',
    a: 'In most places, using software to trade your own account is legal, and plenty of brokers offer APIs for it. What gets you in trouble is the behavior: spoofing, manipulating prices, or breaking your broker\'s or exchange\'s terms. Rules differ by country and account type, so read your broker\'s API terms and local regulations. This is not legal advice.',
  },
  {
    q: 'What is the difference between a regular trading bot and an AI trading bot?',
    a: 'A regular trading bot follows fixed rules, like "buy when the fast average crosses the slow one." An AI trading bot usually means the same pipeline with a model somewhere in it, such as a machine-learning signal or a language model that reads news and drafts a plan. In retail marketing the label is often just a fixed-rule bot with a new name, so ask what the model actually decides.',
  },
  {
    q: 'Can beginners use an AI trading bot safely?',
    a: 'Yes, if they start on paper and keep the bot on a short leash. Learn what each rule does, set a small per-trade risk cap and a daily loss stop, and never give a bot withdrawal rights. A beginner who cannot explain why the bot entered a trade is not ready to let it trade real money.',
  },
  {
    q: 'How much money do you need to test an AI trading bot?',
    a: 'Nothing, if you test on paper. A paper account uses virtual money, so you can log dozens of trades and measure drawdown and costs for free. Some brokers set minimum balances for live or margin accounts, but that only matters later. Stay on paper until the log shows the bot behaves the way you expect.',
  },
];

const botTypes = [
  {
    type: 'Rule-based / indicator bots',
    decides: 'Fixed if-then rules on indicators, price levels, or time',
    transparency: 'High, if you can read the rules',
    cost: 'Free to low; often built into a platform',
    failure: 'Rules tuned to the past stop working when the market changes',
    fit: 'Traders who want simple, checkable logic',
  },
  {
    type: 'Quantitative / ML model bots',
    decides: 'Statistical or machine-learning models score setups from historical data',
    transparency: 'Medium to low; depends on whether the model and features are shown',
    cost: 'Data feeds, compute, and often a subscription',
    failure: 'Overfitting: great backtest, weak live results',
    fit: 'People comfortable reading backtests and checking out-of-sample results',
  },
  {
    type: 'LLM / agentic trading workflows',
    decides: 'A language model reads news, filings, or charts and drafts a plan or ticket',
    transparency: 'High when prompts, inputs, and outputs are logged; low in closed apps',
    cost: 'Model plan or token usage, plus data and broker fees',
    failure: 'Confident mistakes, stale data, and steps that change between runs',
    fit: 'Traders who want help with research and checklists, with a human approving orders',
  },
];

const redFlags = [
  {
    title: 'Guaranteed monthly returns or a fixed win rate.',
    text: 'No bot can promise a return. "90% win rate" with no log, no time window, and no drawdown is a sales line, not evidence.',
  },
  {
    title: 'Unverified P&L screenshots.',
    text: 'A screenshot is easy to fake or cherry-pick. Ask for a full trade history from a broker statement, including losing periods.',
  },
  {
    title: 'Telegram or WhatsApp "VIP signal" funnels.',
    text: 'Paid groups that push you to deposit with a specific broker or exchange, often with countdown pressure, are a classic setup.',
  },
  {
    title: 'Asking for API withdrawal permissions.',
    text: 'A trading bot needs to read data and place orders. It never needs permission to withdraw or transfer funds. If it asks, walk away.',
  },
  {
    title: 'Refusing paper or out-of-sample testing.',
    text: 'If the seller will not let you run it on a demo account or see results outside the backtest window, assume the results will not hold.',
  },
  {
    title: 'Hidden Martingale or averaging-down logic.',
    text: 'Doubling down after losses makes the equity curve look smooth until one bad run wipes out months of small wins. Ask how it sizes up after a loss.',
  },
];

export default function AiTradingBotPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: TITLE,
            description: DESCRIPTION,
            path: PATH,
            datePublished: '2026-12-30',
            dateModified: '2026-12-30',
          }),
          faqJsonLd(faqs),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'AI trading bot',
                item: `${SITE_ORIGIN}${PATH}`,
              },
            ],
          },
        ]}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / AI trading bot
      </nav>

      <header className="article-head">
        <p className="eyebrow">Buyer&apos;s guide · Paper first</p>
        <h1>
          AI Trading Bot — How They Actually Work, What to Watch Out For, and How to Test One on
          Paper
        </h1>
        <p className="article-meta">
          <span>Updated 30 December 2026</span>
          <span>9 min read</span>
        </p>
      </header>

      <div className="callout">
        <p>
          <strong>Quick answer:</strong> An AI trading bot turns market data and explicit rules
          into alerts or orders. It does not know where prices go next. Most paid black-box bots
          disappoint retail traders because you cannot see the rules, while fees and slippage
          still apply. The only safe start is an auditable workflow tested on paper first. For the broader overview across scripts, ML models, and LLM agents, start with our <Link href="/ai-trading/">ai trading</Link> guide.
        </p>
      </div>

      <h2>What is an AI trading bot (and what it actually does)</h2>
      <p>
        Strip away the marketing and almost every trading bot, AI or not, runs the same four-stage
        pipeline. Knowing the stages makes it much easier to tell a real tool from a label.
      </p>
      <ol className="steps">
        <li>
          <strong>Market data.</strong> The bot pulls prices, volume, order book data, news, or
          filings. If the feed is delayed or patchy, every later step inherits that problem.
        </li>
        <li>
          <strong>Signal and rules.</strong> Something decides whether there is a setup: a fixed
          indicator rule, a statistical model, or a language model reading text. This is the part
          vendors call &quot;AI&quot;.
        </li>
        <li>
          <strong>Position sizing and risk check.</strong> The bot works out how much to trade and
          checks limits such as max risk per trade, daily loss, or open positions. Weak bots skip
          this stage or hide it.
        </li>
        <li>
          <strong>Execution and logging.</strong> It sends an alert or an order, then records what
          happened. If there is no log you can read, you cannot tell luck from skill.
        </li>
      </ol>
      <p>
        Here is the uncomfortable part: in retail products, &quot;AI&quot; often just means a basic
        indicator script with a nicer dashboard. A moving-average crossover does not become
        intelligent because the sales page says so. Ask one question before you pay for anything:
        what exactly makes the decision, and can I see it?
      </p>

      <h2>Three types of AI trading bots compared</h2>
      <p>
        Most products sold as an AI trading bot, or simply a trading bot, fall into one of three
        groups. They differ less in how clever they are and more in how much you can inspect.
      </p>
      <div
        className="table-scroll"
        style={{ overflowX: 'auto', maxWidth: '100%', WebkitOverflowScrolling: 'touch' }}
        tabIndex={0}
        role="region"
        aria-label="Comparison of three types of AI trading bots"
      >
        <table className="data bot-compare">
          <thead>
            <tr>
              <th scope="col">Type</th>
              <th scope="col">How it decides</th>
              <th scope="col">Transparency</th>
              <th scope="col">Typical cost</th>
              <th scope="col">Main failure mode</th>
              <th scope="col">Best fit</th>
            </tr>
          </thead>
          <tbody>
            {botTypes.map((b) => (
              <tr key={b.type}>
                <th scope="row">{b.type}</th>
                <td>{b.decides}</td>
                <td>{b.transparency}</td>
                <td>{b.cost}</td>
                <td>{b.failure}</td>
                <td>{b.fit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        How to pick: start with transparency. If you cannot explain why the bot entered a trade,
        you cannot fix it when it stops working. Rule-based bots are the easiest to audit, quant
        models need honest out-of-sample checks, and LLM workflows are most useful as research and
        checklist helpers with you approving each order.
      </p>

      <h2>AI trading bot costs: free vs paid subscriptions</h2>
      <p>
        The subscription price on the sales page is rarely the full bill. These are the costs
        traders tend to overlook:
      </p>
      <ul className="checklist">
        <li>
          <strong>Monthly SaaS subscription.</strong> Many hosted bots charge every month whether
          or not they trade well, and some lock key features behind higher tiers.
        </li>
        <li>
          <strong>Market-data and broker API fees.</strong> Real-time data, exchange feeds, and
          some API access plans cost extra. A bot running on delayed data behaves differently from
          one on live data.
        </li>
        <li>
          <strong>Slippage and spread.</strong> Backtests often fill at the price you wanted. Real
          orders fill at the price available, and the gap grows in fast or thin markets.
        </li>
        <li>
          <strong>Commissions and fees.</strong> Per-trade commissions, exchange fees, and
          overnight financing are small per trade and large over hundreds of trades.
        </li>
        <li>
          <strong>LLM token usage.</strong> If the bot calls a language model, every analysis
          costs tokens or counts against a plan. A workflow that checks many tickers often can get
          expensive quietly.
        </li>
      </ul>
      <p>
        A free open-source local workflow removes the subscription, but not the rest. You still pay
        for data, broker fees, and any model usage, and you spend your own time setting it up and
        checking it. The upside is that you can read every rule, so you know what you are paying
        for.
      </p>

      <h2>Red flags: how to spot an AI trading bot scam</h2>
      <p>
        Scams in this space lean on the word &quot;AI&quot; because it sounds like an edge nobody
        else has. Run any bot or seller through this checklist before you connect an account:
      </p>
      <ul className="checklist">
        {redFlags.map((f) => (
          <li key={f.title}>
            <strong>{f.title}</strong> {f.text}
          </li>
        ))}
      </ul>
      <div className="callout warn">
        <p>
          One red flag is enough to pause. Two or more, and the safest move is to close the tab.
        </p>
      </div>

      <h2>How to test an AI trading bot on paper first</h2>
      <p>
        Paper testing is not about proving a bot makes money. It is about finding out how it
        behaves, what it costs, and where it breaks, before real money is involved.
      </p>
      <ol className="steps">
        <li>
          <strong>Start on a paper account with a realistic virtual balance.</strong> Use an amount
          close to what you would actually trade, so position sizes and fees look like the real
          thing. If you have never used a simulator, the{' '}
          <Link href="/tools/day-trading-simulator/">day trading simulator</Link> lets you practice
          entries and exits in the browser for free.
        </li>
        <li>
          <strong>Hard-code a per-trade risk cap and a daily max-loss stop.</strong> Many traders
          use something like 0.5% to 1% of the account per trade. Set a daily loss limit too, and
          make the bot stop when it is hit.
        </li>
        <li>
          <strong>Run at least 30 logged paper trades across different market regimes.</strong>{' '}
          Include trending, choppy, and high-volatility sessions. A bot that only works in one kind
          of market will show it here.
        </li>
        <li>
          <strong>Measure max drawdown and fees or slippage, not just win rate.</strong> A high win
          rate means little if one losing streak gives back months of gains or costs eat the edge.
        </li>
        <li>
          <strong>Never give a bot live withdrawal rights.</strong> Even after a good paper run,
          keep API keys limited to reading data and trading, with withdrawals turned off.
        </li>
      </ol>
      <p>
        Keep a simple journal of each paper trade: the setup, the reason, the result, and anything
        the bot did that surprised you. The <Link href="/paper-trading/">paper trading guide</Link>{' '}
        explains how to set up that practice routine and what to record.
      </p>

      <h2>Open-source alternative: running a transparent Claude Code workflow</h2>
      <p>
        Some traders do not want a black-box subscription at all. They would rather run something
        local where every rule, prompt, and output is a file they can open. That is the idea behind
        Day Trader Skill, an open-source pack of 11 <code className="inline">trader-*</code> modules
        for Claude Code.
      </p>
      <p>
        Each module handles one step, such as scanning, news, entry, exit, risk, or broker drafts,
        and writes its output where you can read it. Paper trading is the default, and the broker
        step shows a ticket and waits for your typed yes. It is a workflow assistant, not an
        automatic money machine, and it does not predict prices.
      </p>
      <p>
        If you specifically want to know what Claude can and cannot do in a trading setup, read the{' '}
        <Link href="/claude-trading-bot/">Claude trading bot guide</Link>. To see what each module
        does, open the <Link href="/skills/">11 skill modules</Link>. To add the pack, follow the{' '}
        <Link href="/install/">install guide</Link>, and check the{' '}
        <Link href="/safety/">safety checklist</Link> before connecting any broker. Nothing on this
        page is financial advice.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <Related
        links={[
          {
            href: '/claude-trading-bot/',
            label: 'Claude trading bot',
            description: 'What Claude can and cannot do, setups, prompts, and limits.',
          },
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Practice entries, exits, and risk for free in the browser.',
          },
          {
            href: '/paper-trading/',
            label: 'What is paper trading?',
            description: 'How to rehearse a workflow without real capital.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Paper default, typed confirmation, and Needs approval.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Try the simulator',
            description: 'Rehearse trades with no account and no real money.',
          },
          {
            href: '/skills/',
            label: 'See the 11 modules',
            description: 'What each trader-* command reads and writes.',
          },
          {
            href: '/safety/',
            label: 'Lock safety defaults',
            description: 'Keep broker tools on Needs approval.',
          },
        ]}
      />
    </article>
  );
}
