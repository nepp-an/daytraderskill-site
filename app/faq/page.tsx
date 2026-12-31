import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { SlashCommand } from '@/components/SlashCommand';
import { UPSTREAM_REPO } from '@/lib/site';
import { withPageOg } from '@/lib/seo';

export const metadata: Metadata = withPageOg({
  title: { absolute: 'Day Trader Skill FAQ: Official Site, Advice, Auto-Trade' },
  description:
    'Day Trader Skill FAQ: this site is not the official project, not financial advice, and the pack does not auto-trade. Paper trading is the default.',
  alternates: { canonical: '/faq/' },
  openGraph: {
    images: [
      {
        url: '/og/faq.svg',
        width: 1200,
        height: 630,
        alt: 'Day Trader Skill FAQ — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/faq.svg'],
  },
});

const faqs = [
  {
    q: 'Is Day Trader Skill an auto-trading bot?',
    a: 'No. It is eleven Claude skills plus Python helpers. Orders require risk PASS, your typed yes, and (with correct settings) Claude’s Allow once / Deny card. Paper trading is the default. This independent site does not run trades for you.',
  },
  {
    q: 'Is this financial advice?',
    a: 'No. Not financial advice. This independent site explains software install, paper practice, and safety, including paper defaults and approval gates. It is not a broker, an investment adviser, or a signal service.',
  },
  {
    q: 'Is DayTraderSkill.com the official website?',
    a: 'No. DayTraderSkill.com is an independent guide. The official source is the MIT GitHub repository by Jake Schincariol’s day-trader-skill project at https://github.com/Jakeschincariol/day-trader-skill. When a README and a page on this site disagree, verify the repository.',
  },
  {
    q: 'What is the difference between this guide and the official repository?',
    a: 'The GitHub repository is the software: skill folders, SKILL.md files, and Python helpers. This website is a separate tutorial and practice hub. It adds install paths, a safety checklist, paper-trading context, and browser calculators. It does not replace the upstream code, issue tracker, or release notes.',
  },
  {
    q: 'Are names like trader-scanner pages on this website?',
    a: 'No. Names such as trader-scanner are Claude Code slash commands and local skill-folder names, not website addresses. This site documents that module at https://daytraderskill.com/skills/scanner/. The other ten modules are listed at https://daytraderskill.com/skills/.',
  },
  {
    q: 'Do I need Claude Pro?',
    a: 'You need whatever Claude / Claude Code plan supports the skill or plugin features you use. Exact plan gates change — check Anthropic’s current product docs. The Python helpers themselves are just local scripts.',
  },
  {
    q: 'Must I use a live broker?',
    a: 'No. Prefer paper. This guide does not encourage live trading. The install paths and the browser calculators on this site work without a brokerage account. If you ever change that yourself, keep Needs approval and understand stop slippage.',
  },
  {
    q: 'Where should a beginner start on this site?',
    a: 'Start with the learning hub and the paper-trading guide, then the safety checklist, before installing order-capable tools. The tools hub has browser calculators and a paper journal that do not place orders. Official software still lives on GitHub.',
  },
  {
    q: 'Do the calculators on this site place trades or read live quotes?',
    a: 'No. The position size and risk/reward calculators are browser-only arithmetic for a written plan. They do not connect to a broker, pull a live quote, include commissions or slippage, or place an order. Treat the result as a draft number to check, not a live ticket.',
  },
  {
    q: 'Why do plugin commands look different from screenshots?',
    a: 'Claude Code namespaces plugin skills (for example the command day-trader-skill:trader-scanner). Copying folders yields bare names such as trader-scanner. Those are Claude commands, not site paths. See the troubleshoot page at https://daytraderskill.com/install/troubleshoot/.',
  },
  {
    q: 'What is SEC_USER_AGENT for?',
    a: 'SEC endpoints expect you to identify yourself (name + contact). Set the env var or config field before news/filing/analyst style tools.',
  },
  {
    q: 'Does Time Machine predict prices?',
    a: 'No. It simulates paths from recent bars and historical rule fires. Treat odds as a reality check, never a promise. The module page is https://daytraderskill.com/skills/timemachine/.',
  },
  {
    q: 'Do stop losses guarantee my max loss?',
    a: 'No. Gaps and fast markets can fill past the stop. Stated max loss is typically the loss at the planned stop price.',
  },
  {
    q: 'Did FINRA remove the PDT $25k rule?',
    a: 'FINRA Regulatory Notice 26-10 says new intraday margin standards replace the day-trading margin requirements in their entirety, including the day-trade count rules for designating a “pattern day trader” and the $25,000 pattern-day-trader minimum equity requirement (amendments to Rule 4210). The amendments took effect on 4 June 2026. Member firms that need more time may phase in implementation until 20 October 2027, so a broker may still apply older limits during that window. The new standards concern margin in a margin account; they do not make day trading safe or cancel cash-account, house, or other rules. Verify the policy that applies to your account with your broker, and consider pdt_guard only if your firm still counts day trades strictly. This is not legal, tax, or investment advice. Official notice: https://www.finra.org/rules-guidance/notices/26-10',
  },
  {
    q: 'Is the Pelosi skill insider trading?',
    a: 'No. It reads public STOCK Act disclosures, which can lag actual trades. Public ≠ a day-trade edge.',
  },
  {
    q: 'Can you trade my account or sell signals?',
    a: 'No. We do not offer trade-on-your-behalf service, signal groups, or profit promises. We also do not invent performance records for the software or for this guide.',
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <h1>Day Trader Skill FAQ: official site, advice, and auto-trade</h1>
      <div className="tldr">
        Short answers for questions the install guides skip: is this
        the official site, is it financial advice, does it auto-trade, and what the paper default
        and approvals actually mean.
      </div>

      <h2>This site and the official repository</h2>
      <p>
        <strong>DayTraderSkill.com is not the official Day Trader Skill project.</strong> The
        software lives in the MIT repository maintained by{' '}
        <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
          Jake Schincariol on GitHub
        </a>
        . This website is an independent tutorial and practice hub: install paths, module explainers,
        a safety checklist, paper-trading context, and browser tools. It does not publish the code,
        accept upstream issues, or speak for the authors.
      </p>
      <p>
        If a README, a release note, or a <code className="inline">SKILL.md</code> file disagrees
        with a page here, treat the repository as the source for how the pack currently behaves, and
        use <Link href="/contact/">Contact</Link> if this guide should be corrected. Editorial rules,
        including the claims this site refuses to make, are on the{' '}
        <Link href="/editorial-policy/">editorial policy</Link> page.
      </p>

      <h2>Paper-first is the default, not a slogan</h2>
      <p>
        Day trading can produce severe losses. Nothing on this site is an offer to trade for you, a
        signal, or a promise of profit. The workflow we document starts on paper: write a plan, size
        a practice position, record the session, and keep a human confirmation on any tool that can
        reach an order path.
      </p>
      <p>
        A practical order on this site is the <Link href="/learn/">learning hub</Link>, then the{' '}
        <Link href="/paper-trading/">paper-trading guide</Link> (including the journal), then the{' '}
        <Link href="/safety/">safety checklist</Link>, and only then the{' '}
        <Link href="/install/">install guide</Link> if you still want the Claude skills. The{' '}
        <Link href="/tools/">tools hub</Link> calculators do arithmetic in the browser; they do not
        know your fills, fees, or a live quote.
      </p>
      <p>
        Command names such as <SlashCommand command="trader-scanner" /> are Claude Code commands and
        folder names, not addresses on this website. The scanner module is documented at{' '}
        <Link href="/skills/scanner/">the scanner guide</Link>. If a plugin command does not appear,
        use the <Link href="/install/troubleshoot/">troubleshoot page</Link> rather than guessing a
        site path that matches the command.
      </p>

      <h2>Short answers</h2>
      <FaqList items={faqs} />
      <Related
        links={[
          { href: '/install/troubleshoot/', label: 'Day trader skill not working' },
          { href: '/safety/', label: 'Safety & paper trading' },
          { href: '/paper-trading/', label: 'Paper-trading guide' },
          { href: '/vs/', label: 'Claude trading skills comparison' },
          { href: '/vs/day-trader-skill-vs-skills-hub/', label: 'Day Trader Skill vs Skills Hub directories' },
          { href: '/editorial-policy/', label: 'Editorial policy' },
        ]}
      />
    </>
  );
}
