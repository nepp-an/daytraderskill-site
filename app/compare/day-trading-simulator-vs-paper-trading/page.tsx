import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqList, faqJsonLd } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/seo';

const TITLE = 'Day Trading Simulator vs Paper Trading Page: Which to Open';
const DESCRIPTION =
  'Clear split: /tools/day-trading-simulator/ is the interactive tool; /paper-trading/ is the concept guide. Same site, different intents — not competing titles.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/compare/day-trading-simulator-vs-paper-trading/' },
};

const faqs = [
  {
    q: 'What is the main difference between a day trading simulator and live paper trading?',
    a: 'A replay simulator steps through historical bars on demand so you can drill dozens of setups in an hour. Live-feed paper trading runs in real time against current quotes, which forces you to wait through slow sessions and react to live spreads.',
  },
  {
    q: 'Which one should a beginner start with first?',
    a: 'Start with a historical replay simulator to learn order tickets, share sizing, stops, and targets without waiting for market hours. Once you can place 20 to 30 clean practice trades without order-entry mistakes, move to live-feed paper trading.',
  },
  {
    q: 'Why do simulated profits often shrink in live paper trading?',
    a: 'Historical replay cannot replicate every real-time bid-ask spread jump, partial fill, or the impatience of sitting through a 40-minute chop. Adding explicit slippage in the simulator narrows the gap, but live-feed paper trading is still required.',
  },
  {
    q: 'Do I need a brokerage account to use the DayTraderSkill simulator?',
    a: 'No. Both the day trading simulator and the stock simulator run entirely in your browser with no sign-up, no broker link, and no real-money order path.',
  },
];

export default function Page() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: TITLE,
          description: DESCRIPTION,
          path: '/compare/day-trading-simulator-vs-paper-trading/',
          datePublished: '2026-12-05',
          dateModified: '2026-12-31',
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Day trading simulator vs paper trading', path: '/compare/day-trading-simulator-vs-paper-trading/' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Compare / Simulator vs paper-trading page
      </nav>
      <h1>Day trading simulator vs paper trading (site map)</h1>
      <div className="tldr">
        <strong>Short answer:</strong> Open the{' '}
        <Link href="/tools/day-trading-simulator/">day trading simulator</Link> when you want to
        click through historical bars, test share sizing, add slippage, and export fills to CSV.
        Open <Link href="/paper-trading/">what is paper trading?</Link> when you want the
        rules, pre-session checklist, and a journal for real-time paper sessions.
      </div>

      <p>
        Traders often use &ldquo;day trading simulator&rdquo; and &ldquo;paper trading&rdquo; as
        if they meant the exact same thing. In practice they solve two different bottlenecks. A
        historical replay simulator compresses time so you can practice mechanics and test rules
        after work or on weekends. Live-feed paper trading runs at 1x market speed so you feel the
        real wait between setups, wider spreads at the open, and the urge to force a trade when
        nothing is moving.
      </p>

      <h2>Side-by-side: historical replay simulator vs live-feed paper trading</h2>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Day trading simulator (historical replay)</th>
              <th>Live-feed paper trading</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Data &amp; clock</td>
              <td>Delayed or historical bars you step through on demand, 24/7</td>
              <td>Real-time or 15-minute delayed quotes during market hours</td>
            </tr>
            <tr>
              <td>Execution speed</td>
              <td>Fast — drill 20+ trades in a single evening session</td>
              <td>1x clock speed — you wait minutes or hours for one setup</td>
            </tr>
            <tr>
              <td>Slippage &amp; fills</td>
              <td>Fixed slippage setting you enter manually; clean bar fills</td>
              <td>Closer to real bid-ask spreads, though still optimistic on thin names</td>
            </tr>
            <tr>
              <td>Emotional realism</td>
              <td>Low — easy to click next bar after a loss and move on</td>
              <td>Moderate — tests boredom, FOMO, and sticking to a daily loss cap</td>
            </tr>
            <tr>
              <td>Best use case</td>
              <td>Learning order tickets, stop placement, and position-sizing math</td>
              <td>Proving you can follow a written routine before risking cash</td>
            </tr>
            <tr>
              <td>Page on this site</td>
              <td>
                <Link href="/tools/day-trading-simulator/">/tools/day-trading-simulator/</Link>
              </td>
              <td>
                <Link href="/paper-trading/">/paper-trading/</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to combine both in a practical practice workflow</h2>
      <ol>
        <li>
          <strong>Drill mechanics in the simulator first.</strong> Use the{' '}
          <Link href="/tools/day-trading-simulator/">day trading simulator</Link> to rehearse
          setting account capital, sizing shares to a 1% max loss, entering stops, and adding
          slippage. Export the fill CSV and check whether you actually respected your stop.
        </li>
        <li>
          <strong>Track multi-name exposure separately.</strong> If you want to see how holding
          two or three stocks at once shifts total account P&amp;L, run a small lot workbook in the{' '}
          <Link href="/tools/stock-simulator/">stock simulator</Link>.
        </li>
        <li>
          <strong>Graduate to real-time paper trading.</strong> Follow the checklist and journal on{' '}
          <Link href="/paper-trading/">the paper-trading guide</Link> during live market hours for
          at least a few weeks. Do not treat a winning replay week as proof that a strategy works
          live.
        </li>
      </ol>

      <div className="callout danger">
        <p>
          Educational practice only. Neither historical replay nor live paper trading guarantees
          live results, and this site is not a broker or investment adviser.
        </p>
      </div>

      <h2>Frequently asked questions</h2>
      <FaqList items={faqs} />

      <Related
        links={[
          {
            href: '/tools/day-trading-simulator/',
            label: 'Day trading simulator',
            description: 'Replay historical bars with slippage and CSV export.',
          },
          {
            href: '/tools/stock-simulator/',
            label: 'Stock simulator',
            description: 'Multi-name paper portfolio lot workbook.',
          },
          {
            href: '/paper-trading/',
            label: 'What is paper trading?',
            description: 'Concept guide, pre-session checklist, and journal.',
          },
          {
            href: '/tools/trading-simulator/',
            label: 'Trading simulator',
            description: 'Sample equity paths from win rate and R:R assumptions.',
          },
        ]}
      />
    </article>
  );
}
