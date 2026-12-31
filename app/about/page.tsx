import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { ContactEmail } from '@/components/ContactEmail';
import { Related } from '@/components/Related';
import { BRAND, SITE_ORIGIN, UPSTREAM_AUTHOR, UPSTREAM_LICENSE, UPSTREAM_REPO } from '@/lib/site';
import { breadcrumbJsonLd, webPageJsonLd, withPageOg } from '@/lib/seo';

export const metadata: Metadata = withPageOg({
  title: { absolute: 'About Day Trader Skill — Independent Guide, Not Official' },
  description:
    'About DayTraderSkill.com: independent paper-first guide to the Day Trader Skill Claude pack — install, modules, and practice tools. Not the official GitHub project, not a broker, not financial advice.',
  alternates: { canonical: '/about/' },
  openGraph: {
    images: [
      {
        url: '/og/about.svg',
        width: 1200,
        height: 630,
        alt: 'About DayTraderSkill.com — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/about.svg'],
  },
});

export default function AboutPage() {
  return (
    <article className="article">
      <JsonLd
        data={webPageJsonLd({
          name: 'About Day Trader Skill — Independent Guide, Not Official',
          description:
            'About DayTraderSkill.com: independent paper-first guide to the Day Trader Skill Claude pack — install, modules, and practice tools. Not the official GitHub project, not a broker, not financial advice.',
          path: '/about/',
          dateModified: '2026-12-31',
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
        ])}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / About
      </nav>

      <header className="article-head">
        <p className="eyebrow">About this site</p>
        <h1>About DayTraderSkill.com</h1>
        <p className="article-meta">
          <span>DayTraderSkill Editorial Desk</span>
          <span>
            Last reviewed <time dateTime="2026-12-04">4 December 2026</time>
          </span>
        </p>
      </header>

      <div className="tldr">
        {BRAND} ({SITE_ORIGIN}) is an independent English guide to
        paper-first day trading practice and to the open-source Day Trader Skill pack for Claude. We
        publish install, safety, troubleshooting, tool, and comparison pages. We are{' '}
        <strong>not</strong> the official GitHub project, not a broker, and not an advisory firm.
        Nothing here is financial advice.
      </div>

      <h2>What this site is</h2>
      <p>
        This website is a static education and tutorial hub. It explains retail day trading
        concepts, a paper-practice workflow, risk limits, and how a third-party Claude skill pack
        is installed and used on your own machine. Browser calculators on the{' '}
        <Link href="/tools/">tools hub</Link> help you check a written plan — they do not place
        orders. The <Link href="/learn/">learning hub</Link> and{' '}
        <Link href="/faq/">FAQ</Link> collect the questions the install guides should not have to
        repeat.
      </p>

      <p>
        Pages are reviewed by the site editorial team against primary sources before
        publication. We do not publish invented author names, personal biographies, or
        financial credentials. The <Link href="/editorial-policy/">editorial policy</Link> states
        those rules in full, including advertising and affiliate limits.
      </p>

      <h2>How we test</h2>
      <p>
        Our review standard: before a page is published or updated, it is checked against the
        material it describes. Pages about the skill pack are compared with the upstream{' '}
        <code className="inline">SKILL.md</code> files and release notes, including command names,
        inputs, and outputs. Calculator pages show the formula they use, so any result can be
        checked by hand, including edge cases such as a stop price equal to the entry price or a
        zero account size. Rules such as the pattern day trader rule are checked against regulator
        and official sources, and each page is reviewed before an update goes live. Last reviewed
        29 December 2026.
      </p>

      <h2>What this site is not</h2>
      <ul>
        <li>
          <strong>Not the official Day Trader Skill project.</strong> We are not affiliated with,
          endorsed by, or sponsored by the upstream authors.
        </li>
        <li>
          <strong>Not a broker or an investment adviser.</strong> We do not open accounts, execute
          orders, or give personalized recommendations.
        </li>
        <li>
          <strong>Not a signal service.</strong> We do not sell alerts, copy trading, or promised
          returns, and we do not trade on your behalf.
        </li>
        <li>
          <strong>Not a user-account product.</strong> There is no login on this site. Do not send
          passwords, API keys, or brokerage secrets to us.
        </li>
      </ul>

      <h2>Paper-first is the default</h2>
      <p>
        Day trading can produce severe losses. The workflow we document starts on paper: write a
        plan, size a practice position, record the session, and keep a human confirmation on any
        tool that can reach an order path. A practical order of pages is the{' '}
        <Link href="/learn/">learning hub</Link>, the{' '}
        <Link href="/paper-trading/">paper-trading guide</Link> (including the journal), the{' '}
        <Link href="/safety/">safety checklist</Link>, and only then the{' '}
        <Link href="/install/">install guide</Link> if you still want the Claude skills.
      </p>

      <h2>This guide and the official repository</h2>
      <p>
        The software lives in the {UPSTREAM_LICENSE} repository maintained by {UPSTREAM_AUTHOR}:{' '}
        <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
          github.com/Jakeschincariol/day-trader-skill
        </a>
        . That repository is the source for skill folders, <code className="inline">SKILL.md</code>{' '}
        files, and Python helpers. This website is a separate tutorial: install paths, module
        explainers, safety notes, and practice tools. It does not publish the code, accept upstream
        issues, or speak for the authors.
      </p>
      <p>
        If a README, a release note, or a skill file disagrees with a page here, treat the
        repository as the source for how the pack currently behaves, and use{' '}
        <Link href="/contact/">Contact</Link> if this guide should be corrected. Command names such
        as trader-scanner are Claude Code commands, not addresses on this website; the scanner
        module is documented at <Link href="/skills/scanner/">the scanner guide</Link>.
      </p>

      <h2>Where to start on this site</h2>
      <ul>
        <li>
          <Link href="/learn/">Learn</Link> — what day trading is, a beginner path, and how to
          start on paper.
        </li>
        <li>
          <Link href="/paper-trading/">Paper trading</Link> — practice workflow, simulator limits,
          checklist, and journal.
        </li>
        <li>
          <Link href="/tools/">Tools</Link> — position-size and risk/reward calculators, plus
          skill-install guides.
        </li>
        <li>
          <Link href="/skills/">Eleven skill modules</Link> — what each command reads and writes,
          with the human approval gate in view.
        </li>
        <li>
          <Link href="/faq/">FAQ</Link> — official-site, advice, and auto-trade questions in short
          form.
        </li>
      </ul>

      <h2>Contact and legal pages</h2>
      <p>
        Corrections, privacy questions, and site feedback:{' '}
        <ContactEmail /> or the{' '}
        <Link href="/contact/">contact page</Link>. That is the only address we publish. The{' '}
        <Link href="/privacy/">privacy policy</Link> explains accounts, analytics, and advertising.{' '}
        <Link href="/terms/">Terms of use</Link> cover acceptable use, warranties, and the same
        “not a broker / not official” limits.
      </p>

      <Related
        links={[
          { href: '/editorial-policy/', label: 'Editorial policy', description: 'Independence, sourcing, and advertising rules.' },
          { href: '/terms/', label: 'Terms of use', description: 'How you may use this independent guide.' },
          { href: '/contact/', label: 'Contact', description: 'Corrections and privacy questions.' },
          { href: '/privacy/', label: 'Privacy', description: 'No accounts on this static site; ad disclosure.' },
          { href: '/faq/', label: 'FAQ', description: 'Official site, advice, and auto-trade answers.' },
        ]}
      />
    </article>
  );
}
