import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { PaperJournal } from '@/components/PaperJournal';
import { PaperSimulator } from '@/components/PaperSimulator';
import { Related } from '@/components/Related';
import { ChecklistIcon, ClockIcon, ShieldIcon } from '@/components/icons';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'What Is Paper Trading? Practice Simulator, No Real Money' },
  description:
    'What is paper trading? Practise orders with simulated money — no live quotes or broker connection. Includes a browser simulator, checklist, and journal.',
  alternates: { canonical: '/paper-trading/' },
  openGraph: {
    title: 'What Is Paper Trading? Practice Simulator, No Real Money',
    description:
      'What is paper trading? Practise orders with simulated money — no live quotes or broker connection.',
    url: '/paper-trading/',
    images: [
      {
        url: '/og/paper-trading.svg',
        width: 1200,
        height: 630,
        alt: 'A day trading simulator practice guide with a checklist and journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is Paper Trading? Practice Simulator, No Real Money',
    description:
      'What is paper trading? A practice simulator with no live quotes or broker connection.',
    images: ['/og/paper-trading.svg'],
  },
};

const faqs = [
  {
    q: 'What is paper trading?',
    a: 'Paper trading is practising day-trading orders with simulated money, not a live account. You can rehearse entries, exits, position size, and journaling without real financial risk. It does not prove that a live account would get the same fills or the same result.',
  },
  {
    q: 'Is paper trading real trading?',
    a: 'No. Paper trading uses simulated orders and simulated capital. You may see real or delayed market prices, but the fills are not executed in the market and no real money changes hands.',
  },
  {
    q: 'Can paper trading make money?',
    a: 'Not real money. A paper account can show a simulated profit or loss, but that number does not mean you would have achieved the same result with live orders. Fill assumptions, slippage, and psychology can all differ.',
  },
  {
    q: 'Does paper trading prepare you for live trading?',
    a: 'It prepares you for the mechanics and the checklist, and it lets you make cheap mistakes. It does not fully prepare you for real slippage, liquidity, or the emotional weight of losing actual money. Treat it as practice, not proof.',
  },
  {
    q: 'What is a paper trading account?',
    a: 'It is a simulator, often offered by a broker or a third-party platform, that lets you place orders against a fake balance. Some accounts use live market data; others use delayed data or model fills.',
  },
  {
    q: 'Is paper trading free?',
    a: 'Many paper accounts are free, but some platforms require an account, charge for real-time data, or limit features. Check the current terms directly with the provider rather than relying on an old tutorial.',
  },
  {
    q: 'Should I go live after a winning paper streak?',
    a: 'There is no rule that a paper streak qualifies you for live trading. A short run can be luck, and simulated fills can flatter a strategy. This site does not tell you to trade live; that is a personal decision to make carefully, with professional advice if needed.',
  },
  {
    q: 'What is the difference between paper trading and backtesting?',
    a: 'Backtesting applies rules to historical data. Paper trading applies them forward, in a simulated account, as the market unfolds. Both have limitations, but they test different things.',
  },
  {
    q: 'Is the day trading simulator on this site connected to live markets?',
    a: 'No. This page hosts a browser-only synthetic single-asset practice ledger, not a live or delayed market feed. Its mark price is a made-up scenario variable moved by buttons, its fills are modelled from that mark plus configured slippage and fees, and it has no broker connection, account, API key, or order path. Nothing on this page is a quote from a real market.',
  },
];

export default function PaperTradingPage() {
  return (
    <article className="article">
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'What Is Paper Trading? Practice Simulator, No Real Money',
            description:
              'What is paper trading? Practise orders with simulated money — no live quotes or broker connection. Includes a browser simulator, checklist, and journal.',
            path: '/paper-trading/',
            dateModified: '2026-11-30',
          }),
          faqJsonLd(faqs),
        ]}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / What is paper trading?
      </nav>

      <header className="article-head">
        <p className="eyebrow">Practice entry</p>
        <h1>What is paper trading? Practice with a simulator, not live money</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>8 min read</span>
        </p>
        <p className="lead">
          What is paper trading? It is practising day-trading orders with simulated money, not a
          live account. This page is the site’s practice entry: the definition, where simulated
          orders stop being useful, and how to run a first paper session. The embedded synthetic
          ledger uses made-up prices and modelled fills — no live quotes, no broker connection, and
          no profit promise.
        </p>
      </header>

      <div className="tldr">
        A day trading simulator lets you place orders against simulated
        capital. It is the default way to learn a platform and rehearse a process without risking
        real money. It is useful for mechanics and discipline, but it cannot fully reproduce live
        fills, liquidity, or the pressure of losing actual capital. This page embeds a synthetic
        single-asset ledger for that practice: the mark is a made-up number, the fills are modelled,
        and there is no market feed.
      </div>

      <div id="paper-simulator" className="tool-anchor">
        <PaperSimulator />
      </div>

      <div className="callout danger">
        <p>
          A paper profit is not evidence that a strategy will work live. The SEC’s{' '}
          <a
            href="https://www.sec.gov/reportspubs/investor-publications/investorpubsdaytipshtm.html"
            rel="noopener noreferrer"
            target="_blank"
          >
            Day Trading: Your Dollars at Risk
          </a>{' '}
          (2005) warns that day trading is risky and that many traders suffer severe losses in
          their first months. Paper trading is a rehearsal, not a guarantee.
        </p>
      </div>

      <div className="callout">
        <p>
          <strong>Looking for the interactive day trading simulator?</strong> Ticket mechanics with
          starting capital, slippage, fees, and CSV export now live at{' '}
          <Link href="/tools/day-trading-simulator/">/tools/day-trading-simulator/</Link>. This page
          stays on the <em>what is paper trading</em> concept, checklist, and journal so the two
          URLs do not compete for the same query.
        </p>
      </div>

      

      <div className="callout warn">
        <p>
          <strong>Synthetic, not a forecast.</strong> The CFTC’s{' '}
          <a
            href="https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/fraudadv_tradingsystem.html"
            rel="noopener noreferrer"
            target="_blank"
          >
            Fraud Advisory: Commodity Trading Systems Sold on the Internet
          </a>{' '}
          (the page shows no last-reviewed date; checked 26 November 2026) warns that simulated
          results have inherent limits: they may not reflect consecutive losses, margin calls,
          slippage, bid-ask spreads, or the effect of actual fills on market prices. It also warns
          that simulated performance must not be presented as live performance, and that no system
          can guarantee profit. The ledger above is a teaching scenario, not evidence of live
          performance.
        </p>
      </div>

      <figure className="page-visual">
        <img
          src="/illustrations/paper-flow.svg"
          alt="Simulation flow: open a paper account, write rules, place a simulated order, then review the journal."
          width={720}
          height={320}
          loading="eager"
              fetchPriority="high"
        />
        <figcaption>
          The loop for a first paper session. No real capital, no live order API, no signals.
        </figcaption>
      </figure>

      <ul className="icon-row">
        <li>
          <ClockIcon size={20} />
          <span>
            <strong>Short first session</strong>
            One instrument, one written rule, one reviewed decision.
          </span>
        </li>
        <li>
          <ChecklistIcon size={20} />
          <span>
            <strong>Checklist before the ticket</strong>
            Confirm paper mode, data timestamp, spread, and size.
          </span>
        </li>
        <li>
          <ShieldIcon size={20} />
          <span>
            <strong>Keep the gate closed</strong>
            Any order-capable tool stays on Needs approval.
          </span>
        </li>
      </ul>

      <h2 id="what-is-a-simulator">What is a day trading simulator?</h2>
      <p>
        A day trading simulator is a practice environment where you can enter, manage, and exit
        simulated trades without sending an order to a broker. This page includes one deliberately
        narrow example: the browser-only synthetic single-asset ledger above. The wider practice
        entry is the page itself — the guide, checklist, and journal you can use before or after a
        session. The simulation might also be a broker demo account, a third-party paper platform,
        or a guided scenario. It is not live trading, and it is not a signal service.
      </p>
      <p>
        A simulator is only as honest as its assumptions. Find out whether the data is live or
        delayed, how fills are modelled, and which costs are included. Then compare the simulator’s
        behaviour with the workflow you intend to use. A practice environment that hides slippage or
        ignores fees can teach the wrong lesson.
      </p>

      <h2 id="what-is-paper-trading">What paper trading means</h2>
      <p>
        Paper trading is the practice of placing buy and sell orders in a simulated account. The
        platform records the orders and calculates a hypothetical profit or loss, but no real
        securities are exchanged and no real capital is at risk. It is sometimes called simulated
        trading or demo trading.
      </p>
      <p>
        The quality of the simulation varies. Some paper accounts stream live market data and model
        fills conservatively. Others use delayed data, simplified fills, or assumptions that make
        execution look easier than it is. Before you trust a result, find out what the simulator is
        actually doing.
      </p>

      <h2>Why paper trading is the default here</h2>
      <p>
        Beginners make operational mistakes: wrong order type, wrong quantity, wrong ticker, wrong
        session, or a stop that was never actually placed. Paper trading lets those mistakes happen
        without a financial loss. That is valuable.
      </p>
      <p>
        It also creates a low-pressure place to test whether you can follow a written process. You
        can practise the same checklist every session, journal the reason for each order, and review
        the decisions afterwards. Those habits transfer better than a lucky result.
      </p>
      <p>
        Finally, paper trading separates learning from earning. You do not need to “make it back” in
        a simulator, and you do not need to force a trade to justify the time you spent. The goal is
        to learn the workflow, not to manufacture a streak.
      </p>

      <h2 id="limits">What paper trading can and cannot teach</h2>
      <table className="data">
        <thead>
          <tr>
            <th>Paper usually teaches</th>
            <th>Paper often misses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Platform navigation and order entry.</td>
            <td>Real fills when liquidity is thin.</td>
          </tr>
          <tr>
            <td>The difference between order types.</td>
            <td>Slippage during fast markets and gaps.</td>
          </tr>
          <tr>
            <td>Following a written checklist.</td>
            <td>The emotion of losing real money.</td>
          </tr>
          <tr>
            <td>Journaling and reviewing decisions.</td>
            <td>Broker rejections, halts, and operational failures.</td>
          </tr>
          <tr>
            <td>Testing whether a process is understandable.</td>
            <td>Whether a strategy has a durable edge after costs.</td>
          </tr>
        </tbody>
      </table>
      <p>
        The last point matters. A simulator can show a positive hypothetical result while ignoring
        the exact costs that make a high-frequency approach unworkable. Always ask what fees,
        spreads, and fill assumptions the platform applied.
      </p>

      <h2 id="platform-limits">Official paper-account limits, not a ranking</h2>
      <p>
        The table below restates published limits from each provider’s own help or product pages,
        checked 26 November 2026. It is not a recommendation, not a ranking, and not a forecast of
        results. None of the links is an affiliate relationship. Always re-read the current page
        before you rely on a limit, because vendors can change terms.
      </p>
      <table className="data">
        <caption>
          Official paper-trading feature and data limits, checked 26 November 2026. No ranking and no
          return claim.
        </caption>
        <thead>
          <tr>
            <th scope="col">Platform</th>
            <th scope="col">Official source</th>
            <th scope="col">Stated limits and data scope</th>
            <th scope="col">Date note</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Schwab thinkorswim paperMoney</th>
            <td>
              <a
                href="https://www.schwab.com/trading/thinkorswim/paper-trading"
                rel="noopener noreferrer"
                target="_blank"
              >
                schwab.com/trading/thinkorswim/paper-trading
              </a>
              ;{' '}
              <a
                href="https://www.schwab.com/learn/story/4-reasons-to-try-paper-trading"
                rel="noopener noreferrer"
                target="_blank"
              >
                schwab.com/learn/story/4-reasons-to-try-paper-trading
              </a>
            </td>
            <td>
              Virtual buying power $100,000. The product page says paperMoney uses real-time quotes
              for virtual trades, is free, and requires a Schwab account to log into thinkorswim; a
              Guest Pass is described as a way to look around, not a full equivalent. The page also
              says you cannot make money from paper trading. The learning article (dated June 1,
              2026) says the paperMoney application is provided for educational purposes only, and
              that “Market activity, trade executions, transaction costs, and other elements
              presented in paperMoney are simulations only. Simulated performance does not ensure
              success in a live environment.” Balances and positions can be reset.
            </td>
            <td>
              Checked 26 November 2026. The product page footer shows material codes (0726-3HXA,
              0926-38AH), not a complete last-reviewed date. The learning article footer shows
              0626-F1FV.
            </td>
          </tr>
          <tr>
            <th scope="row">Interactive Brokers paper trading</th>
            <td>
              <a
                href="https://www.interactivebrokers.com/campus/glossary-terms/paper-trading-account/"
                rel="noopener noreferrer"
                target="_blank"
              >
                interactivebrokers.com/campus/glossary-terms/paper-trading-account/
              </a>
              ;{' '}
              <a
                href="https://www.interactivebrokers.com/en/trading/papertrader-delayed-data.php"
                rel="noopener noreferrer"
                target="_blank"
              >
                interactivebrokers.com/en/trading/papertrader-delayed-data.php
              </a>
            </td>
            <td>
              New customers automatically receive a paper account with a paper ELV of 1,000,000 USD.
              There is no real execution or clearing. Some order types are not supported, including
              VWAP, Auction, RFQ, and Pegged to Market. Fills are simulated from the top of the book,
              with no deep book access. U.S. options penny fills are not supported, and mutual funds are
              not supported. Complex stops and similar orders are simulated and may behave differently
              than live. Real-time market data can be subscribed only from an approved and funded
              account; without that subscription, U.S. stocks and options are delayed 15 minutes and
              U.S. futures 10 minutes. The delayed-data page lists metals, forex, and U.S. bonds as
              “No Delay.”
            </td>
            <td>Checked 26 November 2026. No last-reviewed date was taken from these pages.</td>
          </tr>
          <tr>
            <th scope="row">TradingView paper trading</th>
            <td>
              <a
                href="https://www.tradingview.com/support/solutions/43000516466-paper-trading-main-functionality/"
                rel="noopener noreferrer"
                target="_blank"
              >
                tradingview.com/support/solutions/43000516466-paper-trading-main-functionality/
              </a>
            </td>
            <td>
              Official help describes a global demo with no deposit and no real money, and says it
              supports placing orders and tracking positions. The same help text includes marketing
              language such as an “execution experience is identical to real trading.” That wording
              is the platform’s own description of its simulated environment; it is not an independent
              test that simulated fills match live executions.
            </td>
            <td>Checked 26 November 2026 from the official help article.</td>
          </tr>
        </tbody>
      </table>

      <h2>How to start paper trading</h2>
      <ol className="steps">
        <li>
          <strong>Choose a simulator or broker paper account.</strong> Use one that shows the order
          types, data, and market access you intend to study. Check whether the data is live or
          delayed.
        </li>
        <li>
          <strong>Set a realistic starting balance.</strong> A fantasy balance can encourage fantasy
          position sizes. Use an amount that would be meaningful but still entirely disposable in a
          learning context.
        </li>
        <li>
          <strong>Pick one instrument and one session.</strong> Write down what you are studying and
          when. Avoid jumping between markets before you can explain the first one.
        </li>
        <li>
          <strong>Write the process before the session.</strong> Include entry conditions,
          invalidation, position size, maximum loss, and a stop-trading rule. Keep it to one page.
        </li>
        <li>
          <strong>Use the same order types you would use live.</strong> If you plan to use limit
          orders, do not practise only with market orders. The mechanics should match the intended
          workflow.
        </li>
        <li>
          <strong>Journal every simulated order.</strong> Record the reason, the fill assumption, the
          outcome, and whether you followed the plan. Review the journal on a schedule.
        </li>
      </ol>

      <h2>A realistic first paper session</h2>
      <p>
        A useful first session is short. Open the platform, find the instrument, check the spread,
        place one small simulated order with a predefined invalidation, and close it according to
        your rule. Then write down what happened. Repeat the next day with the same process.
      </p>
      <ul className="checklist">
        <li>Confirm you are in a paper account, not a live account.</li>
        <li>Check the data timestamp and the current spread.</li>
        <li>Place the order with the size written in your plan.</li>
        <li>Record the entry, exit, and reason in the journal.</li>
        <li>Review whether the process or the outcome drove your decisions.</li>
      </ul>

      <PaperJournal />

      <h2 id="size-practice-order">Size the practice order before you click buy</h2>
      <p>
        A paper session still needs a written risk amount. Before you place the simulated
        order, turn account size, risk percent, entry, and stop distance into a share count
        with the{' '}
        <Link href="/tools/position-size-calculator/">stock position size calculator</Link>.
        Example arithmetic only: on a $10,000 practice account risking 1% ($100) with a $2
        stop, the draft size is 50 shares. Then check the planned payoff in the{' '}
        <Link href="/tools/risk-reward-calculator/">risk/reward calculator</Link>. Neither
        tool connects to a broker or places an order.
      </p>
      <p>
        If you are still defining the market itself, read{' '}
        <Link href="/learn/what-is-day-trading/">what is day trading</Link> and the{' '}
        <Link href="/learn/how-to-start-day-trading/">how to start day trading</Link> roadmap
        before treating a simulator as a live plan. This page is practice infrastructure, not
        a signal desk.
      </p>

      <h2>Paper trading versus live trading</h2>
      <table className="data">
        <thead>
          <tr>
            <th>Dimension</th>
            <th>Paper trading</th>
            <th>Live trading</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Capital</td>
            <td>Simulated; no real money at risk.</td>
            <td>Real capital at risk.</td>
          </tr>
          <tr>
            <td>Fills</td>
            <td>Model-dependent; may be optimistic.</td>
            <td>Subject to real liquidity and queue position.</td>
          </tr>
          <tr>
            <td>Psychology</td>
            <td>Lower stakes; easier to follow a plan.</td>
            <td>Fear and greed can change behaviour.</td>
          </tr>
          <tr>
            <td>Costs</td>
            <td>May be simplified or ignored.</td>
            <td>Commissions, fees, spreads, and slippage are real.</td>
          </tr>
          <tr>
            <td>Operational risk</td>
            <td>Limited; the simulator is not the market.</td>
            <td>Rejections, outages, halts, and data failures matter.</td>
          </tr>
          <tr>
            <td>Tax reporting</td>
            <td>No real taxable transactions.</td>
            <td>Depends on your jurisdiction and activity.</td>
          </tr>
        </tbody>
      </table>

      <p>
        Investor.gov’s{' '}
        <a
          href="https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/thinking-day-trading-know-risks"
          rel="noopener noreferrer"
          target="_blank"
        >
          Thinking of Day Trading? Know the Risks.
        </a>{' '}
        by Lori Schock, former Director of the SEC’s Office of Investor Education and Assistance, warns
        that leverage — including margin and some options — can lead to losses larger than the
        amount invested, that day trading is not something to do casually, and that you should not
        put money into products you do not understand. The page states: “This document is no longer
        being updated and may include information that is out-of-date.”
      </p>

      <div className="callout warn">
        <p>
          <strong>Do not treat paper results as a forecast.</strong> A simulator can be a useful
          training tool and still produce results that would not survive live costs and execution.
          Paper is where you learn the questions to ask, not where you prove an edge.
        </p>
      </div>

      <h2>Where software and AI tools fit</h2>
      <p>
        Paper trading is also the right place to test software that reads market data, drafts a
        plan, or prepares an order ticket. The useful question is not “can it place a trade?” but
        “can I see what it did, verify the inputs, and stop it before anything irreversible
        happens?”
      </p>
      <p>
        If you use Claude skills or another agent workflow, keep the trading account on paper, keep
        brokerage tools on <strong>Needs approval</strong>, and require a human confirmation for any
        order path. The <Link href="/tools/install-claude-skills/">Claude skills install guide</Link>{' '}
        covers the general setup. The independent{' '}
        <Link href="/install/">Day Trader Skill install guide</Link> covers one third-party pack; it
        is <strong>not the official project site</strong>.
      </p>
      <p>
        Before connecting anything, read the <Link href="/safety/">safety checklist</Link>. It
        covers paper defaults, approval settings, secret handling, and the claims this site refuses
        to make.
      </p>

      <div className="compliance-strip">
        <p>
          <strong>Paper-first rule:</strong> if you cannot explain the ticket, do not approve it.
          “Needs approval” is a feature, not friction to remove.
        </p>
        <Link className="btn small ghost" href="/safety/">
          Safety checklist
        </Link>
      </div>

      <h2>Sources and dates</h2>
      <ul>
        <li>
          <a
            href="https://www.sec.gov/reportspubs/investor-publications/investorpubsdaytipshtm.html"
            rel="noopener noreferrer"
            target="_blank"
          >
            SEC, Day Trading: Your Dollars at Risk
          </a>{' '}
          — published April 19, 2005; last reviewed or updated April 20, 2005.
        </li>
        <li>
          <a
            href="https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/thinking-day-trading-know-risks"
            rel="noopener noreferrer"
            target="_blank"
          >
            Investor.gov, Thinking of Day Trading? Know the Risks.
          </a>{' '}
          — Lori Schock; the page states it is no longer being updated and may be out-of-date; checked
          26 November 2026.
        </li>
        <li>
          <a
            href="https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/fraudadv_tradingsystem.html"
            rel="noopener noreferrer"
            target="_blank"
          >
            CFTC, Fraud Advisory: Commodity Trading Systems Sold on the Internet
          </a>{' '}
          — no last-reviewed date shown on the page; checked 26 November 2026.
        </li>
        <li>
          <a
            href="https://www.schwab.com/trading/thinkorswim/paper-trading"
            rel="noopener noreferrer"
            target="_blank"
          >
            Schwab, thinkorswim paperMoney
          </a>{' '}
          and{' '}
          <a
            href="https://www.schwab.com/learn/story/4-reasons-to-try-paper-trading"
            rel="noopener noreferrer"
            target="_blank"
          >
            4 Reasons to Try Paper Trading
          </a>{' '}
          — checked 26 November 2026; product-page footer material codes (0726-3HXA, 0926-38AH) are
          not a complete last-reviewed date.
        </li>
        <li>
          <a
            href="https://www.interactivebrokers.com/campus/glossary-terms/paper-trading-account/"
            rel="noopener noreferrer"
            target="_blank"
          >
            Interactive Brokers, Paper Trading Account
          </a>{' '}
          and{' '}
          <a
            href="https://www.interactivebrokers.com/en/trading/papertrader-delayed-data.php"
            rel="noopener noreferrer"
            target="_blank"
          >
            Paper Trader Delayed Market Data
          </a>{' '}
          — checked 26 November 2026.
        </li>
        <li>
          <a
            href="https://www.tradingview.com/support/solutions/43000516466-paper-trading-main-functionality/"
            rel="noopener noreferrer"
            target="_blank"
          >
            TradingView, Paper trading — main functionality
          </a>{' '}
          — checked 26 November 2026.
        </li>
      </ul>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />


      <section aria-labelledby="paper-cluster-heading">
        <h2 id="paper-cluster-heading">How this paper guide connects to the rest of the site</h2>
        <p>
          Paper trading is the default practice mode on DayTraderSkill.com. Use this cluster so a
          reviewer landing here sees more than a simulator widget: definition, first-session habits,
          risk gates, and calculators that stay arithmetic-only.
        </p>
        <ul>
          <li>
            Vocabulary and roadmap live under <Link href="/learn/">Learn</Link> — especially{' '}
            <Link href="/learn/what-is-day-trading/">what is day trading</Link> and{' '}
            <Link href="/learn/how-to-start-day-trading/">how to start</Link>.
          </li>
          <li>
            Permission and credential posture live on <Link href="/safety/">Safety</Link>. Keep Needs
            approval; do not disable gates to “make the demo look better.”
          </li>
          <li>
            After you write a paper plan, the{' '}
            <Link href="/tools/position-size-calculator/">position size calculator</Link> and{' '}
            <Link href="/tools/risk-reward-calculator/">risk-reward calculator</Link> help check the
            arithmetic. They do not place orders and are not recommendations.
          </li>
          <li>
            Skills pages describe open-source Claude tooling for practice workflows. They inherit the
            same paper-first / not-financial-advice rules as this page.
          </li>
        </ul>
        <div className="callout warn">
          <p>
            <strong>No earnings promises.</strong> Simulated results are not future performance. This
            guide will not claim you can convert paper wins into live income, and it will not sell
            signals.
          </p>
        </div>
      </section>

      <Related
        links={[
          {
            href: '/learn/what-is-day-trading/',
            label: 'What is day trading?',
            description: 'Same-session definition versus swing trading and investing.',
          },
          {
            href: '/learn/how-to-start-day-trading/',
            label: 'How to start day trading',
            description: 'A paper-first roadmap from mechanics to review.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Stock position size calculator',
            description: 'Turn a risk budget and stop distance into a share count.',
          },
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Risk/reward calculator',
            description: 'Compare entry, stop, and target before costs.',
          },
          {
            href: '/safety/',
            label: 'Safety and approval gates',
            description: 'Paper defaults, Needs approval, and secret handling.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/tools/position-size-calculator/',
            label: 'Size the simulated order',
            description: 'Account size, risk %, entry, and stop distance → shares.',
          },
          {
            href: '/tools/risk-reward-calculator/',
            label: 'Check the simulated payoff',
            description: 'Compare entry, stop, and target before costs.',
          },
          {
            href: '/safety/',
            label: 'Review the safety gates',
            description: 'Paper defaults, Needs approval, and secret handling.',
          },
        ]}
      />
    </article>
  );
}
