import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { withPageOg } from '@/lib/seo';

export const metadata: Metadata = withPageOg({
  title: { absolute: 'Day Trader Skill FAQ: Official Site, Advice, Auto-Trade' },
  description:
    'Day Trader Skill FAQ: this site is not the official project, not financial advice, and the pack does not auto-trade. Paper trading is the default.',
  alternates: { canonical: '/faq/' },
});

const faqs = [
  {
    q: 'Is Day Trader Skill an auto-trading bot?',
    a: 'No. It is eleven Claude skills plus Python helpers. Orders require risk PASS, your typed yes, and (with correct settings) Claude’s Allow once / Deny card. Paper trading is the default.',
  },
  {
    q: 'Is this financial advice?',
    a: 'No. Not financial advice. This independent site explains software install and safety, including paper defaults and approval gates.',
  },
  {
    q: 'Do I need Claude Pro?',
    a: 'You need whatever Claude / Claude Code plan supports the skill or plugin features you use. Exact plan gates change — check Anthropic’s current product docs. The Python helpers themselves are just local scripts.',
  },
  {
    q: 'Must I use a live broker?',
    a: 'No. Prefer paper. This guide does not encourage live trading. If you ever change that yourself, keep Needs approval and understand stop slippage.',
  },
  {
    q: 'Why do plugin commands look different from screenshots?',
    a: 'Claude Code namespaces plugin skills (for example /day-trader-skill:trader-scanner). Copying folders yields bare /trader-* names. See the troubleshoot page.',
  },
  {
    q: 'What is SEC_USER_AGENT for?',
    a: 'SEC endpoints expect you to identify yourself (name + contact). Set the env var or config field before news/filing/analyst style tools.',
  },
  {
    q: 'Does Time Machine predict prices?',
    a: 'No. It simulates paths from recent bars and historical rule fires. Treat odds as a reality check, never a promise.',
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
    q: 'Is this the official website?',
    a: 'No. DayTraderSkill.com is independent. Upstream source is the MIT GitHub repository by Jake Schincariol’s day-trader-skill project.',
  },
  {
    q: 'Can you trade my account or sell signals?',
    a: 'No. We do not offer trade-on-your-behalf service, signal groups, or profit promises.',
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <h1>Day Trader Skill FAQ: official site, advice, and auto-trade</h1>
      <div className="tldr">
        <strong>In short.</strong> Short answers for questions the install guides skip: is this
        the official site, is it financial advice, does it auto-trade, and what the paper default
        and approvals actually mean.
      </div>
      <FaqList items={faqs} />
      <Related
        links={[
          { href: '/install/troubleshoot/', label: 'Day trader skill not working' },
          { href: '/safety/', label: 'Safety & paper trading' },
          { href: '/vs/', label: 'Claude trading skills comparison' },
        ]}
      />
    </>
  );
}
