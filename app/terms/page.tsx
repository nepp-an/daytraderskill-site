import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { Related } from '@/components/Related';
import { articleJsonLd, withPageOg } from '@/lib/seo';
import { BRAND, CONTACT_EMAIL, SITE_ORIGIN, UPSTREAM_AUTHOR, UPSTREAM_LICENSE, UPSTREAM_REPO } from '@/lib/site';

const TITLE = 'Terms of Use';
const DESCRIPTION =
  'Terms of use for DayTraderSkill.com: an independent paper-first education guide, not a broker, not an advisory firm, and not the official Day Trader Skill project. Not financial advice.';

export const metadata: Metadata = withPageOg({
  title: { absolute: 'Terms of Use — DayTraderSkill.com' },
  description: DESCRIPTION,
  alternates: { canonical: '/terms/' },
  openGraph: {
    images: [
      {
        url: '/og/terms.svg',
        width: 1200,
        height: 630,
        alt: 'Terms of use — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/terms.svg'],
  },
});

export default function TermsPage() {
  return (
    <article className="article">
      <JsonLd
        data={articleJsonLd({
          headline: TITLE,
          description: DESCRIPTION,
          path: '/terms/',
          datePublished: '2026-12-04',
          dateModified: '2026-12-07',
        })}
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Terms of use
      </nav>

      <header className="article-head">
        <p className="eyebrow">Legal</p>
        <h1>Terms of use</h1>
        <p className="article-meta">
          <span>{BRAND}</span>
          <span>
            Last updated <time dateTime="2026-12-07">7 December 2026</time> (Asia/Shanghai)
          </span>
        </p>
      </header>

      <div className="tldr">
        These terms cover your use of {BRAND} ({SITE_ORIGIN}), an
        independent, paper-first educational website. We are not a broker, not an investment
        adviser, and not the official Day Trader Skill GitHub project. Nothing here is financial
        advice or a promise that we will trade for you. The guides and browser tools are provided
        as-is. Questions go to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </div>

      <h2>Agreement and scope</h2>
      <p>
        By visiting or using this website, you agree to these terms and to the{' '}
        <Link href="/privacy/">privacy policy</Link>. If you do not agree, please do not use the
        site. These terms apply to the pages, text, images, and browser tools published at{' '}
        {SITE_ORIGIN}, including calculators and install guides. They do not govern the upstream
        open-source software, Claude, your broker, or any other third-party service you choose to
        use.
      </p>

      <h2>Who publishes this site, and who we are not</h2>
      <p>
        {BRAND} is an independent English-language education and tutorial site about retail day
        trading, paper practice, risk, and trading software. It is operated as a static information
        site. We do not claim a registered company name, a brokerage licence, or professional
        financial credentials on this page, because we do not hold ourselves out as those things.
      </p>
      <p>
        We are <strong>not</strong> a broker-dealer, an investment adviser, a portfolio manager, or
        a signal provider. We are <strong>not</strong> the official website of the Day Trader Skill
        pack, and we are not affiliated with, endorsed by, or sponsored by its authors. The official
        software source is the {UPSTREAM_LICENSE} repository maintained by {UPSTREAM_AUTHOR}:{' '}
        <a href={UPSTREAM_REPO} rel="noopener noreferrer" target="_blank">
          github.com/Jakeschincariol/day-trader-skill
        </a>
        . When this guide and that repository disagree about how the pack currently behaves, verify
        the repository. More on how we write is in the{' '}
        <Link href="/editorial-policy/">editorial policy</Link>.
      </p>

      <h2>No financial advice</h2>
      <p>
        Content on this site is for general education and software explanation only. It is not
        financial, investment, tax, or legal advice. It is not a recommendation to buy, sell, or
        hold any security, and it is not an offer to manage money. Day trading can produce severe
        losses. You are responsible for your own decisions and for checking facts with sources you
        trust, including your broker and, where appropriate, a licensed professional.
      </p>

      <h2>No trading on anyone&apos;s behalf</h2>
      <p>
        We do not open, access, or trade brokerage accounts for you. We do not sell signals, copy
        trading, account management, or “guaranteed” strategies. Install guides describe software
        you may run on your own machine. Browser calculators do arithmetic in your browser; they do
        not place orders, read a live quote, or connect to a broker. If you install tools that can
        reach an order path, that is your choice. This site teaches a paper-trading default and a
        human confirmation (Needs approval) before any order-capable step.
      </p>

      <h2>Educational pages and tools, without a warranty</h2>
      <p>
        Pages, examples, checklists, and calculators are provided “as is” and “as available,”
        without warranties of any kind, to the extent permitted by applicable law. That includes any
        implied warranty of accuracy, completeness, merchantability, or fitness for a particular
        purpose. Market data, filings, and third-party interfaces can lag, change shape, or fail.
        Worked examples are historical or educational and are not live recommendations. We may
        update, correct, or remove pages without notice.
      </p>
      <p>
        To the extent permitted by applicable law, {BRAND} and the people who publish it are not
        liable for losses, damages, or costs that arise from your use of the site, from reliance on
        its pages, or from software or services you install or use after reading a guide. This
        paragraph does not invent a court, a country of incorporation, or a limitation that would be
        unenforceable where you live.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to use this site to:</p>
      <ul>
        <li>misrepresent this website as the official Day Trader Skill project or as a broker;</li>
        <li>submit passwords, API keys, brokerage credentials, payment details, or one-time codes to us;</li>
        <li>attempt to break, overload, or misuse the site, or to inject malware;</li>
        <li>scrape or copy the site in a way that impersonates official documentation or removes these notices;</li>
        <li>use the content to claim that we recommended a trade, promised a return, or managed an account.</li>
      </ul>
      <p>
        Reasonable personal reading, linking to our pages, and quoting short passages with a link
        back to the source page are welcome. The upstream skill pack has its own {UPSTREAM_LICENSE}{' '}
        licence on GitHub; those terms, not these, govern that code.
      </p>

      <h2>Names, trademarks, and upstream credit</h2>
      <p>
        “Day Trader Skill” in our prose refers to the public open-source pack identified above.
        {BRAND} is the name of this independent guide. Mentions of Claude, Anthropic, brokers, or
        other products identify those third parties so you can verify them; they are not a claim
        that we are affiliated with or endorsed by them. Do not use our pages, marks, or layout to
        suggest official status we do not have.
      </p>

      <h2>Advertising</h2>
      <p>
        Advertising on this site follows the <Link href="/privacy/">privacy policy</Link>. Google
        AdSense Auto ads may appear on pages (publisher{' '}
        <code className="inline">ca-pub-3175943774981621</code>). Adsterra Native Banner ads load above the main content in a sandboxed iframe on non-legal pages; Adsterra pop-under and Social Bar units remain paused and are not loaded. Ads are not an endorsement of an advertiser, a strategy, or a product.
      </p>

      <h2>Changes</h2>
      <p>
        We may change these terms as the site changes. The date at the top of this page is the
        current version. Continued use of the site after an update means you should review the
        latest text here.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms, privacy, or a correction: email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the{' '}
        <Link href="/contact/">contact page</Link>. That is the address already published on this
        site. We do not publish a separate phone number or a registered legal entity name here.
      </p>

      <Related
        links={[
          {
            href: '/privacy/',
            label: 'Privacy policy',
            description: 'Accounts, analytics, and advertising disclosure.',
          },
          {
            href: '/editorial-policy/',
            label: 'Editorial policy',
            description: 'Independence, paper-first rules, and what we will not claim.',
          },
          {
            href: '/contact/',
            label: 'Contact',
            description: 'Corrections, privacy questions, and site feedback.',
          },
          {
            href: '/about/',
            label: 'About',
            description: 'What this independent guide is, and what it is not.',
          },
        ]}
      />
    </article>
  );
}
