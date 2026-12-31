import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { ContactEmail } from '@/components/ContactEmail';
import { Related } from '@/components/Related';
import { BRAND, GA4_MEASUREMENT_ID, SITE_ORIGIN } from '@/lib/site';
import { breadcrumbJsonLd, webPageJsonLd, withPageOg } from '@/lib/seo';

export const metadata: Metadata = withPageOg({
  title: 'Privacy Policy',
  description:
    'Privacy policy for DayTraderSkill.com: no accounts on this static guide; outbound links to GitHub and third parties; Google Analytics, pvuv.ai, and Google AdSense advertising disclosure with Ads Settings and aboutads.info opt-outs. Not financial advice.',
  alternates: { canonical: '/privacy/' },
  openGraph: {
    images: [
      {
        url: '/og/privacy.svg',
        width: 1200,
        height: 630,
        alt: 'Privacy policy — DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/privacy.svg'],
  },
});

export default function PrivacyPage() {
  return (
    <article className="article">
      <JsonLd
        data={webPageJsonLd({
          name: 'Privacy Policy',
          description:
            'Privacy policy for DayTraderSkill.com: no accounts on this static guide; outbound links to GitHub and third parties; Google Analytics, pvuv.ai, and Google AdSense advertising disclosure with Ads Settings and aboutads.info opt-outs. Not financial advice.',
          path: '/privacy/',
          dateModified: '2026-12-31',
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy', path: '/privacy/' },
        ])}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / Privacy
      </nav>

      <header className="article-head">
        <p className="eyebrow">Legal</p>
        <h1>Privacy policy</h1>
        <p className="article-meta">
          <span>{BRAND}</span>
          <span>
            Last updated <time dateTime="2026-12-07">7 December 2026</time> (Asia/Shanghai)
          </span>
        </p>
      </header>

      <div className="tldr">
        {BRAND} ({SITE_ORIGIN}) is a static information site. We do not operate user accounts or ask
        you to paste brokerage secrets here. The site uses Google Analytics 4 and pvuv.ai, and may
        show Google AdSense Auto ads. Third-party destinations (GitHub, Claude, brokers you
        choose) have their own policies.
      </div>

      <h2>What this site is</h2>
      <p>
        A statically exported Next.js guide hosted for educational pages about paper-first day
        trading practice and open-source Claude skills. Pages may be crawled by search engines as
        allowed in <Link href="/robots.txt">robots.txt</Link>. How you may use the site is in the{' '}
        <Link href="/terms/">terms of use</Link>.
      </p>

      <h2>Accounts and secrets</h2>
      <p>
        We do not provide logins on this site, and we do not ask you to create an account with us.
        Never submit API keys, account passwords, one-time codes, or brokerage credentials into
        forms on third-party pages you do not trust, and do not email those secrets to us. Skill
        tutorials describe environment variables on <em>your</em> machine — not uploads to this
        website.
      </p>

      <h2>Analytics</h2>
      <p>
        This site uses Google Analytics 4 (measurement ID{' '}
        <code className="inline">{GA4_MEASUREMENT_ID}</code>) to understand aggregate traffic, such
        as which pages are opened and from which general regions. Google may set cookies or similar
        identifiers and receive your IP address and user-agent as part of that service. We use this
        to improve the guides, not to sell a marketing list, and we do not join it to a login
        because this site has no accounts. See{' '}
        <a href="https://policies.google.com/privacy" rel="noopener noreferrer">
          Google’s privacy policy
        </a>
        .
      </p>
      <p>
        We also use{' '}
        <a href="https://www.pvuv.ai/" rel="noopener noreferrer">
          pvuv.ai
        </a>{' '}
        to understand how the site is used (for example, which pages are visited). It may collect
        technical data such as pages viewed. We do not sell your personal data, and we do not join
        this measurement to a login because this site has no accounts.
      </p>

      <h2>Advertising</h2>
      <p>
        We have enabled Google AdSense (publisher <code className="inline">ca-pub-3175943774981621</code>)
        on this site. Google Auto ads may place ads on pages. Google and its partners may use
        cookies or similar technologies — including third-party cookies — to serve ads based on
        prior visits to this site and other sites. See{' '}
        <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer">
          Google advertising policies
        </a>{' '}
        and{' '}
        <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
          how Google uses information from partner sites
        </a>
        . Our <code className="inline">ads.txt</code> lists the Google seller line{' '}
        <code className="inline">google.com, pub-3175943774981621, DIRECT, f08c47fec0942fa0</code>.
        We do not ask you to disable security tools for “exclusive signals.”
      </p>

      <h2>Advertising choices / opt-out</h2>
      <p>
        You can manage or opt out of personalized advertising in{' '}
        <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
          Google Ads Settings
        </a>{' '}
        (also at{' '}
        <a href="https://adssettings.google.com/" rel="noopener noreferrer">
          adssettings.google.com
        </a>
        ) and through the{' '}
        <a href="https://www.aboutads.info/" rel="noopener noreferrer">
          Digital Advertising Alliance / aboutads.info
        </a>{' '}
        choices tools, or by using your browser’s cookie controls. Opting out of personalized ads
        does not mean you will see no ads; you may still see generic ads.
      </p>

      <h2>Outbound links and hosting</h2>
      <p>
        We link to GitHub repositories, documentation, and occasionally other guides. Those sites
        may set cookies or collect analytics under their own terms. Review them before signing in.
        The site is statically hosted; the host and the content-delivery network may collect ordinary
        request logs (such as IP address, user-agent, and the URL requested) to operate and secure
        the service. We do not use those logs to build a user profile on this site.
      </p>

      <h2>Not financial advice</h2>
      <p>
        Privacy language does not change the compliance posture: this is not financial advice; paper
        trading is the default theme of our tutorials; we do not trade on your behalf. See also the{' '}
        <Link href="/terms/">terms of use</Link> and the{' '}
        <Link href="/editorial-policy/">editorial policy</Link>.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this page as hosting, analytics, or advertising tooling changes. The date at
        the top is the current version. Continued use of the site after an update means you should
        review the latest text here.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy or a privacy request: email{' '}
        <ContactEmail /> or see the{' '}
        <Link href="/contact/">contact page</Link>. That is the only address we publish for this
        site.
      </p>

      <Related
        links={[
          { href: '/terms/', label: 'Terms of use', description: 'Acceptable use, warranties, and site limits.' },
          { href: '/about/', label: 'About', description: 'What this independent guide is, and is not.' },
          { href: '/contact/', label: 'Contact', description: 'Corrections, privacy questions, and feedback.' },
          { href: '/editorial-policy/', label: 'Editorial policy', description: 'Independence and advertising rules.' },
        ]}
      />
    </article>
  );
}
