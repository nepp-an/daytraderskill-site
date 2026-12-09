import { AdFrame } from '@/components/AdFrame';

/**
 * DTS-only Adsterra Native Banner — below </main>, before footer.
 * Sandboxed iframe → /ads/native.html (key c71ffef6…).
 * No fixed-size 468 unit in this repo. No popunder / Social Bar.
 * Do not reuse E7/OCA keys.
 */
export function AdBelowContent({ label = 'Advertisement' }: { label?: string }) {
  return (
    <aside className="adsterra-native" data-nosnippet="" aria-label={label}>
      <span className="ad-slot-label">{label}</span>
      <AdFrame src="/ads/native.html" title={label} initialHeight={280} />
    </aside>
  );
}
