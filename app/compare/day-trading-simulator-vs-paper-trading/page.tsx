import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { articleJsonLd } from '@/lib/seo';

const TITLE = 'Day Trading Simulator vs Paper Trading Page: Which to Open';
const DESCRIPTION =
  'Clear split: /tools/day-trading-simulator/ is the interactive tool; /paper-trading/ is the concept guide. Same site, different intents — not competing titles.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/compare/day-trading-simulator-vs-paper-trading/' },
};

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: TITLE,
          description: DESCRIPTION,
          path: '/compare/day-trading-simulator-vs-paper-trading/',
          datePublished: '2026-12-05',
          dateModified: '2026-12-05',
        })}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Compare / Simulator vs paper-trading page
      </nav>
      <h1>Day trading simulator vs paper trading (site map)</h1>
      <div className="tldr">
        Open the <Link href="/tools/day-trading-simulator/">day trading simulator</Link> when you
        want capital, orders, slippage, and CSV. Open{' '}
        <Link href="/paper-trading/">what is paper trading?</Link> when you want the definition,
        checklist, and journal. They cross-link on purpose and keep separate titles.
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th></th>
              <th>Day trading simulator</th>
              <th>Paper trading page</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>URL</td>
              <td>/tools/day-trading-simulator/</td>
              <td>/paper-trading/</td>
            </tr>
            <tr>
              <td>Primary job</td>
              <td>Interactive tool</td>
              <td>Concept + checklist + journal</td>
            </tr>
            <tr>
              <td>Keyword focus</td>
              <td>day trading simulator</td>
              <td>what is paper trading / paper trading meaning</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Related
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Use the tool.',
          },
          {
            href: '/paper-trading/',
            label: 'What is paper trading?',
            description: 'Read the concept.',
          },
          {
            href: '/tools/trading-simulator/',
            label: 'Trading simulator',
            description: 'Equity-path model.',
          },
        ]}
      />
    </article>
  );
}
