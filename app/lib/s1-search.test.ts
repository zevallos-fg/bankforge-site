// WEB3.S.1 (GO 31f02ce8): the search basics, and the wording Fernando ruled on 2026-12-27 (D-WEB3-1).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { crumbsFor } from '../components/Breadcrumbs';
import sitemap from '../sitemap';
import { ENTITY_DESCRIPTION } from './entity';
import { missingForProduction } from './production-needs';
import { previewOnly } from './preview-only';
import { edgeOffer } from './edge-offer';
import { offerData } from './offer-data';
import { STAGED_OFFER_ROWS } from './offer-staged';
import dates from './page-dates.json';
import { ROUTES } from './site';

const files = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : [join(d, e.name)]));
const source = files('app').filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith('.test.ts')).map((f) => [f, readFileSync(f, 'utf8')] as const);

describe('search basics', () => {
  it('no page mentions the stone site or its country', () => {
    expect(source.filter(([, s]) => /sacsay|\bperu\b|peruvian/i.test(s)).map(([f]) => f)).toEqual([]);
  });
  it('AI visibility costs twelve months up front, and says so', () => {
    const [ai] = offerData(STAGED_OFFER_ROWS.filter((r) => r.sku_code === 'aivis-ria-firm'));
    expect(ai.offers.map((o) => [o.price, o.description])).toEqual([[2748, '$229 a month, paid yearly, up front'], [5988, '$499 a month, paid yearly, up front']]);
  });
  it('a row without a public price gives no offer', () => {
    expect(offerData([{ ...STAGED_OFFER_ROWS[0], price_standard_usd: null }])).toEqual([]);
  });
  it('breadcrumbs name only pages that exist', () => {
    expect(crumbsFor('/')).toEqual([]);
    expect(crumbsFor('/nope')).toEqual([]);
    expect(crumbsFor('/rias/ai-visibility/chatgpt').map((c) => new URL(c.url).pathname)).toEqual(['/', '/rias', '/rias/ai-visibility', '/rias/ai-visibility/chatgpt']);
  });
  it('every sitemap page has a real change date', () => {
    for (const r of ROUTES) expect((dates as Record<string, string>)[r.path], r.path).toMatch(/^20\d\d-\d\d-\d\d$/);
    expect(sitemap()).toHaveLength(ROUTES.length);
  });
  it('production never offers a sneak peek until that is ruled', () => expect(JSON.stringify(edgeOffer('production'))).not.toMatch(/sneak|before you buy/i));
  it('the company is described as a US compliance company', () => expect(ENTITY_DESCRIPTION).toMatch(/^Tiqsi is a US compliance company\./));
  it('Equal Housing Lender is never tied to Regulation B', () => {
    for (const [f, s] of source) for (const m of s.matchAll(/Equal Housing Lender/g)) expect(s.slice(m.index, m.index + 330), f).toMatch(/338\.3|logotype/);
  });
  it('the draft report and the trial looks give "not found" in production, and answer on a preview', () => {
    expect(() => previewOnly('production')).toThrow();
    expect(() => previewOnly('preview')).not.toThrow();
    for (const f of ['app/state-of-ria-2026/layout.tsx', 'app/looks/layout.tsx', 'app/looks/[look]/layout.tsx', ...files('app').map((x) => x.replaceAll('\\', '/')).filter((x) => /^app\/(state-of-ria-2026|looks)\/(.*\/)?page\.tsx$/.test(x))]) expect(readFileSync(f, 'utf8')).toMatch(/export default (async )?function \w+\(.*\) \{\n {2}previewOnly\(\);/);
  });
});

describe('production has no link to a page it does not have', () => {
  it('the Insights card for the draft report is left out in production', () => {
    expect(readFileSync('app/insights/page.tsx', 'utf8')).toMatch(/VERCEL_ENV === 'production' \? \[\] : \[\{\s+href: '\/state-of-ria-2026'/);
    const linking = source.filter(([f, s]) => /href[:=]\s*[{'"`]+\/(state-of-ria-2026|looks)\b/.test(s) && !/state-of-ria-2026|[\\/]looks[\\/]/.test(f)).map(([f]) => f.replaceAll('\\', '/'));
    expect(linking).toEqual(['app/insights/page.tsx']);
  });
});

describe('a production build needs its database key (WEB3.L.1)', () => {
  it('names what is missing in production, and asks nothing of a preview', () => {
    expect(missingForProduction({ VERCEL_ENV: 'production', NEXT_PUBLIC_SUPABASE_URL: 'x' })).toEqual(['SUPABASE_SERVICE_ROLE_KEY']);
    expect(missingForProduction({ VERCEL_ENV: 'production', SUPABASE_URL: 'x', SUPABASE_SERVICE_ROLE_KEY: 'x' })).toEqual([]);
    expect(missingForProduction({ VERCEL_ENV: 'preview' })).toEqual([]);
  });
});
