import Link from 'next/link';

const LINKS = [
  { href: '/tools/day-trading-simulator/', label: 'Day trading sim' },
  { href: '/tools/position-size-calculator/', label: 'Position size' },
  { href: '/tools/futures-position-size-calculator/', label: 'Futures size' },
  { href: '/tools/stock-average-calculator/', label: 'Stock average' },
  { href: '/tools/risk-reward-calculator/', label: 'Risk / reward' },
  { href: '/tools/profit-loss-calculator/', label: 'P&L' },
  { href: '/tools/win-rate-calculator/', label: 'Win rate' },
  { href: '/tools/day-trading-calculator/', label: 'Day trading calc' },
  { href: '/tools/trading-simulator/', label: 'Trading sim' },
  { href: '/tools/stock-simulator/', label: 'Stock sim' },
  { href: '/paper-trading/', label: 'Paper concept' },
  { href: '/install/', label: 'Install' },
  { href: '/skills/', label: 'Modules' },
];

export function ToolsNav({ current }: { current?: string }) {
  return (
    <nav className="subnav" aria-label="Tools sections">
      {LINKS.map((link) => {
        const active = current === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={active ? 'active' : undefined}
            aria-current={active ? 'page' : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
