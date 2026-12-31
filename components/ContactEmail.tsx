'use client';

import { useEffect, useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/site';

const [EMAIL_USER, EMAIL_DOMAIN] = CONTACT_EMAIL.split('@');

export function ContactEmail({ fallbackHref = '/contact/' }: { fallbackHref?: string }) {
  const [href, setHref] = useState(fallbackHref);

  useEffect(() => {
    setHref(`mailto:${EMAIL_USER}@${EMAIL_DOMAIN}`);
  }, []);

  return (
    <a href={href}>
      {EMAIL_USER}
      <span>@</span>
      {EMAIL_DOMAIN}
    </a>
  );
}
