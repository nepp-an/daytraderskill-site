import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { NextPath } from '@/components/NextPath';
import { Related } from '@/components/Related';
import { BRAND, SITE_ORIGIN, UPSTREAM_REPO, UPSTREAM_AUTHOR, UPSTREAM_LICENSE } from '@/lib/site';
import { SlashCommand } from '@/components/SlashCommand';
import { SKILLS } from '@/lib/skills';

const TITLE = 'Day Trader Skill — Claude Install Guide & 11 Modules';
const DESCRIPTION =
  'Day Trader Skill (day-trader-skill) install guide for Claude Code: open-source pack, all 11 trader-* modules, paper trading by default. Independent unofficial guide — not the official project, not financial advice.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    images: [
      {
        url: '/og/home.svg',
        width: 1200,
        height: 630,
        alt: 'Day Trader Skill — install guide for the Claude pack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/home.svg'],
  },
};

const faqs = [
  {
    q: 'What is Day Trader Skill?',
    a: 'Day Trader Skill is an open-source Claude skill pack (MIT, by Jake Schincariol) with eleven trader-* modules plus Python helpers for paper-first trading workflows. This site is an independent unofficial guide to install paths, module purpose, and stuck-command troubleshooting — not the official project, not a broker, and not financial advice.',
  },
  {
    q: 'How do I install Day Trader Skill?',
    a: 'Use the install guide. There are four paths: paste the repository URL in Claude, add the Claude Code plugin, copy the trader-* folders, or paste a single SKILL.md. Installing the pack does not connect a broker or place an order. Keep paper trading as the default, then open the module index. If a command does not appear, use the troubleshoot page.',
  },
  {
    q: 'What are the 11 modules?',
    a: 'The pack includes Chart Scanner, News Monitor, Entry Timer, Exit Planner, Time Machine, Budget Manager, Risk Manager, Order Executor, Price Alerts, Earnings Analyst, and Pelosi Tracker. Each has its own page under /skills/ with inputs, outputs, and cautions. Only the Order Executor can lead toward an order ticket, and only after risk checks and your explicit yes.',
  },
  {
    q: 'Does installing the pack place trades?',
    a: 'No. Install only adds skill files and helpers. Nothing here is a signal service. Anything that can reach an order path should stay on Needs approval with a human confirmation. Paper trading remains the default practice mode on this site.',
  },
  {
    q: 'Where do I learn day trading basics?',
    a: 'Basics, calculators, and beginner roadmaps live under Learn and Tools — not on this homepage. Start with the day trading for beginners pillar, what is day trading, how to start, and the day trading simulator when you want market mechanics rather than the skill pack.',
  },
  {
    q: 'Is this financial advice?',
    a: 'No. DayTraderSkill.com is independent education about the skill pack and paper-first practice. It does not recommend securities, promise profits, or trade on your behalf.',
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
            description: DESCRIPTION,
            inLanguage: 'en',
            publisher: {
              '@type': 'Organization',
              name: BRAND,
              url: SITE_ORIGIN,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Day Trader Skill',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            url: SITE_ORIGIN,
            description:
              'Open-source Claude skill pack with eleven trader-* modules. This page is an independent install and module guide.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          faqJsonLd(faqs),
        ]}
      />

      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Unofficial guide · Claude skill pack</p>
            <h1 id="hero-heading">Day Trader Skill — Claude install guide and 11 modules</h1>
            <p className="hero-lead">
              This homepage is only about <strong>Day Trader Skill</strong> — the open-source Claude
              pack with eleven <code className="inline">trader-*</code> modules. Use it to install,
              browse what each module does, and fix a stuck command. Day-trading basics and
              calculators live under <Link href="/learn/">Learn</Link> and{' '}
              <Link href="/tools/">Tools</Link>, not here. Independent unofficial guide — not the
              official project, not financial advice.
            </p>

            <div className="cta-row">
              <Link className="btn primary" href="/install/">
                Install Day Trader Skill
              </Link>
              <Link className="btn" href="/skills/">
                Browse 11 modules
              </Link>
              <Link className="btn ghost" href="/install/troubleshoot/">
                Troubleshoot a stuck command
              </Link>
            </div>


            <ul className="hero-points">
              <li>Four install paths · no broker connected by install</li>
              <li>Eleven modules with paper-first defaults</li>
              <li>Needs approval before any order path</li>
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
              (2005) warns that traders often suffer severe losses in their first months. This site
              explains the skill pack; it does not tell you what to buy, sell, or hold.
            </p>
          </div>

          <figure className="hero-visual">
            <img
              src="/illustrations/home-hero.svg"
              alt="Diagram of install → modules → paper practice for Day Trader Skill"
              width={640}
              height={420}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              Skill-pack loop: install the files, open a module, rehearse on paper. No market
              connection from this site.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="hub-block" aria-labelledby="choose-goal-heading" id="choose-goal">
        <h2 id="choose-goal-heading">Choose your goal</h2>
        <p className="muted">
          Same site, different next click. Hero copy above stays the install guide; these links jump
          to the workflow piece you need now.
        </p>
        <ul className="hero-points">
          <li><Link href="/install/">Install Claude trading skills</Link> — four paths, paper defaults.</li>
          <li><Link href="/tools/position-size-calculator/">Calculate position size</Link> — risk % to shares.</li>
          <li><Link href="/tools/day-trading-simulator/">Practice on the simulator</Link> — delayed bars, plan, fills.</li>
          <li><Link href="/safety/">Build a risk routine</Link> — Needs approval and paper-first gates.</li>
          <li><Link href="/learn/day-trading-for-beginners/">Learn day trading from scratch</Link> — beginner pillar.</li>
          <li><Link href="/ai-trading/">ai trading</Link> — how it works, the limits, and free browser tools to test it.</li>
        </ul>
      </section>


      <section className="hub-section" id="install" aria-labelledby="install-heading">
        <div className="section-head">
          <p className="eyebrow">Start here</p>
          <h2 id="install-heading">Install Day Trader Skill</h2>
          <p>
            Installing the pack only adds skill files and helpers. It does not open a brokerage
            account, stream quotes, or place an order. Keep Needs approval on anything that can
            reach an order path.
          </p>
        </div>
        <div className="hub-grid">
          <article className="hub-card tools">
            <p className="card-kicker">01 · Install</p>
            <h3>Four install paths</h3>
            <p>
              Paste the repo URL in Claude, add the Claude Code plugin, copy{' '}
              <code className="inline">trader-*</code> folders, or paste a single SKILL.md.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/install/">Day Trader Skill install guide →</Link>
              </li>
              <li>
                <Link href="/tools/install-claude-skills/">General Claude skills setup</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card practice">
            <p className="card-kicker">02 · Modules</p>
            <h3>Eleven trader-* modules</h3>
            <p>
              Each module page explains the job, inputs, outputs, and cautions. Start from the index,
              then open the ones you actually need.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/skills/">Modules index →</Link>
              </li>
              <li>
                <Link href="/skills/broker/">Order Executor (approval required)</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card risk">
            <p className="card-kicker">03 · Stuck?</p>
            <h3>Command not appearing</h3>
            <p>
              Wrong folder, stale skill cache, or a rename can hide a slash command. Work the
              troubleshoot checklist before reinstalling everything.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/install/troubleshoot/">Troubleshoot Day Trader Skill →</Link>
              </li>
              <li>
                <Link href="/faq/">FAQ</Link>
              </li>
            </ul>
          </article>
          <article className="hub-card learn">
            <p className="card-kicker">04 · Safety</p>
            <h3>Paper default · Needs approval</h3>
            <p>
              Treat the pack as a workflow aid on paper. Anything that can reach an order path needs
              a human confirmation — never Always allow.
            </p>
            <ul className="card-links">
              <li>
                <Link href="/safety/">Safety checklist →</Link>
              </li>
              <li>
                <Link href="/paper-trading/">What is paper trading?</Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="hub-section" id="mobile-path" aria-labelledby="mobile-path-heading">
        <h2 id="mobile-path-heading">Phone-friendly path after you land</h2>
        <p>
          Most clean visits here start on the homepage or the install guide. On a phone, keep the
          loop short: install the pack, open the module map, then rehearse on paper. This site is
          still a Day Trader Skill guide — not a broker media homepage.
        </p>
        <ol className="steps">
          <li>
            <Link href="/install/">Install Day Trader Skill</Link> — four paths; install does not
            connect a broker.
          </li>
          <li>
            <Link href="/skills/">Day trader skills hub</Link> — eleven <code className="inline">trader-*</code>{' '}
            modules with limits.
          </li>
          <li>
            <Link href="/paper-trading/">Paper trading</Link> and the{' '}
            <Link href="/safety/">safety checklist</Link> before any live path.
          </li>
          <li>
            Still need the vocabulary?{' '}
            <Link href="/learn/what-is-day-trading/">What is day trading?</Link>
          </li>
        </ol>
      </section>

      <section className="hub-section" id="modules" aria-labelledby="modules-heading">
        <div className="section-head">
          <p className="eyebrow">Pack contents</p>
          <h2 id="modules-heading">All 11 Day Trader Skill modules</h2>
          <p>
            Jump straight into a module page. These links are the homepage’s primary internal paths
            into <Link href="/skills/">/skills/</Link>.
          </p>
        </div>
        <div className="hub-grid">
          {SKILLS.map((skill, index) => (
            <article className="hub-card" key={skill.slug}>
              <p className="card-kicker">
                {String(index + 1).padStart(2, '0')} · <SlashCommand command={skill.command} href="" />
              </p>
              <h3>
                <Link href={`/skills/${skill.slug}/`}>{skill.name}</Link>
              </h3>
              <p>{skill.job}. {skill.summary}</p>
              <ul className="card-links">
                <li>
                  <Link href={`/skills/${skill.slug}/`}>Open {skill.name} →</Link>
                </li>
              </ul>
            </article>
          ))}
        </div>
        <p>
          <Link className="btn" href="/skills/">
            Full modules index
          </Link>
        </p>
      </section>

      <section className="hub-section" id="pack-detail" aria-labelledby="pack-detail-heading">
        <div className="section-head">
          <p className="eyebrow">Upstream project</p>
          <h2 id="pack-detail-heading">What the upstream pack is</h2>
        </div>
        <p>
          Day Trader Skill is an MIT-licensed GitHub project by {UPSTREAM_AUTHOR}. It organises a
          trading workflow into small Claude skills and helpers. This site is an independent
          unofficial guide to install and use that pack — not the official project, and not
          financial advice. When this guide and the repository disagree, verify the repository.
        </p>
        <ul>
          <li>
            <strong>License:</strong> {UPSTREAM_LICENSE}
          </li>
          <li>
            <strong>Repository:</strong>{' '}
            <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
              github.com/Jakeschincariol/day-trader-skill
            </a>
          </li>
          <li>
            <strong>Compare packs:</strong>{' '}
            <Link href="/vs/">Day Trader Skill vs trader-skill v1</Link>
          </li>
        </ul>
        <p>
          Wondering whether Claude can run a{' '}
          <Link href="/claude-trading-bot/">claude trading bot</Link>? That guide covers what
          Claude can and cannot do, the common setups, and why to start on paper.
        </p>
        <p>
          Still comparing options? Our <Link href="/ai-trading-bot/">AI trading bot</Link> guide
          compares rule-based, quant, and LLM agent bots, the real costs, and the scam red flags
          to check before you test anything on paper.
        </p>
        <div className="cta-row">
          <Link className="btn primary" href="/install/">
            Read the install guide
          </Link>
          <Link className="btn" href="/skills/">
            Open the modules index
          </Link>
          <a className="btn ghost" href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
            Upstream repository
          </a>
        </div>
      </section>

      <section className="hub-section" id="elsewhere" aria-labelledby="elsewhere-heading">
        <div className="section-head">
          <p className="eyebrow">Not on this homepage</p>
          <h2 id="elsewhere-heading">Basics, simulators, and calculators live elsewhere</h2>
          <p>
            Market-mechanics guides and browser tools were moved off the homepage so this page stays
            focused on the skill pack. Use these hubs when that is what you came for.
          </p>
        </div>
        <ul className="card-links">
          <li>
            <Link href="/learn/">Learning hub</Link> — definitions, beginner pillar, how to start,
            pattern day trader rule
          </li>
          <li>
            <Link href="/tools/day-trading-simulator/">Day trading simulator</Link> — interactive
            paper tool (capital, orders, slippage, CSV export)
          </li>
          <li>
            <Link href="/tools/">Tools hub</Link> — position size, risk/reward, and other calculators
          </li>
          <li>
            <Link href="/paper-trading/">What is paper trading?</Link> — concept page (not the
            simulator keyword)
          </li>
        </ul>
      </section>

      <section className="hub-section" id="faq" aria-labelledby="faq-heading">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-heading">Day Trader Skill FAQ</h2>
        </div>
        <FaqList items={faqs} />
      </section>

      <Related
        links={[
          {
            href: '/install/',
            label: 'Install Day Trader Skill',
            description: 'Four paths to add the pack without connecting a broker.',
          },
          {
            href: '/skills/',
            label: '11 skill modules',
            description: 'Jobs, inputs, outputs, and cautions for every trader-* module.',
          },
          {
            href: '/install/troubleshoot/',
            label: 'Troubleshoot',
            description: 'When a slash command does not appear after install.',
          },
          {
            href: '/safety/',
            label: 'Safety checklist',
            description: 'Paper defaults, approvals, and secret handling.',
          },
        ]}
      />

      <NextPath
        links={[
          {
            href: '/install/',
            label: 'Install the pack',
            description: 'Add Day Trader Skill with one of the four paths.',
          },
          {
            href: '/skills/',
            label: 'Open the modules',
            description: 'Read what each trader-* skill does before you run it.',
          },
          {
            href: '/safety/',
            label: 'Read the safety checklist',
            description: 'Keep paper as the default and approvals on.',
          },
        ]}
      />
    </div>
  );
}
