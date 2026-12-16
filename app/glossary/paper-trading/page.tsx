import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Paper Trading Meaning (Glossary) | DayTraderSkill' },
  description: 'Glossary definition of paper trading: simulated orders without real money. Points to the full concept page and the day trading simulator tool without stealing either intent.',
  alternates: { canonical: '/glossary/paper-trading/' },
  openGraph: {
    title: 'Paper Trading Meaning (Glossary) | DayTraderSkill',
    description: 'Glossary definition of paper trading: simulated orders without real money. Points to the full concept page and the day trading simulator tool without stealing either intent.',
    url: '/glossary/paper-trading/',
    images: [
      {
        url: '/og/glossary-paper-trading.svg',
        width: 1200,
        height: 630,
        alt: 'Paper trading glossary — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/glossary-paper-trading.svg'],
  },
};

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: 'Paper Trading Meaning (Glossary) | DayTraderSkill',
          description: 'Glossary definition of paper trading: simulated orders without real money. Points to the full concept page and the day trading simulator tool without stealing either intent.',
          path: '/glossary/paper-trading/',
          datePublished: '2026-12-05',
          dateModified: '2026-12-05',
        })}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/learn/">Learn</Link> / Glossary / Paper trading (glossary)
      </nav>
      <header className="article-head">
        <p className="eyebrow">Glossary</p>
        <h1>Paper trading (glossary)</h1>
        <p className="article-meta"><span>Reviewed 5 December 2026</span></p>
      </header>
      <div className="tldr">
        <strong>Paper trading</strong> means practising orders, size, and process with simulated
        money so mistakes cost education time instead of cash. This glossary entry is a short
        definition — not the full concept guide and not the interactive simulator.
      </div>
      <h2>Short definition</h2>
      <p>
        In retail education, paper trading (also called simulated or virtual trading) is the habit of
        entering buys and sells in an environment that does not risk real capital. It is preparation,
        not proof: fills, emotion, and liquidity differ from live markets.
      </p>
      <h2>Where to go next on this site</h2>
      <ul>
        <li>
          Full concept, checklist, and journal:{' '}
          <Link href="/paper-trading/">what is paper trading?</Link>
        </li>
        <li>
          Interactive ticket with capital, slippage, and CSV:{' '}
          <Link href="/tools/day-trading-simulator/">day trading simulator</Link>
        </li>
      </ul>
      <p className="compliance-note">Not financial advice. Paper results are not live results.</p>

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
