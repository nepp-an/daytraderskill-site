import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { SITE_ORIGIN } from '@/lib/site';
import { articleJsonLd, withPageOg } from '@/lib/seo';

const TITLE = 'Claude Trading Bot: Can Claude Trade? Setup & Limits';
const DESCRIPTION =
  'Claude trading bot explained: what Claude Code can and cannot do for trading, how to set one up with Day Trader Skill, and why you should run it on paper first. Not financial advice.';
const PATH = '/claude-trading-bot/';

export const metadata: Metadata = withPageOg({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    images: [
      {
        url: '/og/claude-trading-bot.svg',
        width: 1200,
        height: 630,
        alt: 'Claude trading bot — what Claude can do, what it can\'t, and how to run one on paper',
      },
    ],
  },
  twitter: {
    images: ['/og/claude-trading-bot.svg'],
  },
});

const faqs = [
  {
    q: 'Can Claude bot trade stocks?',
    a: 'Claude can write the code, read the data you give it, and prepare an order ticket. It cannot place a stock trade by itself unless you connect it to a broker and allow that action. Keep that connection on paper mode and confirm every order yourself.',
  },
  {
    q: 'Does Claude trading actually work?',
    a: 'It works as a helper: it writes scripts, checks rules, does the sizing math, and keeps a log. It does not work as a market predictor. Whether a strategy makes or loses money depends on the rules, costs, and market conditions, not on the model.',
  },
  {
    q: 'Is a Claude trading bot free?',
    a: 'Day Trader Skill is open source under the MIT license, so the pack itself costs nothing. Claude Code needs a Claude plan or API usage, and brokers may charge commissions, data fees, or require a minimum balance. Check current prices before you start.',
  },
  {
    q: 'How to build a trading bot with Claude?',
    a: 'Install Claude Code, add Day Trader Skill or write your own scripts, connect a paper-trading account, then run the scanner and risk checks on paper. Log every paper trade and review it before you think about real money.',
  },
  {
    q: 'Are trading bots really profitable?',
    a: 'Some are, some are not, and past results do not carry over. Bots follow rules faster than a person, but they also repeat a bad rule faster, and fees and slippage eat into results. Test on paper and judge the log, not the sales pitch.',
  },
];

const prompts = [
  {
    title: 'Analyze a stock\'s risk before entry',
    text: `Here is the last 60 daily bars for [TICKER]: [paste OHLCV].
Planned entry [price], stop [price].
List the risks before entry: ATR, gaps, and stop distance in ATR terms.
Mark which numbers came from my data.
Do not tell me to buy or sell. Paper trading only.`,
  },
  {
    title: 'Calculate position size from account balance and stop distance',
    text: `Account balance: $[amount]
Risk per trade: [percent]% of the account
Entry price: $[price]
Stop price: $[price]
Calculate the dollar risk, the risk per share, and the share count rounded down.
Show each step. If the stop is on the wrong side of the entry, say so.`,
  },
  {
    title: 'Draft a paper-trading backtest rule set',
    text: `Write a rule set I can backtest on daily bars for [TICKER or list].
Include: entry, stop, exit, position sizing, fees and slippage, and what to log per trade.
Every rule must be checkable from price data alone. Note where it could overfit.`,
  },
];

export default function ClaudeTradingBotPage() {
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
                name: 'Claude trading bot',
                item: `${SITE_ORIGIN}${PATH}`,
              },
            ],
          },
        ]}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Claude trading bot
      </nav>

      <header className="article-head">
        <p className="eyebrow">Claude Code · Paper first</p>
        <h1>
          Claude Trading Bot — What Claude Can Do, What It Can&apos;t, and How to Run One on Paper
        </h1>
        <p className="article-meta">
          <span>Updated 30 December 2026</span>
          <span>8 min read</span>
        </p>
      </header>

      <p className="lead">
        A Claude trading bot is Claude, usually Claude Code, set up to write trading code, read
        charts and data, and run the same checklist every session. Used as a claude trading agent
        or an ai trading bot assistant, it saves time on research and routine checks. It cannot
        predict the market or promise profits. Start on paper trading. If you want the broader overview before picking a workflow, read our <Link href="/ai-trading/">ai trading</Link> guide.
      </p>

      <h2>Can a Claude trading bot actually make money?</h2>
      <h3>Can Claude bot trade stocks?</h3>
      <p>
        Claude can write the code that talks to a broker and prepare an order ticket. It only
        reaches the market if you connect a broker and allow it. Keep it on paper and confirm
        every ticket yourself.
      </p>

      <h3>Does Claude trading actually work?</h3>
      <p>
        As a helper, yes: it writes scripts, checks rules, and keeps notes faster than doing it by
        hand. As a predictor, no. It reads past data and text, and it can be wrong with a straight
        face.
      </p>

      <h3>How to use Claude AI for trading?</h3>
      <p>
        Give it narrow jobs: summarize news, check a setup against your written rules, calculate
        position size, or draft a backtest. Ask it to show its inputs and steps. Do not hand it
        the decision.
      </p>

      <h3>Are trading bots really profitable?</h3>
      <p>
        Some are, many are not, and past results do not carry over. A bot follows rules faster
        than a person, but it repeats a bad rule faster too. Judge any bot by a paper log you can
        read, not by a screenshot.
      </p>

      <h2>Three ways people build a Claude trading bot</h2>
      <h3>Claude Code + MCP connected to a broker or exchange</h3>
      <p>
        MCP, the Model Context Protocol, is a standard way to plug outside tools into Claude. A
        broker or exchange can offer an MCP server, and Claude can then call its tools, such as
        reading quotes, checking positions, or drafting an order. It is flexible, but you own the
        permissions, so use the paper environment and keep order tools on approval.
      </p>
      <h3>Claude Code + Day Trader Skill</h3>
      <p>
        Day Trader Skill is an open-source pack of 11 <code className="inline">trader-*</code>{' '}
        modules for Claude Code. Each module handles one step, like scanning, news, or risk, and
        writes its output to a file you can read. Paper trading is the default. See
        the <Link href="/skills/">11 skill modules</Link> for what each one does, or the{' '}
        <Link href="/install/">install guide</Link> to add the pack.
      </p>
      <h3>Custom API scripts</h3>
      <p>
        You can also ask Claude to write Python or Node scripts that call a broker API directly.
        You control the logic, and you own every bug. Keep keys in environment variables, never in
        chat, and test against the paper endpoint first.
      </p>

      <h2>Where Day Trader Skill fits</h2>
      <p>
        Day Trader Skill is a structured workflow assistant, not an automated money printer. It
        splits a trading routine into 11 focused modules: <code className="inline">scanner</code>,{' '}
        <code className="inline">news</code>, <code className="inline">entry</code>,{' '}
        <code className="inline">exit</code>, <code className="inline">risk</code>,{' '}
        <code className="inline">broker</code>, and a few more for budget, alerts, history, and
        earnings.
      </p>
      <p>
        Each module does one job and leaves a file behind, so you can see what it read and what it
        decided. The broker module shows a ticket and waits for your typed yes. Paper trading is
        the default, and nothing in the pack predicts prices. If you want to try it, start with the{' '}
        <Link href="/install/">Day Trader Skill install guide</Link> and stay on paper while you
        learn how the modules pass files to each other. A risk PASS only means a draft fits the
        limits you set. It is not a signal to trade.
      </p>

      <h2>How to build a trading bot with Claude</h2>
      <p>
        Here is a simple order that keeps real money out of it until you have a log worth reading.
      </p>
      <ol className="steps">
        <li>
          <strong>Install Claude Code.</strong> Follow Anthropic&apos;s setup for your system and
          sign in. Check that it runs in a test folder before you add anything else.
        </li>
        <li>
          <strong>Install Day Trader Skill.</strong> Pick one of the four paths in the install
          guide, then confirm the <code className="inline">trader-*</code> commands show up.
        </li>
        <li>
          <strong>Pick a broker or paper-trading account.</strong> Choose one with a paper or demo
          mode and use that. Do not add live keys yet.
        </li>
        <li>
          <strong>Run <code className="inline">trader-scanner</code> and{' '}
          <code className="inline">trader-risk</code>.</strong> Let the scanner build a shortlist,
          then run the risk check on any draft plan. Read both outputs instead of trusting the
          summary.
        </li>
        <li>
          <strong>Log and review paper trades before risking real money.</strong> Write down each
          paper trade, the reason, and the result. Look for rules you broke and data that was
          late before you decide anything about live trading.
        </li>
      </ol>

      <h2>Claude trading bot prompts that work</h2>
      <p>These three ask for specific inputs and visible steps. Fill in the brackets.</p>
      {prompts.map((p) => (
        <div key={p.title}>
          <h3>{p.title}</h3>
          <pre>
            <code>{p.text}</code>
          </pre>
        </div>
      ))}
      <p>If an answer quotes a number you did not give it, ask where it came from.</p>

      <h2>What a Claude trading bot can&apos;t do</h2>
      <p>
        Claude cannot predict the market. It can misread a chart, invent a number, or work from
        data that is stale or delayed. Public data feeds lag, change format, or rate-limit you, so
        check anything you might act on against your broker.
      </p>
      <p>
        It also cannot set your risk limits for you. You decide the max loss per trade, the daily
        stop, and whether any tool may send an order. Claude can sound confident when it is wrong,
        so ask it to cite the data behind each claim. Keep paper trading as the default
        and read the <Link href="/safety/">safety checklist</Link> before you connect a broker. If
        you are new to simulated accounts, read <Link href="/paper-trading/">what is paper trading</Link>{' '}
        first. Nothing on this page is financial advice.
      </p>
      <p>
        Claude is only one route. If you are comparing it with other kinds of{' '}
        <Link href="/ai-trading-bot/">AI trading bot</Link>, that guide puts rule-based, quant,
        and LLM agent bots side by side, with costs and scam red flags.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <Related
        links={[
          {
            href: '/install/',
            label: 'Day Trader Skill install',
            description: 'Four paths to add the pack to Claude Code.',
          },
          {
            href: '/skills/',
            label: '11 skill modules',
            description: 'What each trader-* command reads and writes.',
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
            href: '/install/',
            label: 'Install Day Trader Skill',
            description: 'Add the pack, then run a read-only check.',
          },
          {
            href: '/paper-trading/',
            label: 'Set up paper practice',
            description: 'Checklist and journal for simulated sessions.',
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
