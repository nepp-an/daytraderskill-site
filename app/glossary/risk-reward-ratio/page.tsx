import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Risk Reward Ratio Meaning (Glossary) | DayTraderSkill' },
  description: 'Glossary definition of risk/reward ratio: planned reward distance divided by risk distance. Links to the risk reward calculator for arithmetic.',
  alternates: { canonical: '/glossary/risk-reward-ratio/' },
  openGraph: {
    title: 'Risk Reward Ratio Meaning (Glossary) | DayTraderSkill',
    description: 'Glossary definition of risk/reward ratio: planned reward distance divided by risk distance. Links to the risk reward calculator for arithmetic.',
    url: '/glossary/risk-reward-ratio/',
    images: [
      {
        url: '/og/glossary-risk-reward-ratio.svg',
        width: 1200,
        height: 630,
        alt: 'Risk reward ratio glossary — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/glossary-risk-reward-ratio.svg'],
  },
};

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: 'Risk Reward Ratio Meaning (Glossary) | DayTraderSkill',
          description: 'Glossary definition of risk/reward ratio: planned reward distance divided by risk distance. Links to the risk reward calculator for arithmetic.',
          path: '/glossary/risk-reward-ratio/',
          datePublished: '2026-12-05',
          dateModified: '2026-12-05',
        })}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/learn/">Learn</Link> / Glossary / Risk reward ratio (glossary)
      </nav>
      <header className="article-head">
        <p className="eyebrow">Glossary</p>
        <h1>Risk reward ratio (glossary)</h1>
        <p className="article-meta"><span>Reviewed 5 December 2026</span></p>
      </header>
      <div className="tldr">
        A <strong>risk/reward ratio</strong> compares how much you plan to make if the target hits
        with how much you plan to lose if the stop hits. Example: $3 of planned reward per $1 of
        planned risk is often written 3:1.
      </div>
      <h2>Short definition</h2>
      <p>
        For a long example, risk per share is entry minus stop; reward per share is target minus
        entry; the ratio is reward ÷ risk. It is planning arithmetic before costs — not a promise the
        target will be reached.
      </p>
      <p>
        Run the numbers in the{' '}
        <Link href="/tools/risk-reward-calculator/">risk reward calculator</Link>. Pair with the{' '}
        <Link href="/tools/position-size-calculator/">position size calculator</Link> so the dollar
        risk matches the stop distance.
      </p>

      <Related
        links={[
          { href: '/learn/', label: 'Learning hub', description: 'Guides and roadmaps.' },
          { href: '/tools/', label: 'Tools hub', description: 'Simulators and calculators.' },
          { href: '/paper-trading/', label: 'What is paper trading?', description: 'Full concept page.' },
        ]}
      />
    </article>
  );
}
