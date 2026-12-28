'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** The one header (GTM9.D.1). Offers first, then who it is for. The button opens the application form (GTM8.B.1). */
const LINKS = [
  { href: '/rias/annual-review', label: 'Annual Review' },
  { href: '/rias/watch', label: 'Watch' },
  { href: '/rias', label: 'Advisers' },
  { href: '/banks', label: 'Banks' },
  { href: '/ai-visibility', label: 'AI visibility' },
  { href: '/pricing', label: 'Prices' },
];

export default function SiteNav() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => { menu.current?.removeAttribute('open'); }, [path]);
  const links = LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.label}</Link>);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="word" href="/">Tiqsi</Link>
        <nav aria-label="Main" className="nav-links">{links}</nav>
        <Link className="btn btn-sm" href="/apply">Apply</Link>
        <details className="menu" ref={menu}>
          <summary aria-label="Menu"><span /><span /></summary>
          <nav aria-label="Menu">{links}<Link href="/apply">Apply</Link></nav>
        </details>
      </div>
    </header>
  );
}
