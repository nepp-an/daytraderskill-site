'use client';

import { usePathname } from 'next/navigation';
import { AdFrame } from '@/components/AdFrame';

/**
 * DTS-only Adsterra Native Banner — first screen (above <main>).
 * Sandboxed iframe → /ads/native.html (key c71ffef6…).
 * No fixed-size banner in this repo. No popunder / Social Bar.
 * Skipped on the homepage (the page renders AdNative under the hero buttons)
 * and on legal pages (privacy / terms / about / contact).
 * Do not reuse E7/OCA keys.
 */

const LEGAL_EXACT = new Set(['/privacy', '/terms', '/about', '/contact']);

function normalizePath(pathname: string): string {
  const base = pathname.split('?')[0].split('#')[0] || '/';
  return base.endsWith('/') && base !== '/' ? base.slice(0, -1) : base;
}

function isLegalPath(pathname: string): boolean {
  return LEGAL_EXACT.has(normalizePath(pathname));
}

function isHomePath(pathname: string): boolean {
  return normalizePath(pathname) === '/';
}

export function AdNative({ label = 'Advertisement' }: { label?: string }) {
  return (
    <aside className="adsterra-native adsterra-native--above" data-nosnippet="" aria-label={label}>
      <span className="ad-slot-label">{label}</span>
      <AdFrame src="/ads/native.html" title={label} initialHeight={280} loading="eager" />
    </aside>
  );
}

/** First-screen Native; null on the homepage and on legal pages. */
export function AdAboveContent({ label = 'Advertisement' }: { label?: string }) {
  const pathname = usePathname() || '/';
  if (isHomePath(pathname) || isLegalPath(pathname)) return null;
  return <AdNative label={label} />;
}

/** @deprecated below-main placement removed; prefer AdAboveContent. */
export function AdBelowContent(props: { label?: string }) {
  return <AdAboveContent {...props} />;
}
