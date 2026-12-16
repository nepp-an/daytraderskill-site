import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { articleJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Position Sizing Meaning (Glossary) | DayTraderSkill' },
  description: 'Glossary definition of position sizing: choosing share count from a risk budget and stop distance. Links to the position size calculator.',
  alternates: { canonical: '/glossary/position-sizing/' },
  openGraph: {
    title: 'Position Sizing Meaning (Glossary) | DayTraderSkill',
    description: 'Glossary definition of position sizing: choosing share count from a risk budget and stop distance. Links to the position size calculator.',
    url: '/glossary/position-sizing/',
    images: [
      {
        url: '/og/glossary-position-sizing.svg',
        width: 1200,
        height: 630,
        alt: 'Position sizing glossary — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/glossary-position-sizing.svg'],
  },
};

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: 'Position Sizing Meaning (Glossary) | DayTraderSkill',
          description: 'Glossary definition of position sizing: choosing share count from a risk budget and stop distance. Links to the position size calculator.',
          path: '/glossary/position-sizing/',
          datePublished: '2026-12-05',
          dateModified: '2026-12-05',
        })}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/learn/">Learn</Link> / Glossary / Position sizing (glossary)
      </nav>
      <header className="article-head">
        <p className="eyebrow">Glossary</p>
        <h1>Position sizing (glossary)</h1>
        <p className="article-meta"><span>Reviewed 5 December 2026</span></p>
      </header>
      <div className="tldr">
        <strong>Position sizing</strong> is deciding how many shares (or how large a notional) to
        trade so that a stop-out loses about the dollar amount you accepted in advance.
      </div>
      <h2>Short definition</h2>
      <p>
        A common educational approach: risk budget = account × risk %; shares = floor(risk budget ÷
        stop distance). Cheap stocks are not automatically small risk — stop distance matters more
        than the headline price.
      </p>
      <p>
        Use the <Link href="/tools/position-size-calculator/">position size calculator</Link> for the
        arithmetic. This glossary entry does not replace that tool page.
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
