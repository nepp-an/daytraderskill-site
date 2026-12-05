import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import {
  BookIcon,
  CalculatorIcon,
  JournalIcon,
  PaperIcon,
  ScaleIcon,
  ShieldIcon,
  SparkIcon,
  ToolsIcon,
} from '@/components/icons';
import { BRAND, SITE_ORIGIN, UPSTREAM_REPO } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Day Trader Skill — Paper-First Day Trading Guide & Practice Hub' },
  description:
    'Independent guide to Day Trader Skill for Claude: install paths, 11 trader-* modules, and paper-first practice. Not the official project. Not financial advice.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Day Trader Skill — Paper-First Day Trading Guide & Practice Hub',
    description:
      'Independent guide to Day Trader Skill for Claude: install paths, 11 trader-* modules, and paper-first practice. Not the official project. Not financial advice.',
    url: '/',
    images: [
      {
        url: '/og/home.svg',
        width: 1200,
        height: 630,
        alt: 'DayTraderSkill.com — learn on paper, build skill before risk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Day Trader Skill — Paper-First Day Trading Guide & Practice Hub',
    description: 'Independent guide to Day Trader Skill for Claude: install paths, 11 trader-* modules, and paper-first practice. Not the official project. Not financial advice.',
    images: ['/og/home.svg'],
  },
};

const faqs = [
  {
    q: 'What is Day Trader Skill?',
    a: 'Paper-first practice hub for the open-source Day Trader Skill pack on Claude: eleven trader-* modules plus Python helpers (MIT-licensed GitHub project by Jake Schincariol). This site is an independent unofficial guide to install paths, module use on paper, and troubleshooting — not the official project, not a broker, and not financial advice.',
  },
  {
    q: 'How do I install Day Trader Skill?',
    a: 'Use the install guide. There are four paths: paste the repository URL in Claude, add the Claude Code plugin, copy the trader-* folders, or paste a single SKILL.md. Installing the pack does not connect a broker or place an order. Keep paper trading as the default, then open the module index. If a command does not appear, use the troubleshoot page.',
  },
  {
    q: 'What is a day trading guide?',
    a: 'A useful day trading guide explains the mechanics of intraday trading, the costs involved, and the risk controls a beginner needs. It should help you understand order types, spreads, position sizing, and record-keeping — not tell you which stock to buy. This guide treats paper trading as the default place to learn the workflow.',
  },
  {
    q: 'Do I need a live account to learn day trading?',
    a: 'No. You can learn market mechanics, platform navigation, and checklist discipline in a simulator. A live account adds real financial risk and should be a separate decision, not a graduation requirement. This site does not tell you to trade live.',
  },
  {
    q: 'What should a beginner learn first?',
    a: 'Start with the definition of a day trade, then order types, bid-ask spreads, liquidity, and slippage. After that, write a one-page process and rehearse it on paper. Indicators and AI tools make more sense once you can explain the workflow they are meant to support.',
  },
  {
    q: 'Do the position-size and risk-reward calculators place trades?',
    a: 'No. Both calculators run entirely in your browser and are arithmetic aids for a paper-first plan. They have no broker connection, no login, no market data feed, and no order path. They do not recommend a trade or promise an outcome.',
  },
  {
    q: 'Is this day trading guide financial advice?',
    a: 'No. DayTraderSkill.com is an independent education site. It does not provide investment advice, stock picks, signals, or trade execution. The SEC’s April 19, 2005 investor bulletin on day trading warns that many traders suffer severe losses in their first months. Speak to a licensed professional in your jurisdiction if you need personal financial advice.',
  },
  {
    q: 'How does AI fit into a paper-first workflow?',
    a: 'AI tools can help draft a plan, organise notes, or check a checklist, but they can also be wrong or act on stale data. Keep the account on paper, keep any order-capable tool on Needs approval, and require a human to verify the inputs and read the ticket before anything is submitted.',
  },
];

export default function HomePage() {
  return (
    <div className="hub-page">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: BRAND,
            url: SITE_ORIGIN,
            description:
              'An independent guide to the open-source Day Trader Skill pack for Claude, plus a paper-first practice hub. Not the official project. Not financial advice.',
            inLanguage: 'en',
            publisher: {
              '@type': 'Organization',
              name: BRAND,
              url: SITE_ORIGIN,
            },
          },
          faqJsonLd(faqs),
        ]}
      />

      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Unofficial guide to the open-source Claude pack</p>
            <h1 id="hero-heading">
              Install Day Trader Skill, then practice on paper.
            </h1>
            <p className="hero-lead">
              Paper-first practice hub for the open-source <strong>Day Trader Skill</strong> pack
              on Claude: install paths, what the eleven <code className="inline">trader-*</code>{' '}
              modules do, and what to check when a command does not appear. This is an independent
              unofficial guide — not the official project, and not financial advice. It does not
              place trades or sell signals.
            </p>

            <div className="cta-row">
              <Link className="btn primary" href="/install/">
                Install Day Trader Skill
              </Link>
              <Link className="btn" href="/skills/">
                11 skill modules
              </Link>
              <Link className="btn ghost" href="/paper-trading/">
                Paper trading simulator
              </Link>
              <Link className="btn ghost" href="/learn/what-is-day-trading/">
                What is day trading?
              </Link>
            </div>

            <ul className="hero-points">
              <li>No trade ideas or profit promises</li>
              <li>Paper trading is the default</li>
              <li>AI order tools need approval</li>
            </ul>

            <p className="compliance-note">
              <strong>Risk note.</strong> Day trading is risky. The SEC’s{' '}
              <a
                href="https://www.sec.gov/reportspubs/investor-publications/investorpubsdaytipshtm.html"
                rel="noopener noreferrer"
                target="_blank"
              >
                Day Trading: Your Dollars at Risk
              </a>{' '}
              (2005) warns that traders often suffer severe losses in their first months and that
              many never become profitable. This site explains the workflow and the software; it
              does not tell you what to buy, sell, or hold.
            </p>
          </div>

          <figure className="hero-visual">
            <img
              src="/illustrations/home-hero.svg"
              alt="Diagram of the paper-first loop: learn the mechanics, rehearse with simulated orders, then review the journal."
              width={640}
              height={420}
            />
            <figcaption>
              The loop this guide teaches: learn the mechanics, rehearse the workflow, review the
              decisions. No market connection.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="hub-section" id="market-mechanics" aria-labelledby="market-mechanics-heading">
        <div className="section-head">
          <p className="eyebrow">Market mechanics · paper-first</p>
          <h2 id="market-mechanics-heading">Day trading basics and free calculators</h2>
          <p>
            If you arrived for definitions, a starting roadmap, or stock position sizing — not only
            the Claude skill pack — these pages answer those intents directly. Each link opens a
            full guide or a browser-only tool. Nothing here is a trade signal or financial advice.
          </p>
        </div>
        <div className="hub-grid">
          <article className="hub-card learn">
            <p className="card-kicker">Definition</p>
            <h3>What is day trading?</h3>
            <p>
              Meaning, same-session holding period, how an intraday trade works, and how it differs
              from swing trading or investing.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/learn/what-is-day-trading/">What is day trading? Meaning &amp; how it works</Link>
              </li>
              <li>
                <Link href="/learn/">All day trading guides</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card practice">
            <p className="card-kicker">Start roadmap</p>
            <h3>How to start day trading</h3>
            <p>
              A paper-first sequence: mechanics, one market, written rules, simulator practice, and
              a journal before any live risk.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/learn/how-to-start-day-trading/">How to start day trading step by step</Link>
              </li>
              <li>
                <Link href="/paper-trading/">What is paper trading?</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card risk">
            <p className="card-kicker">Sizing</p>
            <h3>Stock position size calculator</h3>
            <p>
              Turn a paper account size, risk percent, entry, and stop distance into a whole-share
              count. Browser-only arithmetic — no broker connection.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/position-size-calculator/">Stock position size calculator</Link>
              </li>
              <li>
                <Link href="/tools/risk-reward-calculator/">Risk-reward calculator</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card tools">
            <p className="card-kicker">Practice</p>
            <h3>Paper trading simulator</h3>
            <p>
              Rehearse orders with simulated money, then use the checklist and journal. Paper results
              are not live results.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/paper-trading/">Open the paper trading guide</Link>
              </li>
              <li>
                <Link href="/paper-trading/#paper-journal">First-session checklist</Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="hub-section" id="skill-pack" aria-labelledby="skill-pack-heading">
        <div className="section-head">
          <p className="eyebrow">If you came here for the skill pack</p>
          <h2 id="skill-pack-heading">Start with install, modules, or a stuck command</h2>
          <p>
            Most people searching for Day Trader Skill want the open-source Claude pack, not a
            generic trading course. Use these four doors first. The learning paths below stay
            available if you want the market-mechanics guide.
          </p>
        </div>
        <div className="hub-grid">
          <article className="hub-card tools">
            <p className="card-kicker">01 · Install</p>
            <h3>Install the pack</h3>
            <p>
              Four paths: paste the repo URL, add the Claude Code plugin, copy trader-* folders, or
              paste SKILL.md. Install does not connect a broker.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/install/">Day Trader Skill install</Link>
              </li>
              <li>
                <Link href="/tools/install-claude-skills/">General Claude skills setup</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card learn">
            <p className="card-kicker">02 · Modules</p>
            <h3>See the 11 commands</h3>
            <p>
              Each module page covers inputs, outputs, and limits — including Time Machine — not
              trade ideas.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/skills/">Modules index</Link>
              </li>
              <li>
                <Link href="/skills/timemachine/">Time Machine</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card risk">
            <p className="card-kicker">03 · Stuck</p>
            <h3>Fix a missing command</h3>
            <p>
              Namespace mismatches, sandbox or network blocks, permissions, and Python setup are
              covered on the troubleshoot page.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/install/troubleshoot/">Day Trader Skill not working</Link>
              </li>
              <li>
                <Link href="/safety/">Safety and Needs approval</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card practice">
            <p className="card-kicker">04 · Freshness</p>
            <h3>Check the upstream repo</h3>
            <p>
              This site does not auto-mirror GitHub. Confirm the latest code push yourself before
              you trust a fork.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/changelog-watch/">GitHub update watch</Link>
              </li>
              <li>
                <Link href="/vs/">Compare skill packs</Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="hub-section" aria-labelledby="guide-coverage-heading">
        <div className="section-head">
          <p className="eyebrow">How to use this page</p>
          <h2 id="guide-coverage-heading">What this day trading guide covers</h2>
          <p>
            This is a guide to the learning process, not a list of trades. It is written for a
            beginner who wants to understand the mechanics before deciding whether live trading is
            appropriate — or deciding that it is not.
          </p>
        </div>
        <div className="guide-prose">
          <p>
            A day trade is a position opened and closed within the same session. That simple
            definition hides a lot of work. You need to understand how orders are routed, what a
            bid-ask spread costs, why fills can differ from the price on screen, and how position
            size turns a stop distance into a real dollar risk. None of that requires a live account.
            All of it requires deliberate practice.
          </p>
          <p>
            The guide is organised around four paths: <strong>Learn</strong> the vocabulary,{' '}
            <strong>Paper</strong> the workflow, put <strong>Risk</strong> before the entry, and
            choose <strong>Tools</strong> only after the process makes sense. The order is
            deliberate. A calculator cannot fix an unclear plan, and a faster data feed cannot supply
            discipline. The tools on this site are built to support the sequence, not to replace it.
          </p>
          <p>
            You will also find two free calculators: the{' '}
            <Link href="/tools/position-size-calculator/">stock position size calculator</Link> and
            the <Link href="/tools/risk-reward-calculator/">risk-reward calculator</Link>. They are
            plain arithmetic, they run in your browser, and they do not connect to a broker. Use them
            to test a paper plan after you read{' '}
            <Link href="/learn/what-is-day-trading/">what day trading is</Link> and{' '}
            <Link href="/learn/how-to-start-day-trading/">how to start day trading</Link>, then write
            down what you learned. If a number looks surprising, that is a reason to study the
            assumption behind it, not a reason to place a trade.
          </p>
          <ul className="guide-toc" aria-label="Guide sections">
            <li>
              <Link href="#paths">Four learning paths</Link>
            </li>
            <li>
              <Link href="#journey">The learn → rehearse → review loop</Link>
            </li>
            <li>
              <Link href="#risk-first">Risk before the entry</Link>
            </li>
            <li>
              <Link href="#calculators">The two paper-first calculators</Link>
            </li>
            <li>
              <Link href="#faq">Day trading questions</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="hub-section" id="paths" aria-labelledby="paths-heading">
        <div className="section-head">
          <p className="eyebrow">Start here</p>
          <h2 id="paths-heading">Four paths through the hub</h2>
          <p>
            Learn the vocabulary, practice the workflow, understand the downside, and only then look
            at tools. That order matters more than any indicator.
          </p>
        </div>

        <div className="hub-grid">
          <article className="hub-card learn">
            <span className="card-icon" aria-hidden="true">
              <BookIcon size={26} />
            </span>
            <p className="card-kicker">01 · Learn</p>
            <h3>Learn the language</h3>
            <p>
              What day trading is, how orders and spreads work, and what a beginner should study
              before opening a live account.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/learn/day-trading-for-beginners/">Day trading for beginners</Link>
              </li>
              <li>
                <Link href="/learn/what-is-day-trading/">What is day trading?</Link>
              </li>
              <li>
                <Link href="/learn/how-to-start-day-trading/">How to start day trading</Link>
              </li>
            </ul>
          </article>

          <article className="hub-card practice">
            <span className="card-icon" aria-hidden="true">
              <PaperIcon size={26} />
            </span>
            <p className="card-kicker">02 · Practice</p>
            <h3>Practice on paper</h3>
            <p>
              Use simulated orders to learn the platform, test your rules, and make cheap mistakes
              before real capital is involved.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/paper-trading/">What is paper trading? Simulator guide</Link>
              </li>
              <li>
                <Link href="/paper-trading/#paper-journal">First-session checklist and journal</Link>
              </li>
              <li>
                <Link href="/safety/">Build a safety checklist</Link>
              </li>
            </ul>
          </article>

          <article className="hub-card risk">
            <span className="card-icon" aria-hidden="true">
              <ShieldIcon size={26} />
            </span>
            <p className="card-kicker">03 · Risk</p>
            <h3>Put risk first</h3>
            <p>
              Position size, stop placement, slippage, and the possibility of being wrong belong in
              the plan before the entry.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/safety/#risk">Risk basics and hard rules</Link>
              </li>
              <li>
                <Link href="/tools/position-size-calculator/">Stock position size calculator</Link>
              </li>
              <li>
                <Link href="/paper-trading/#limits">What paper cannot teach</Link>
              </li>
            </ul>
          </article>

          <article className="hub-card tools">
            <span className="card-icon" aria-hidden="true">
              <ToolsIcon size={26} />
            </span>
            <p className="card-kicker">04 · Tools</p>
            <h3>Choose tools carefully</h3>
            <p>
              Simulators, scanners, Claude skills, and agent workflows are only as useful as the
              process around them. Verify the source before you install.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/tools/">Tools hub</Link>
              </li>
              <li>
                <Link href="/tools/risk-reward-calculator/">Risk-reward calculator</Link>
              </li>
              <li>
                <Link href="/tools/install-claude-skills/">How to install Claude skills</Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="hub-section" id="journey" aria-labelledby="journey-heading">
        <div className="section-head">
          <p className="eyebrow">A sensible sequence</p>
          <h2 id="journey-heading">Learn → rehearse → review</h2>
          <p>
            A beginner does not need a live account on day one. This sequence keeps the feedback loop
            cheap and makes the decision to risk money a separate, deliberate step.
          </p>
        </div>

        <div className="journey-track" aria-label="Learning sequence: learn, rehearse, review">
          <span className="journey-track-step">
            <span className="journey-track-num">01</span>
            <BookIcon size={18} />
            <span className="journey-track-copy">
              <strong>Learn</strong>
              <small>Mechanics and costs</small>
            </span>
          </span>
          <span className="journey-track-arrow" aria-hidden="true">
            →
          </span>
          <span className="journey-track-step">
            <span className="journey-track-num">02</span>
            <PaperIcon size={18} />
            <span className="journey-track-copy">
              <strong>Rehearse</strong>
              <small>Same checklist, paper fills</small>
            </span>
          </span>
          <span className="journey-track-arrow" aria-hidden="true">
            →
          </span>
          <span className="journey-track-step">
            <span className="journey-track-num">03</span>
            <JournalIcon size={18} />
            <span className="journey-track-copy">
              <strong>Review</strong>
              <small>Journal the decisions</small>
            </span>
          </span>
        </div>

        <div className="journey-grid">
          <article className="journey-card">
            <h3>Understand the game</h3>
            <p>
              Learn what a day trade is, what a spread costs, and why speed and leverage change the
              difficulty. Start with the definition, not a strategy list.
            </p>
            <p>
              <Link href="/learn/what-is-day-trading/">Read the definition →</Link>
            </p>
          </article>
          <article className="journey-card">
            <h3>Rehearse the process</h3>
            <p>
              Run the same checklist on a simulator: idea, entry, exit, size, risk check, ticket,
              journal. Repeat until the workflow is boring.
            </p>
            <p>
              <Link href="/paper-trading/">Open the day trading simulator guide →</Link>
            </p>
          </article>
          <article className="journey-card">
            <h3>Review before scaling</h3>
            <p>
              Journal the decisions, not just the result. If the process is unclear on paper, adding
              live money will make it harder, not easier.
            </p>
            <p>
              <Link href="/learn/how-to-start-day-trading/">Follow the start roadmap →</Link>
            </p>
          </article>
        </div>
      </section>

      <section className="split-panel" id="risk-first" aria-labelledby="practice-heading">
        <div>
          <p className="eyebrow">Practice first</p>
          <h2 id="practice-heading">A day trading guide starts with the loss, not the entry.</h2>
          <p>
            A simulator lets you learn order types, platform quirks, and your own habits without
            risking real money. It is useful precisely because mistakes are cheap. It is not proof
            that a strategy will work live.
          </p>
          <p>
            Before you think about a target, define what happens if you are wrong: where the idea is
            invalidated, how many shares that implies, and what the total loss would be. If the
            answer is uncomfortable on paper, it will be worse with real money. The{' '}
            <Link href="/safety/#risk">risk basics</Link> and the{' '}
            <Link href="/tools/position-size-calculator/">position size calculator</Link> exist to
            make that arithmetic visible.
          </p>
          <div className="cta-row">
            <Link className="btn primary" href="/paper-trading/">
              How paper trading works
            </Link>
            <Link className="btn" href="/learn/day-trading-for-beginners/">
              Beginner roadmap
            </Link>
          </div>
        </div>
        <div>
          <ul className="checklist">
            <li>Write the entry, exit, and invalidation before the session.</li>
            <li>Size the position so one mistake is survivable.</li>
            <li>Log the reason for every simulated order.</li>
            <li>Review the journal weekly, not after every tick.</li>
            <li>Keep AI order tools on Needs approval.</li>
          </ul>
          <div className="callout warn">
            <p>
              <strong>Paper is not live.</strong> Fills, slippage, halts, and the feeling of losing
              real money can all differ. Do not treat a good paper week as a guarantee.
            </p>
          </div>
        </div>
      </section>

      <section className="hub-section" aria-labelledby="plan-heading">
        <div className="section-head">
          <p className="eyebrow">A study plan, not a target</p>
          <h2 id="plan-heading">Start with the four-week paper plan</h2>
          <p>
            The full Week 1–4 schedule now lives on the how-to-start roadmap, where it belongs. Use
            it to produce evidence of a process — notes, checklists, and a journal you can review —
            not a return target. There is no deadline for going live.
          </p>
        </div>
        <ul className="card-links">
          <li>
            <Link href="/learn/how-to-start-day-trading/">
              Open the four-week plan on the how-to-start roadmap
            </Link>
          </li>
          <li>
            <Link href="/learn/day-trading-for-beginners/">Day trading for beginners</Link>
          </li>
          <li>
            <Link href="/paper-trading/">Day trading simulator</Link>
          </li>
          <li>
            <Link href="/tools/">Paper-first tools</Link>
          </li>
          <li>
            <Link href="/safety/">Safety and approval checklist</Link>
          </li>
        </ul>
      </section>

      <section className="hub-section" id="calculators" aria-labelledby="calculators-heading">
        <div className="section-head">
          <p className="eyebrow">Free · browser-only · no login</p>
          <h2 id="calculators-heading">Two calculators for a paper-first plan</h2>
          <p>
            These are routing cards, not embedded calculators. Open the tool you need; both run
            locally, use no market data, and cannot place an order.
          </p>
        </div>
        <div className="tool-teaser-grid">
          <Link className="tool-teaser" href="/tools/position-size-calculator/">
            <span className="tool-teaser-icon" aria-hidden="true">
              <CalculatorIcon size={24} />
            </span>
            <h3>Position size calculator</h3>
            <p>
              Turn account size, risk percentage, entry, and stop distance into a suggested share
              count and position value.
            </p>
            <span className="tool-teaser-cta">Open the position size calculator →</span>
          </Link>
          <Link className="tool-teaser" href="/tools/risk-reward-calculator/">
            <span className="tool-teaser-icon" aria-hidden="true">
              <ScaleIcon size={24} />
            </span>
            <h3>Risk-reward calculator</h3>
            <p>
              Compare entry, stop, and target to see the R:R ratio and the potential profit or loss
              before costs.
            </p>
            <span className="tool-teaser-cta">Open the risk-reward calculator →</span>
          </Link>
        </div>
      </section>

      <section className="featured-tool" aria-labelledby="featured-heading">
        <div>
          <span className="featured-icon" aria-hidden="true">
            <SparkIcon size={26} />
          </span>
          <span className="featured-badge">Featured tool · Third party</span>
          <h2 id="featured-heading">The upstream pack, in more detail</h2>
          <p>
            Day Trader Skill is a paper-first practice pack: eleven <code className="inline">trader-*</code>{' '}
            Claude modules plus Python helpers for scanning, planning, simulating, sizing, and
            risk-checking a trade workflow. This site is an independent unofficial guide to install
            and use that pack — not the official project, and not financial advice. The install and
            module doors at the top of this page are the practical entry; this section only adds
            independence and safety limits, and the pack is not a signal service.
          </p>
          <ul className="featured-points">
            <li>
              <strong>What it does:</strong> organises a workflow into small skills and helpers. It
              does not promise an edge or replace your judgment.
            </li>
            <li>
              <strong>Where the human gate sits:</strong> any broker-facing action should require
              explicit approval. Keep paper as the default and do not grant blanket permission.
            </li>
            <li>
              <strong>How to verify it:</strong> read the repository, check the licence and recent
              commits, and test in a sandbox before connecting anything that matters.
            </li>
          </ul>
          <div className="cta-row">
            <Link className="btn" href="/install/">
              Read the independent install guide
            </Link>
            <Link className="btn ghost" href="/skills/">
              See what each module does
            </Link>
            <a
              className="btn ghost"
              href={UPSTREAM_REPO}
              rel="noopener noreferrer"
              target="_blank"
            >
              Verify on GitHub
            </a>
          </div>
          <p className="muted">
            Independent guide. This is <strong>not the official project site</strong> and we are not
            affiliated with its authors. Verify the repository and read the code before installing.
          </p>
        </div>
        <aside className="featured-note" aria-label="Day Trader Skill quick facts">
          <h3>Quick facts</h3>
          <ul>
            <li>Third-party, MIT-licensed GitHub project.</li>
            <li>Paper trading default; no profit promise.</li>
            <li>Broker actions require explicit approval.</li>
            <li>Public data can lag or fail; verify elsewhere.</li>
          </ul>
        </aside>
      </section>

      <section className="hub-section" id="faq" aria-labelledby="faq-heading">
        <div className="section-head">
          <p className="eyebrow">Common questions</p>
          <h2 id="faq-heading">Day Trader Skill and study FAQ</h2>
          <p>
            Short answers about the skill pack, this independent guide, and paper-first practice.
            None of this is personal financial advice.
          </p>
        </div>
        <FaqList items={faqs} />
      </section>

      <section className="compliance-strip" aria-label="Editorial standards">
        <p>
          <strong>What this hub will not do:</strong> sell signals, promise returns, rank stocks, or
          trade on your behalf. Day trading is risky; the{' '}
          <a
            href="https://www.sec.gov/reportspubs/investor-publications/investorpubsdaytipshtm.html"
            rel="noopener noreferrer"
            target="_blank"
          >
            SEC’s 2005 investor bulletin
          </a>{' '}
          describes the potential for severe losses, especially in the first months.
        </p>
        <Link className="btn small ghost" href="/safety/">
          Read the safety policy
        </Link>
        <Link className="btn small ghost" href="/editorial-policy/">
          Editorial policy
        </Link>
      </section>

      <Related
        links={[
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Day trading for beginners',
            description: 'The pillar guide: concepts, costs, and common mistakes.',
          },
          {
            href: '/learn/how-to-start-day-trading/',
            label: 'How to start day trading',
            description: 'A paper-first roadmap from mechanics to review.',
          },
          {
            href: '/paper-trading/',
            label: 'Day trading simulator',
            description: 'The practice entry: simulated orders, a first-session checklist, and a journal template.',
          },
          {
            href: '/safety/',
            label: 'Risk and safety checklist',
            description: 'Paper defaults, approvals, and secret handling.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/learn/day-trading-for-beginners/',
            label: 'Start the beginner pillar',
            description: 'Learn the mechanics and costs before you practise.',
          },
          {
            href: '/paper-trading/',
            label: 'Rehearse on paper',
            description: 'Use the flow, checklist, and journal on a simulator.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Size the practice trade',
            description: 'Turn a risk budget and stop distance into share count.',
          },
        ]}
      />
    </div>
  );
}
