'use client';

import { usePathname } from 'next/navigation';

/** GTM8.D.4a: the redesigned looks bring their own header and footer, so the current ones step aside there. */
export default function SiteShell({ nav, footer, extra, bare, children }: { nav: React.ReactNode; footer: React.ReactNode; extra?: React.ReactNode; bare: React.ReactNode; children: React.ReactNode }) {
  if ((usePathname() ?? '/').startsWith('/looks')) return <>{bare}</>;
  return (
    <>
      {nav}
      <main className="flex-1 pt-16 flex flex-col">{children}</main>
      {footer}
      {extra}
    </>
  );
}
