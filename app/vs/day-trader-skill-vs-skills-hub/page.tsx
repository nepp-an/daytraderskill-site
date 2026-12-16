import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { ToolsNav } from '@/components/ToolsNav';
import { UPSTREAM_REPO } from '@/lib/site';
import { articleJsonLd, withPageOg } from '@/lib/seo';

const TITLE = 'Day Trader Skill vs Skills Hub: What Each Site Is For';
const DESCRIPTION =
  'Fair comparison: Day Trader Skill (open-source Claude pack + this independent guide) versus Skills Hub-style skill directories. About software shape and purpose — not traffic bragging or performance claims.';

export const metadata: Metadata = withPageOg({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/vs/day-trader-skill-vs-skills-hub/' },
  openGraph: {
    images: [
      {
        url: '/og/vs-skills-hub.svg',
        width: 1200,
        height: 630,
        alt: 'Day Trader Skill vs Skills Hub — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/vs-skills-hub.svg'],
  },
});

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: TITLE,
          description: DESCRIPTION,
          path: '/vs/day-trader-skill-vs-skills-hub/',
          datePublished: '2026-12-05',
          dateModified: '2026-12-05',
        })}
      />
      <ToolsNav current="/vs/" />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/vs/">Compare</Link> / Day Trader Skill vs Skills Hub
      </nav>
      <header className="article-head">
        <p className="eyebrow">Comparisons</p>
        <h1>Day Trader Skill vs Skills Hub-style directories</h1>
        <p className="article-meta">
          <span>Reviewed 5 December 2026</span>
          <span>Not a ranking</span>
        </p>
      </header>
      <div className="tldr">
        <strong>Day Trader Skill</strong> is a specific open-source Claude skill pack (eleven{' '}
        <code className="inline">trader-*</code> modules) plus this independent install/module guide.
        <strong> Skills Hub</strong>-style sites (for example skills-hub.ai) behave more like
        directories or catalogs of many skills. They solve different jobs: deep workflow pack versus
        browse-many-skills. This page does not claim either “wins” SEO or trading performance.
      </div>
      <div className="callout danger">
        <p>
          Not financial advice. Not a performance ranking. Verify third-party sites and repositories
          yourself before installing anything.
        </p>
      </div>
      <h2>Side-by-side (purpose, not score)</h2>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Day Trader Skill (pack + this guide)</th>
              <th>Skills Hub-style directory</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Primary job</td>
              <td>Day-trading workflow modules for Claude with paper defaults</td>
              <td>Discover and compare many skills across topics</td>
            </tr>
            <tr>
              <td>Software source</td>
              <td>
                Public MIT repo{' '}
                <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
                  Jakeschincariol/day-trader-skill
                </a>
              </td>
              <td>Catalog entries that may point at many upstreams</td>
            </tr>
            <tr>
              <td>This website’s role</td>
              <td>Independent install, module docs, paper tools</td>
              <td>N/A — third-party directory UX</td>
            </tr>
            <tr>
              <td>Order path</td>
              <td>Only via Order Executor after risk checks + human yes; paper default</td>
              <td>Depends entirely on whichever skill you install from a catalog</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>When to use which</h2>
      <ul>
        <li>
          Choose the Day Trader Skill pack when you specifically want the trader-* day-trading
          workflow and are willing to read module cautions — start at{' '}
          <Link href="/install/">install</Link> and <Link href="/skills/">modules</Link>.
        </li>
        <li>
          Use a Skills Hub-style directory when you are still discovering which skill packs exist
          across domains — then return to primary sources before you trust permissions.
        </li>
      </ul>
      <p>
        Also see the pack-vs-pack page:{' '}
        <Link href="/vs/">Day Trader Skill vs trader-skill v1</Link>.
      </p>
      <Related
        links={[
          {
            href: '/install/',
            label: 'Install Day Trader Skill',
            description: 'Four install paths.',
          },
          {
            href: '/skills/',
            label: 'Modules index',
            description: 'All eleven trader-* skills.',
          },
          {
            href: '/vs/',
            label: 'v2 vs v1 commands',
            description: 'Command-list comparison.',
          },
        ]}
      />
    </article>
  );
}
