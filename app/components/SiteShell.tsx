'use client';

import { usePathname } from 'next/navigation';

/**
 * GTM9.D.1: the approved look (9b4e9a39) on every public page. `data-look="fit"` brings its tokens and parts
 * (app/looks/looks.css); `site` dresses the page bodies written before it (app/site.css). /looks keeps its own frame.
 */
export default function SiteShell({ nav, footer, bare, children }: { nav: React.ReactNode; footer: React.ReactNode; bare: React.ReactNode; children: React.ReactNode }) {
  if ((usePathname() ?? '/').startsWith('/looks')) return <>{bare}</>;
  return (
    <div className="look site" data-look="fit">
      <a className="skip" href="#main">Skip to the page</a>
      {nav}
      <main id="main">{children}</main>
      {footer}
    </div>
  );
}
