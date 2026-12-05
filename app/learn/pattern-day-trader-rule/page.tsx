import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute:
      'Pattern Day Trader Rule 2026: What Changed & What Counts as a Day Trade',
  },
  description:
    'Pattern day trader rule 2026: what FINRA replaced, what counts as a day trade, and how the old 4-in-5 count differs from intraday margin. Paper-first education; not legal or financial advice.',
  alternates: { canonical: '/learn/pattern-day-trader-rule/' },
  openGraph: {
    title: 'Pattern Day Trader Rule 2026: What Changed & What Counts as a Day Trade',
    description:
      'What the pattern day trader rule was, what counts as a day trade, and what FINRA Notice 26-10 changed in 2026. Educational only.',
    url: '/learn/pattern-day-trader-rule/',
    images: [
      {
        url: '/og/pattern-day-trader-rule.svg',
        width: 1200,
        height: 630,
        alt: 'Pattern Day Trader Rule 2026 — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pattern Day Trader Rule 2026: What Changed & What Counts as a Day Trade',
    description:
      'FINRA Notice 26-10 replaced the PDT count and $25,000 minimum. Learn what counts as a day trade and how to practise on paper.',
    images: ['/og/pattern-day-trader-rule.svg'],
  },
};

const faqs = [
  {
    q: 'Is the pattern day trader rule gone in 2026?',
    a: 'As a FINRA rule, yes: Regulatory Notice 26-10 says the new intraday margin standards replace the old day-trading margin requirements in their entirety, including the day-trade count used to designate a “pattern day trader” and the $25,000 minimum equity requirement. The effective date was 4 June 2026. Firms may phase in until 20 October 2027, so your broker’s house policy may still look like the old rule. Confirm with your firm.',
  },
  {
    q: 'What counts as a day trade?',
    a: 'In the everyday and historical FINRA sense, a day trade is buying and selling (or selling short and buying to cover) the same security on the same trading day in a margin account. A position opened today and closed tomorrow is not a day trade. Broker counting details for partial fills and options can differ; this page is educational, not a broker policy.',
  },
  {
    q: 'Does FINRA Notice 26-10 make day trading safe?',
    a: 'No. The notice changes how margin exposure is measured during the day. It does not remove market risk, leverage risk, or firm-specific rules. The SEC’s 2005 day-trading bulletin still warns that many individual traders suffer severe losses early on.',
  },
  {
    q: 'Do cash accounts still have day-trade limits?',
    a: 'Cash accounts were outside the old pattern-day-trader count, but settlement and free-riding rules still matter. Brokers can also apply their own restrictions. This site does not tell you which account type to open.',
  },
  {
    q: 'Should I still journal same-day round trips on paper?',
    a: 'Yes, if you are practising process. Even when a firm no longer labels you a pattern day trader, writing each planned round trip helps you see costs, rule-following, and overtrading habits before real money is involved.',
  },
  {
    q: 'Is this legal or financial advice?',
    a: 'No. DayTraderSkill.com is an independent education site. Paraphrases of FINRA and SEC materials can go out of date. Verify the live notice, your broker disclosures, and local rules before acting.',
  },
];

export default function PatternDayTraderRulePage() {
  return (
    <article className="prose-page">
      <JsonLd
        data={[
          articleJsonLd({
            headline:
              'Pattern Day Trader Rule 2026: What Changed & What Counts as a Day Trade',
            description:
              'Educational guide to the retired pattern day trader designation, what counts as a day trade, and FINRA Notice 26-10’s intraday margin replacement.',
            path: '/learn/pattern-day-trader-rule/',
            datePublished: '2026-12-05',
            dateModified: '2026-12-05',
          }),
          faqJsonLd(faqs),
        ]}
      />

      <header className="page-hero">
        <p className="eyebrow">Learn · Rules context</p>
        <h1>Pattern Day Trader Rule 2026: what changed and what counts as a day trade</h1>
        <p className="meta-line">
          Reviewed 5 December 2026 · about 9 min · educational only · not legal or financial advice
        </p>
        <p className="lede">
          People still search for the <strong>pattern day trader rule</strong> and for{' '}
          <strong>what counts as a day trade</strong>. In U.S. margin accounts, FINRA replaced the
          old day-trade count and the $25,000 pattern-day-trader minimum with intraday margin
          standards. This page explains the old label, the everyday meaning of a day trade, and what
          Regulatory Notice 26-10 actually changed — then sends you back to paper practice. It is not
          a recommendation to trade.
        </p>
      </header>

      <div className="callout">
        <p>
          <strong>Short version.</strong> A day trade is still a same-day round trip in the same
          security. The FINRA “pattern day trader” designation and its $25,000 minimum equity
          requirement were replaced on 4 June 2026 by intraday margin standards (Notice 26-10).
          Brokers may phase in until 20 October 2027. Risk did not disappear. Paper practice remains
          the default on this site.
        </p>
      </div>

      <h2>What counts as a day trade?</h2>
      <p>
        Before the regulatory label, get the activity straight. A day trade is opening and closing a
        position in the same security during the same trading day. The clock and the security matter
        more than how many clicks you made.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Example</th>
              <th>Day trade?</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Buy 100 shares at 10:00, sell 100 shares at 14:00 the same day.</td>
              <td>Yes</td>
              <td>Same security, opened and closed in one session.</td>
            </tr>
            <tr>
              <td>Sell short in the morning, buy to cover before the close.</td>
              <td>Yes, if shorting is allowed</td>
              <td>Same-day open and close of the short.</td>
            </tr>
            <tr>
              <td>Buy Monday, sell Tuesday morning before any new purchase of that security.</td>
              <td>No</td>
              <td>The position crossed overnight; that is not a same-day round trip.</td>
            </tr>
            <tr>
              <td>Buy a call option at the open and sell it at noon.</td>
              <td>Yes, under the old margin framework</td>
              <td>Options counted as securities for day-trade counting; confirm your broker’s current treatment.</td>
            </tr>
            <tr>
              <td>Buy 100, sell 50, sell the remaining 50 later the same day.</td>
              <td>Usually still one round-trip story</td>
              <td>Many firms treated that as closing one day position; partial-fill counting can vary by firm.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        That table is about the everyday meaning of a same-day round trip. It is the same idea the{' '}
        <Link href="/learn/what-is-day-trading/">what is day trading</Link> page uses for vocabulary.
        The next sections are about the retired FINRA designation that counted those round trips.
      </p>

      <h2 id="four-in-five">The old 4 day trades in 5 trading days count</h2>
      <p>
        Under the retired day-trading margin requirements, the designation test asked whether a
        margin customer executed <strong>four or more day trades within five business days</strong>.
        FINRA’s later summary in Regulatory Notice 26-10 describes that day-trade count as part of
        what the new intraday margin standards replace. Educational counting tips that matched the
        old framework:
      </p>
      <ul>
        <li>
          <strong>Four is the threshold that triggered the label</strong> (unless day trades were 6%
          or less of total trades in that five-day window).
        </li>
        <li>
          <strong>Five business days</strong> means trading days on which the markets are open for
          the relevant equity session — not “any five calendar days,” and not a rolling marketing
          slogan invented by a blog.
        </li>
        <li>
          Opening and closing the <em>same</em> security on the same day counted toward the day-trade
          total; holding overnight did not create a day trade for that round trip.
        </li>
      </ul>
      <p>
        Brokers sometimes published their own examples for partial fills and options. Those house
        examples were never a substitute for the firm’s current disclosure — especially during the
        26-10 phase-in.
      </p>

      <h2 id="twenty-five-thousand">The old $25,000 minimum equity threshold</h2>
      <p>
        Once designated a pattern day trader under the old framework, the customer faced a{' '}
        <strong>$25,000 minimum equity</strong> requirement tied to day-trading buying power. That
        floor is exactly what Notice 26-10 lists among the requirements the new intraday margin
        standards replace “in their entirety.” Important boundaries for learners:
      </p>
      <ul>
        <li>
          The $25,000 figure was a regulatory minimum for the PDT designation era — not a
          “recommended starting bankroll,” not a profitability threshold, and not advice from this
          site.
        </li>
        <li>
          Falling below the minimum could restrict day-trading buying power until equity was restored
          under the old rules.
        </li>
        <li>
          After 4 June 2026 (with firm phase-in allowed through 20 October 2027), you must read your
          broker’s current margin disclosure instead of assuming the screenshot of the $25,000 rule
          still governs.
        </li>
      </ul>

      <h2>What the pattern day trader rule was</h2>
      <p>
        Under the old day-trading margin requirements in FINRA Rule 4210, a customer who executed{' '}
        <strong>four or more day trades within five business days</strong> in a margin account could
        be designated a pattern day trader, unless those day trades were 6% or less of the customer’s
        total trades in that window. Pattern day traders then faced a{' '}
        <strong>$25,000 minimum equity</strong> requirement and related day-trading buying-power
        limits.
      </p>
      <p>
        FINRA’s own summary in{' '}
        <a href="https://www.finra.org/rules-guidance/notices/26-10" rel="noopener noreferrer">
          Regulatory Notice 26-10
        </a>{' '}
        (published 20 April 2026) states that those day-trade count requirements and the $25,000
        minimum are part of what the new intraday margin standards replace “in their entirety.”
      </p>
      <ul>
        <li>
          The count asked “how many same-day round trips did you make?” — not “how much risk did you
          carry at the worst moment of the day?”
        </li>
        <li>
          The $25,000 floor applied after the designation, which is why small margin accounts often
          hit a hard stop after a fourth day trade in five sessions.
        </li>
        <li>
          Cash accounts sat outside that particular count, but settlement rules and house policies
          could still constrain rapid reuse of proceeds.
        </li>
      </ul>

      <h2>What FINRA Notice 26-10 changed</h2>
      <p>
        Effective <strong>4 June 2026</strong>, FINRA’s amendments to Rule 4210 put new{' '}
        <strong>intraday margin standards</strong> in place. Members that need more time may phase
        in implementation until <strong>20 October 2027</strong>. The notice’s summary is explicit:
        the new standards replace the outdated day-trading margin requirements, including the
        day-trade count used to designate a pattern day trader and the $25,000 pattern-day-trader
        minimum equity requirement.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Topic</th>
              <th>Old day-trading margin requirements</th>
              <th>After Notice 26-10</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Day-trade count label</td>
              <td>Four or more day trades in five business days could make you a pattern day trader</td>
              <td>That designation and count test are replaced for firms on the new rule</td>
            </tr>
            <tr>
              <td>Minimum equity for the label</td>
              <td>$25,000 for pattern day traders</td>
              <td>No PDT minimum in the replaced framework; ordinary margin rules and the new intraday standard still apply</td>
            </tr>
            <tr>
              <td>Core question</td>
              <td>How many same-day round trips?</td>
              <td>Does equity cover intraday market exposure when an IML-reducing transaction occurs?</td>
            </tr>
            <tr>
              <td>Transition</td>
              <td>Rule in force until the firm’s switch date</td>
              <td>Effective 4 June 2026; firm phase-in allowed through 20 October 2027</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        In plain language, the new core asks whether your equity covers the exposure you are
        carrying during the day after transactions that reduce your intraday margin level (for
        example, opening risk rather than only counting round trips). FINRA permits members to
        monitor in real time or to make a single end-of-day-style calculation of the intraday margin
        deficit. This page does not restate every computational election in the notice; read the
        official text for definitions of IML, IML-reducing transactions, and deficit calculation.
      </p>
      <p>
        Important boundary: Notice 26-10 does <em>not</em> say day trading became safe, cheap, or
        suitable. It changes a margin framework. Regular maintenance margin still exists. Brokers
        can keep stricter house rules. Cash-account settlement rules are a separate topic.
      </p>

      <h2>Why people still ask “what counts as a day trade”</h2>
      <p>
        Search interest did not vanish when the label changed. Traders still need a clear same-day
        definition, brokers may still be mid-phase-in, educational articles still quote the old
        4-in-5 test, and software checklists sometimes keep an optional day-trade counter for
        discipline even when the firm no longer uses the FINRA designation.
      </p>
      <p>
        On this site, the vocabulary page remains{' '}
        <Link href="/learn/what-is-day-trading/">what is day trading</Link>. This page owns the
        regulatory history and the counting question. If you came here from a deep Google result
        about “what counts as a day trade,” start with the example table above, then confirm your
        broker’s current disclosure instead of trusting a screenshot of the old $25,000 rule.
      </p>

      <h2>Paper-first practice while rules are in transition</h2>
      <p>
        Education on this site stays on paper by default. A rule change does not create an edge.
        Use the transition as a reason to slow down, not speed up:
      </p>
      <ol>
        <li>
          Write the plan before the simulated order — entry idea, invalidation, and maximum loss —
          with the <Link href="/tools/day-trading-simulator/">day trading simulator</Link> and the <Link href="/paper-trading/">paper trading</Link> journal.
        </li>
        <li>
          Size the hypothetical position with the{' '}
          <Link href="/tools/position-size-calculator/">stock position size calculator</Link> so the
          stop distance is visible in dollars.
        </li>
        <li>
          Compare planned risk and target with the{' '}
          <Link href="/tools/risk-reward-calculator/">risk-reward calculator</Link> before you treat
          a paper fill as “good.”
        </li>
        <li>
          Keep the <Link href="/safety/">safety checklist</Link> defaults: paper first, human
          approval before any live path, no “Always allow” for order tools.
        </li>
      </ol>
      <p>
        If you use the open-source Day Trader Skill risk module, optional <code>pdt_guard</code>{' '}
        counting is a practice gate, not a live reading of your broker’s 2026 policy. Turn features
        on only when you understand what they measure.
      </p>

      <h2>Official sources to verify</h2>
      <ul>
        <li>
          <a href="https://www.finra.org/rules-guidance/notices/26-10" rel="noopener noreferrer">
            FINRA Regulatory Notice 26-10
          </a>{' '}
          — published 20 April 2026; effective 4 June 2026; phase-in ends 20 October 2027.
        </li>
        <li>
          <a
            href="https://www.sec.gov/investor/pubs/daytips.htm"
            rel="noopener noreferrer"
          >
            SEC, Day Trading: Your Dollars at Risk
          </a>{' '}
          (April 2005) — risk warnings for individual day traders.
        </li>
        <li>
          Your broker’s current margin and day-trading disclosures — the only account-specific
          source that can tell you which framework is live for your login.
        </li>
      </ul>
      <p>
        Do not treat a blog comparison table, including this one, as a substitute for those
        documents. Rules and house policies change.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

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
            description: 'Paper-first sequence after you understand the vocabulary and rules context.',
          },
          {
            href: '/paper-trading/',
            label: 'What is paper trading?',
            description: 'Simulator, checklist, and journal without a live order path.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Permissions, paper defaults, and Needs approval.',
          },
          {
            href: '/tools/position-size-calculator/',
            label: 'Stock position size calculator',
            description: 'Turn a risk budget and stop distance into a share count.',
          },
          {
            href: '/learn/',
            label: 'Learning hub',
            description: 'Directory of the day trading guides on this site.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/learn/what-is-day-trading/',
            label: 'Refresh the day-trading definition',
            description: 'Keep the vocabulary page and this rules page separate in your reading order.',
          },
          {
            href: '/paper-trading/',
            label: 'Open a paper session',
            description: 'Rehearse same-day round trips without live capital.',
          },
          {
            href: '/safety/',
            label: 'Read the safety checklist',
            description: 'Hard gates before any tool that can reach an order path.',
          },
        ]}
      />
    </article>
  );
}
