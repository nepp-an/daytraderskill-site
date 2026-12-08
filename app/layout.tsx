import type { Metadata } from 'next';
import Script from 'next/script';
import { DisclaimerBar } from '@/components/DisclaimerBar';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { BRAND, DISCLAIMER_SHORT, GA4_MEASUREMENT_ID, SITE_ORIGIN } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: 'Day Trading Guide & Paper-First Practice Hub',
    template: `%s | ${BRAND}`,
  },
  description: DISCLAIMER_SHORT,
  applicationName: BRAND,
  category: 'education',
  openGraph: {
    type: 'website',
    siteName: BRAND,
    locale: 'en_US',
    description: DISCLAIMER_SHORT,
    images: [
      {
        url: '/og/home.svg',
        width: 1200,
        height: 630,
        alt: 'DayTraderSkill.com — a paper-first day trading guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    description: DISCLAIMER_SHORT,
    images: ['/og/home.svg'],
  },
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  other: {
    'google-adsense-account': 'ca-pub-3175943774981621',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Icons come only from metadata.icons above, so the head is not doubled. */}
        {/* Google AdSense — Auto ads; same pub as OCA/E7 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3175943774981621"
          crossOrigin="anonymous"
        />
        {/* pvuv.ai site analytics; own site id, not Alovra/Outlap. */}
        <script
          defer
          src="https://www.pvuv.ai/f.js"
          data-site="csqsDKxG"
          data-api="https://in.pvuv.ai"
        />
        {/* Adsterra popunder paused (AdSense low-value-content review). */}
      </head>
      <body>
        {/* GA4: Day Trader Skill property only (G-CFQ8JV652G). Not OCA/E7. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="ga4-dts" strategy="lazyOnload">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_MEASUREMENT_ID}');
        `}</Script>
        <DisclaimerBar />
        <SiteHeader />
        <main>{children}</main>
        {/* Adsterra native/banner — DTS key c71ffef6… only; never E7/OCA keys.
            Once above the footer. Raw HTML so Next does not hoist into <head>.
            Popunder and Social Bar remain paused. */}
        <div
          className="adsterra-native"
          dangerouslySetInnerHTML={{
            __html:
              '<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/c71ffef6cae1bbba7021402cdd6d53fa"></script><div id="container-c71ffef6cae1bbba7021402cdd6d53fa"></div>',
          }}
        />
        <SiteFooter />
      </body>
    </html>
  );
}
