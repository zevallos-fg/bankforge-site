import { describe, it, expect } from 'vitest';
import { applyRiaOffer, headlinePrice, foundingLine, ctaFor, type SkuRow } from './pricing';
import { STAGED_GROUP1_ROWS, overlayStaged, stagedOfferAllowed } from './offer-staged';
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

  it('shows exactly Watch, Annual Review and Simple Review for advisers', () => {
    expect(ria.map((r) => r.sku_code).sort()).toEqual(
      ['forge-ria-annual-review', 'forge-ria-simple-review', 'forge-ria-watch'],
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
  it('staged rows never reach production', () => {
    expect(stagedOfferAllowed('production')).toBe(false);
    expect(stagedOfferAllowed('preview')).toBe(true);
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
