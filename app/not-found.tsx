import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Page not found — DayTraderSkill.com' },
  description:
    'This address is not a page on DayTraderSkill.com. Open the home page, the install guide, or the command comparison instead.',
  openGraph: {
    title: 'Page not found — DayTraderSkill.com',
    description:
      'This address is not a page on DayTraderSkill.com. Open the home page, the install guide, or the command comparison instead.',
    images: [
      {
        url: '/og/home.svg',
        width: 1200,
        height: 630,
        alt: 'DayTraderSkill.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page not found — DayTraderSkill.com',
    description:
      'This address is not a page on DayTraderSkill.com. Open the home page, the install guide, or the command comparison instead.',
    images: ['/og/home.svg'],
  },
};

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        That address is not a page on this site. Names such as trader-screener, trader-tax,
        trader-rebalance, and trader-copycat are Claude Code commands from the open-source packs,
        not website paths.
      </p>
      <p>These pages are on this site:</p>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/vs/">Day Trader Skill vs trader-skill v1 command lists</Link>
        </li>
        <li>
          <Link href="/skills/">11 skill modules</Link>
        </li>
        <li>
          <Link href="/install/">Install guide</Link>
        </li>
        <li>
          <Link href="/skills/scanner/">Scanner module page</Link> (the trader-scanner command is
          not a site path)
        </li>
        <li>
          <Link href="/faq/">FAQ</Link>
        </li>
      </ul>
    </>
  );
}
