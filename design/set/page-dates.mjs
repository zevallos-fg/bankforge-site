// WEB3.S.1: the day each public page's own words last changed, read from git, for the sitemap.
// Run after a commit that changes page words, then commit the result:  node design/set/page-dates.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const paths = [...readFileSync('app/lib/site.ts', 'utf8').matchAll(/\{ path: '([^']+)', changeFrequency/g)].map((m) => m[1]);
/** Shared parts that print words of their own. A page that uses one changed when it did. */
const PARTS = { PricingTable: ['app/components/PricingTable.tsx', 'app/lib/pricing.ts', 'app/lib/offer-staged.ts'], PricingTabs: ['app/components/PricingTable.tsx', 'app/lib/pricing.ts', 'app/lib/offer-staged.ts'], AivisPrices: ['app/components/AivisPrices.tsx', 'app/lib/offer-staged.ts'], DoneFor: ['app/components/DoneFor.tsx'] };
const out = {};
for (const p of paths) {
  const page = `app${p === '/' ? '' : p}/page.tsx`;
  const src = readFileSync(page, 'utf8');
  const files = [page, ...Object.entries(PARTS).flatMap(([n, f]) => (src.includes(`<${n}`) ? f : []))];
  out[p] = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim();
}
writeFileSync('app/lib/page-dates.json', `${JSON.stringify(out, null, 2)}\n`);
console.log(out);
