import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { SlashCommand } from '@/components/SlashCommand';
import { ToolsNav } from '@/components/ToolsNav';
import { SKILLS } from '@/lib/skills';
import { articleJsonLd, withPageOg } from '@/lib/seo';

const DESCRIPTION =
  'Catalog of the 11 Claude Code trader-* modules: scanner, news, entry, exit, risk, broker and more, with what each reads, writes, and where it stops.';

export const metadata: Metadata = withPageOg({
  title: { absolute: '11 Claude Code Trading Modules | DayTraderSkill' },
  description: DESCRIPTION,
  alternates: { canonical: '/skills/' },
  openGraph: {
    images: [
      {
        url: '/og/skills.svg',
        width: 1200,
        height: 630,
        alt: 'Eleven trader-* modules with inputs and outputs — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    images: ['/og/skills.svg'],
  },
});

const faqs = [
  {
    q: 'What are the eleven modules?',
    a: 'They are slash commands in one open-source pack: scanner, news, entry, exit, Time Machine, budget, risk, broker, alerts, analyst, and the public-disclosure tracker. Each command has its own page with prerequisites, steps, and failure limits.',
  },
  {
    q: 'Do any of these commands place trades by themselves?',
    a: 'No. Only the broker module can lead to an order, and only after a risk PASS, your typed yes, and Claude’s Allow once / Deny card. Paper trading is the default. This is not an autopilot bot.',
  },
  {
    q: 'What is a typical order to run them?',
    a: 'For a single-trade rehearsal: scanner → news → entry → exit → Time Machine → budget → risk → broker, with alerts in parallel. Analyst and the disclosure tracker are usually scheduled jobs, not entry triggers.',
  },
  {
    q: 'If a command does not appear after install, what should I do?',
    a: 'Do not re-copy a screenshot. Use the install troubleshoot page. Missing namespaced commands, Python, or network limits are common setup issues, not a reason to skip safety defaults.',
  },
  {
    q: 'Is this website the official project?',
    a: 'No. This is an independent guide. The official source is the upstream GitHub repository. When a README and a page on this site disagree, verify the repository.',
  },
  {
    q: 'Do the modules give trade ideas or expected returns?',
    a: 'No. They explain inputs, outputs, and cautions. A scanner match, a trigger, or a risk PASS is not a recommendation and not a promise of profit.',
  },
  {
    q: 'Are “day trader skills” the same as Day Trader Skill?',
    a: 'Day trader skills (plural) is the general idea of checklist abilities for same-session trading. Day Trader Skill (the pack) is one open-source implementation of eleven trader-* modules for Claude Code. This hub maps that pack; it is not a generic broker curriculum.',
  },
];

export default function SkillsIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            headline: 'Day Trader Skill Modules: 11 trader-* Commands',
            description: DESCRIPTION,
            path: '/skills/',
            datePublished: '2026-11-05',
            dateModified: '2026-12-29',
          }),
          faqJsonLd(faqs),
        ]}
      />
      <ToolsNav current="/skills/" />
      <h1>Day Trader Skill modules: 11 trader-* commands</h1>
      <div className="tldr">
        Day Trader Skill modules are paper-first trading skills for Claude Code: eleven{' '}
        <code className="inline">trader-*</code> commands with inputs, outputs, and failure limits —
        not trade ideas and not autopilot. If you have not installed the pack yet, start with the{' '}
        <Link href="/install/">install guide</Link>, then rehearse on{' '}
        <Link href="/paper-trading/">paper trading</Link> before any live path. A usual rehearsal
        order is scanner, news, entry, exit, Time Machine, budget, risk, then broker, with alerts in
        parallel.
      </div>

      <div className="tool-jump" aria-label="Quick actions">
        <Link className="primary" href="/install/">Install the pack</Link>
        <Link href="/paper-trading/">Paper trading</Link>
        <Link href="/tools/day-trading-simulator/">Day trading simulator</Link>
        <Link href="/vs/">vs trader-skill v1</Link>
      </div>

<section className="hub-block" aria-labelledby="skill-groups-heading">
        <h2 id="skill-groups-heading">Browse by workflow stage</h2>
        <p>
          The eleven modules are grouped in the order you'd usually use them during a paper session.
          Pick one to see its commands and step-by-step guide.
        </p>
        {(
          [
            { title: '01 · Market Research', slugs: ['scanner', 'news', 'analyst', 'pelosi'] },
            { title: '02 · Trade Planning', slugs: ['entry', 'exit', 'timemachine'] },
            { title: '03 · Risk Management', slugs: ['budget', 'risk'] },
            { title: '04 · Execution & Monitoring', slugs: ['broker', 'alerts'] },
          ] as const
        ).map((group) => (
          <div key={group.title} className="hub-block" style={{ marginTop: '1.25rem' }}>
            <h3>{group.title}</h3>
            <ul>
              {group.slugs.map((slug) => {
                const skill = SKILLS.find((s) => s.slug === slug);
                if (!skill) return null;
                return (
                  <li key={slug}>
                    <Link href={'/skills/' + skill.slug + '/'}>{skill.name}</Link>
                    {' — '}
                    {skill.job}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="muted">
          After a plan is written, rehearse fills in the{" "}
          <Link href="/tools/day-trading-simulator/">day trading simulator</Link>, size with the{" "}
          <Link href="/tools/position-size-calculator/">position size calculator</Link>, and keep{" "}
          <Link href="/paper-trading/">paper trading</Link> plus the{" "}
          <Link href="/safety/">safety checklist</Link> in the loop.
        </p>
      </section>

      <table className="data">
        <thead>
          <tr>
            <th>#</th>
            <th>Command</th>
            <th>Name</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {SKILLS.map((s, i) => (
            <tr key={s.slug}>
              <td>{i + 1}</td>
              <td>
                <SlashCommand command={s.command} />
              </td>
              <td>
                <Link href={`/skills/${s.slug}/`}>{s.name}</Link>
              </td>
              <td>{s.job}</td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <p>
        New to the pack? Start with the <Link href="/">day trader skill</Link> overview on the
        homepage — it explains what the pack is and how to install it. To see how it differs from
        the earlier trader-skill v1, read{' '}
        <Link href="/vs/">Day Trader Skill vs trader-skill v1</Link>.
      </p>
      <p>
        This website is an independent guide, not the official project. Each module page covers
        prerequisites, command-level steps, a labelled historical example, and failure limits — not
        trade ideas. If a command does not appear after install, use{' '}
        <Link href="/install/troubleshoot/">the troubleshoot page</Link> rather than re-copying a
        screenshot. The related links at the bottom of each module are skill-specific, so the
        scanner page does not send you to the same four places as the disclosure tracker page.
      </p>

      <h2>Day trader skills vs the Day Trader Skill pack</h2>
      <p>
        Searchers looking for <strong>day trader skills</strong> (plural) often want the habits and
        checklist pieces behind same-session trading: scanning, news context, entry/exit planning,
        sizing, risk checks, and a deliberate broker step. On this site those pieces are implemented
        as eleven paper-first <code className="inline">trader-*</code> modules inside the open-source
        Day Trader Skill pack — not as a broker course and not as trade tips.
      </p>
      <ul>
        <li>
          <strong>Skills as modules.</strong> Each command has inputs, outputs, and failure limits on
          its own page. A scanner match or a risk PASS is not a recommendation.
        </li>
        <li>
          <strong>Skills as a rehearsal order.</strong> A usual paper path is scanner → news → entry →
          exit → Time Machine → budget → risk → broker, with alerts in parallel.
        </li>
        <li>
          <strong>Skills before live size.</strong> Keep{' '}
          <Link href="/paper-trading/">paper trading</Link> as the default. If you still need the
          vocabulary of same-session trading, read{' '}
          <Link href="/learn/what-is-day-trading/">what is day trading</Link> first.
        </li>
      </ul>
      <p>
        Install is separate from understanding: use the <Link href="/install/">install guide</Link>{' '}
        when you are ready to load the pack into Claude Code, then return here for the module map.
      </p>
      <p>
        Command names such as <SlashCommand command="trader-timemachine" /> are Claude Code slash
        commands and module identifiers, not website paths. Time Machine is documented at{' '}
        <Link href="/skills/timemachine/">the Time Machine guide</Link>. The table above lists all
        eleven, each linked to its existing module page. The sections after the table describe what
        each module accepts, what it writes, and what it will not do, so you can decide whether you
        need that command at all.
      </p>

      <figure className="page-visual">
        <img
          src="/illustrations/skills-flow.svg"
          alt="Typical checklist order of the eleven trader-* modules: scanner through broker, with alerts in parallel and analyst and disclosure tools on a schedule."
          width={720}
          height={340}
          loading="eager"
              fetchPriority="high"
        />
        <figcaption>
          A usual rehearsal order, not an automated strategy. Only the broker module can lead to an
          order, and only after your explicit yes.
        </figcaption>
      </figure>

      <h2>What each module does, and what it does not do</h2>
      <p>
        The index table is a map. The notes below are the operating contract for each command:
        when it is useful, what it reads, what it writes, and the limits that matter before you
        treat an output as ready for the next step. None of these summaries replaces the dedicated
        module page, and none of them is a trade idea.
      </p>
      <p>
        A useful way to read the list is by job, not by marketing name. Some commands build a
        shortlist. Some write a plan or a size. One command can show a ticket. Scheduled tools
        summarize public facts. If you only need a definition of one command, open its page from
        the table and skip the rest.
      </p>

      {SKILLS.map((s) => (
        <section key={s.slug} aria-labelledby={`mod-${s.slug}`}>
          <h3 id={`mod-${s.slug}`}>
            <Link href={`/skills/${s.slug}/`}>{s.name}</Link>{' '}
            (<SlashCommand command={s.command} />)
          </h3>
          <p>{s.summary}</p>
          <ul>
            <li>
              <strong>When to use it.</strong> {s.when}
            </li>
            <li>
              <strong>Inputs.</strong> {s.inputs}
            </li>
            <li>
              <strong>Outputs.</strong> {s.outputs}
            </li>
            <li>
              <strong>Usually comes after.</strong> {s.upstream}
            </li>
            <li>
              <strong>Typical next step.</strong> {s.downstream}
            </li>
          </ul>
          <p>
            <strong>Limits to keep in view.</strong> {s.cautions.join(' ')}
          </p>
        </section>
      ))}

      <h2>How the modules connect without becoming a bot</h2>
      <p>
        Shared workspace files are what tie the commands together. A scanner shortlist can feed
        news. A plan file can feed sizing, risk checks, alerts, and ticket text. That is a
        checklist with inspectable intermediates, not a closed system that trades while you look
        away.
      </p>
      <p>
        Two boundaries matter all the way down the chain. First, public data can lag, change
        shape, or rate-limit you; confirm anything you might act on against a source you trust,
        such as a broker chart or the original filing. Second, a risk PASS only means a draft fit
        the limits you configured. It is not investment advice and not permission to skip the
        typed yes or to set brokerage tools to Always allow.
      </p>
      <p>
        Analyst and the disclosure tracker sit beside the single-trade flow rather than at the
        front of it. Earnings facts can change whether you even allow a rehearsal near a report.
        Public congressional filings are delayed disclosures, not insider tips, and they are a
        poor basis for an intraday entry. If a command is missing after setup, stop and use the
        troubleshoot page instead of loosening safety defaults.
      </p>
      <p>
        If you want the bigger picture of using these modules inside a{' '}
        <Link href="/claude-trading-bot/">claude trading bot</Link>, that guide walks through the
        setups, a few prompts, and the limits.
      </p>
      <p>
        If you are weighing these modules against a paid or black-box{' '}
        <Link href="/ai-trading-bot/">AI trading bot</Link>, that guide compares the main bot
        types, the costs people overlook, and the red flags to check first.
      </p>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <Related
        links={[
          { href: '/install/', label: 'Day Trader Skill install' },
          { href: '/paper-trading/', label: 'Paper trading practice hub' },
          {
            href: '/tools/position-size-calculator/',
            label: 'Stock position size calculator',
          },
          { href: '/learn/what-is-day-trading/', label: 'What is day trading?' },
          { href: '/safety/', label: 'Safety & Needs approval' },
          { href: '/changelog-watch/', label: 'GitHub repo watch checklist' },
          { href: '/vs/', label: 'Day Trader Skill vs trader-skill v1' },
          { href: '/vs/day-trader-skill-vs-skills-hub/', label: 'Day Trader Skill vs Skills Hub directories' },
        ]}
      />
    </>
  );
}
