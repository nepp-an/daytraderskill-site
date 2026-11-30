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
  robots: { index: true, follow: true },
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
        <link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96" />
        <link rel="icon" href="/favicon-192x192.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.ico" sizes="16x16 32x32 48x48" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        {/* Google AdSense — Auto ads; same pub as OCA/E7 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3175943774981621"
          crossOrigin="anonymous"
        />
        {/* Adsterra popunder — DTS unit only; one per page, in <head>. */}
        <script
          data-cfasync="false"
          src="https://abscloud.org/1/a208e4544d83a35202b91d2ed10326a9"
        />
      </head>
      <body>
        {/* GA4: Day Trader Skill property only (G-CFQ8JV652G). Not OCA/E7. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-dts" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_MEASUREMENT_ID}');
        `}</Script>
        <DisclaimerBar />
        <SiteHeader />
        <main>{children}</main>
        {/* Adsterra native/banner — DTS unit only; once, above the footer.
            Use a raw HTML string so Next does not hoist the script into <head>
            (an async head script can run before the container exists). */}
        <div
          className="adsterra-native"
          dangerouslySetInnerHTML={{
            __html:
              '<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/c71ffef6cae1bbba7021402cdd6d53fa"></script><div id="container-c71ffef6cae1bbba7021402cdd6d53fa"></div>',
          }}
        />
        <SiteFooter />
        {/* Adsterra Social Bar — DTS unit only; one per page, end of <body>. */}
        <script
          data-cfasync="false"
          src="https://bauval.org/14/ef25d88f8a3fe9c5b1d0893dbdd6cc56"
        />
      </body>
    </html>
  );
}
