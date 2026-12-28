'use client';

import { usePathname } from 'next/navigation';
import { ROUTES, absoluteUrl } from '@/app/lib/site';

/** PURE. The trail for one public path, from ROUTES: only pages that exist are named (WEB3.S.1). */
export function crumbsFor(path: string): { name: string; url: string }[] {
  const at = (p: string) => ROUTES.find((r) => r.path === p);
  if (path === '/' || !at(path)) return [];
  const parts = path.split('/').filter(Boolean);
  const paths = ['/', ...parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`)];
  return paths.flatMap((p) => { const r = at(p); return r ? [{ name: r.title, url: absoluteUrl(r.path) }] : []; });
}

/** Breadcrumb data for search engines, on every public page below the home page. It shows nothing. */
export default function Breadcrumbs() {
  const path = (usePathname() ?? '/').replace(/(.)\/+$/, '$1');
  const items = crumbsFor(path);
  if (items.length < 2) return null;
  const data = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
