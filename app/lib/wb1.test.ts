import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { applyRiaOffer, headlinePrice, foundingLine, ctaFor, unitLabel, familyLabel, rowsForLane, TEASER_CREDIT_LINE, type SkuRow } from './pricing';
import { REQUEST_TAGS, taggedMessage } from './request-tags';
import { nextAfterApplication } from '../components/WalkthroughForm';
import { STAGED_GROUP1_ROWS, overlayStaged } from './offer-staged';
import { NOINDEX_ROUTES, ROUTES } from './site';

/** GTM5.WB.1 (D-GTM5-76 3f1410c0; D-GTM6-2 9835030a): the Group 1 adviser offer. */
const base: SkuRow = {
  sku_code: 'x', family: 'forge', lane: 'ria', slot: 1, product_name: 'X',
  tier_key: null, tier_label: null, billing_unit: 'one_time',
  price_founding_usd: null, price_standard_usd: null, display_rule: 'exact',
  site_status: 'book_walkthrough', display_order: 1, effective_from: '2026-12-07',
};
const registryToday: SkuRow[] = [
  { ...base, sku_code: 'forge-ria-3', price_founding_usd: 6500, price_standard_usd: 9000 },
  { ...base, sku_code: 'forge-ria-1', price_founding_usd: 4500, price_standard_usd: 6500 },
  { ...base, sku_code: 'edge-ria-1', family: 'edge', billing_unit: 'month', price_standard_usd: 399 },
  { ...base, sku_code: 'forge-bd-1', lane: 'bd', display_rule: 'by_quote', site_status: 'waitlist' },
  { ...base, sku_code: 'forge-bank-2', lane: 'bank', display_rule: 'by_quote', site_status: 'waitlist' },
];

describe('Group 1 offer', () => {
  const shown = applyRiaOffer(overlayStaged(registryToday));
  const ria = shown.filter((r) => r.lane === 'ria');

  it('shows the six adviser offers (GTM8.B.1), and Group 1 is still among them', () => {
    expect([...new Set(ria.map((r) => r.sku_code))].sort()).toEqual(
      ['academy-ria-foundation', 'aivis-ria-firm', 'edge-ria-site', 'forge-ria-annual-review', 'forge-ria-simple-review', 'forge-ria-watch'],
    );
  });
  it('takes forge-ria-3 off sale', () => {
    expect(shown.find((r) => r.sku_code === 'forge-ria-3')).toBeUndefined();
  });
  it('prices: Watch $6,000/yr, Annual Review $18,000/yr exactly, Simple Review $2,000', () => {
    const by = Object.fromEntries(ria.map((r) => [r.sku_code, r]));
    expect(headlinePrice(by['forge-ria-watch'])).toBe('$6,000');
    expect(by['forge-ria-watch'].billing_unit).toBe('year');
    expect(headlinePrice(by['forge-ria-annual-review'])).toBe('$18,000');
    expect(by['forge-ria-annual-review'].billing_unit).toBe('year');
    expect(headlinePrice(by['forge-ria-simple-review'])).toBe('$2,000');
  });
  it('shows no founding discount for any adviser row', () => {
    for (const r of ria) expect(foundingLine(r)).toBeNull();
  });
  it('keeps BD and bank rows (coming soon / coming later)', () => {
    expect(shown.some((r) => r.lane === 'bd')).toBe(true);
    expect(shown.some((r) => r.lane === 'bank')).toBe(true);
  });
  it('the action is a walkthrough request, never a checkout', () => {
    expect(ctaFor('book_walkthrough').label).toBe('Request a walkthrough');
  });
  it('registry wins over staged rows once the SKU exists', () => {
    const applied = [{ ...STAGED_GROUP1_ROWS[0], price_standard_usd: 1 }];
    expect(overlayStaged(applied).filter((r) => r.sku_code === 'forge-ria-watch')).toHaveLength(1);
  });
  it('production shows the ruled prices, the same as a preview (D-WEB3-4)', () => {
    expect(readFileSync('app/lib/pricing-server.ts', 'utf8')).toMatch(/overlayStaged\(rows\)\.map/);
    expect(readFileSync('app/lib/pricing-server.ts', 'utf8')).not.toMatch(/VERCEL_ENV/);
  });
});

describe('State of RIA drafts', () => {
  it('are noindex and absent from the sitemap', () => {
    for (const p of ['/state-of-ria-2026', '/state-of-ria-2026/methodology']) {
      expect((NOINDEX_ROUTES as readonly string[]).includes(p)).toBe(true);
      expect(ROUTES.some((r) => r.path === p)).toBe(false);
    }
  });
});

/** GTM8.B.1 (GO 8e1b2eb8, D-GTM8-5): the front door's six offers and its one form. */
describe('front door: six offers priced (GTM8.B.1)', () => {
  const ria = rowsForLane(applyRiaOffer(overlayStaged(registryToday)), 'ria');
  const price = (sku: string, tier?: string) => {
    const r = ria.find((x) => x.sku_code === sku && (tier === undefined || x.tier_key === tier));
    if (!r) throw new Error(`${sku} ${tier ?? ''} missing`);
    return { head: headlinePrice(r), unit: unitLabel(r.billing_unit), family: familyLabel(r.family) };
  };
  it('Simple Review $2,000 one-time, Watch $6,000/yr, Annual Review $18,000/yr', () => {
    expect(price('forge-ria-simple-review')).toMatchObject({ head: '$2,000', unit: 'one-time' });
    expect(price('forge-ria-watch')).toMatchObject({ head: '$6,000', unit: 'per year' });
    expect(price('forge-ria-annual-review')).toMatchObject({ head: '$18,000', unit: 'per year' });
  });
  it('Edge Site $9,999 and $14,999, each for year one', () => {
    expect(price('edge-ria-site', 'core-15')).toMatchObject({ head: '$9,999', unit: 'year one', family: 'Edge' });
    expect(price('edge-ria-site', 'core-40')).toMatchObject({ head: '$14,999', unit: 'year one' });
  });
  it('Academy $299 is one-time (D-GTM8-6); AI visibility $229 / $499 are a month, paid yearly up front (D-WEB3-1)', () => {
    expect(price('academy-ria-foundation')).toEqual({ head: '$299', unit: 'one-time', family: 'Academy' });
    expect(price('aivis-ria-firm', 'firm')).toEqual({ head: '$229', unit: 'a month, paid yearly, up front', family: 'AI visibility' });
    expect(price('aivis-ria-firm', 'peers')).toEqual({ head: '$499', unit: 'a month, paid yearly, up front', family: 'AI visibility' });
  });
  it('shows the offers in front-door order, tiers in tier order', () => {
    expect(ria.map((r) => `${r.sku_code}${r.tier_key ? ':' + r.tier_key : ''}`)).toEqual([
      'forge-ria-simple-review', 'forge-ria-watch', 'forge-ria-annual-review', 'edge-ria-site:core-15', 'edge-ria-site:core-40',
      'academy-ria-foundation', 'aivis-ria-firm:firm', 'aivis-ria-firm:peers',
    ]);
  });
  it('the credit line is the ruled sentence: free for the first 20, plus ONE $2,000 credit (D-GTM8-7)', () => {
    expect(TEASER_CREDIT_LINE).toBe(
      'The first 20 get the $2,000 Simple Review free, plus one $2,000 credit toward Watch or Annual Review if booked within 90 days.',
    );
  });
  it('no page restates the free offer or the credit in its own words', () => {
    for (const p of ['page.tsx', 'pricing/page.tsx', 'rias/page.tsx', 'rias/pricing/page.tsx', 'rias/compliance/page.tsx', 'rias/edge-site/page.tsx']) {
      const src = readFileSync(join(process.cwd(), 'app', p), 'utf8');
      expect(src, p).toMatch(/TEASER_CREDIT_LINE/);
      expect(src, p).not.toMatch(/first 20 clients|fee is\s+credited|credited toward/);
    }
  });
  it('no new offer shows a founding rate', () => {
    for (const r of ria) expect(foundingLine(r)).toBeNull();
  });
});

describe('front door: one form, three steps (GTM8.B.1)', () => {
  it('each step travels as an allowed tag on the message', () => {
    for (const t of ['sor-download', 'application', 'audit-request', 'bank-waitlist']) expect(REQUEST_TAGS.has(t)).toBe(true);
    expect(taggedMessage('application', 'AUM band: 1b-5b')).toBe('[application] AUM band: 1b-5b');
    expect(taggedMessage('forged', 'x')).toBe('x');
  });
  it('routes $1B+ advisers to the review request, smaller ones to the smaller offers, BD and banks to the list', () => {
    expect(nextAfterApplication('ria', '1b-5b', 'happy')).toBe('audit');
    expect(nextAfterApplication('ria', '5b-plus', '')).toBe('audit');
    expect(nextAfterApplication('ria', '100m-1b', 'unhappy')).toBe('smaller');
    expect(nextAfterApplication('bd', '5b-plus', '')).toBe('list');
    expect(nextAfterApplication('bank', '', '')).toBe('list');
  });
});
