'use client';

import { useEffect, useRef, useState } from 'react';

/** Sandbox for Adsterra frames: scripts + click-out popups only. No top navigation. allow-same-origin required for Adsterra fill; still no allow-top-navigation. */
export const AD_SANDBOX =
  'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox' as const;

export function AdFrame({
  src,
  title = 'Advertisement',
  className,
  initialHeight = 280,
}: {
  src: string;
  title?: string;
  className?: string;
  initialHeight?: number;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(initialHeight);

  useEffect(() => {
    function onMsg(ev: MessageEvent) {
      const data = ev.data;
      if (!data || data.source !== 'adsterra-frame' || typeof data.height !== 'number') return;
      if (ref.current && ev.source !== ref.current.contentWindow) return;
      const next = Math.min(Math.max(Math.ceil(data.height), 60), 1200);
      setHeight(next);
    }
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      className={className}
      sandbox={AD_SANDBOX}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      style={{
        width: '100%',
        height,
        border: 0,
        overflow: 'hidden',
        display: 'block',
        maxWidth: '100%',
      }}
    />
  );
}
