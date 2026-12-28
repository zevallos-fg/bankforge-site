import type { SkuRow } from './pricing';

/**
 * STAGED adviser offer rows. PREVIEW ONLY. Imported by pricing-server.ts and the
 * tests, never by a client component, so no number here reaches a client bundle.
 *
 * WHY THIS FILE EXISTS. The price registry (public.v_sku_catalog_public) carries none
 * of the six offers below, and writing a price into a table is not this site's call
 * (GTM8.B.1, GO 8e1b2eb8: "no real price written into a table"). So a preview reading
 * only the registry could not show the offer. These rows are used ONLY when:
 *   1. the deployment is not production (VERCEL_ENV !== 'production'), AND
 *   2. the registry itself was read, AND
 *   3. the registry does not yet carry that SKU (once it does, the registry wins).
 * Production never reads this file's numbers. Delete each row once the registry
 * carries it.
 *
 * THE SIX OFFERS AND THEIR RULINGS (newest ruling governs):
 *  - Simple Review  $2,000 one-time; free for the first 20, who also get one $2,000
 *    credit toward Watch or Annual Review if booked within 90 days (D-GTM8-7)
 *  - Watch          $6,000 a year (D-GTM5-76 3f1410c0)
 *  - Annual Review  $18,000 a year (D-GTM6-2 9835030a)
 *  - Edge Site      $9,999 year one up to 15 core pages; $14,999 for 16 to 40 (D-GTM8-4)
 *  - Academy        $299 foundation class (D-GTM7-39/-40), one-time (D-GTM8-6)
 *  - AI visibility  $229 one firm; $499 with peers, a month, paid yearly up front (D-WEB3-1 3f8594ea),
 *    25 and 40 questions a day on three engines (D-GTM8-6 09ad54fb)
 *
 * Founding prices are NULL on purpose: no founding discount is ruled for any of them.
 */
const row = (r: Partial<SkuRow> & Pick<SkuRow, 'sku_code' | 'family' | 'product_name' | 'billing_unit' | 'price_standard_usd' | 'display_order'>): SkuRow => ({
  lane: 'ria',
  slot: 0,
  tier_key: null,
  tier_label: null,
  price_founding_usd: null,
  display_rule: 'exact',
  site_status: 'book_walkthrough',
  effective_from: 'staged',
  ...r,
});

export const STAGED_OFFER_ROWS: readonly SkuRow[] = [
  row({ sku_code: 'forge-ria-simple-review', family: 'forge', slot: 7, product_name: 'Simple Review', billing_unit: 'one_time', price_standard_usd: 2000, display_order: 1 }),
  row({ sku_code: 'forge-ria-watch', family: 'forge', slot: 5, product_name: 'Watch', billing_unit: 'year', price_standard_usd: 6000, display_order: 2 }),
  row({ sku_code: 'forge-ria-annual-review', family: 'forge', slot: 6, product_name: 'Annual Review', billing_unit: 'year', price_standard_usd: 18000, display_order: 3 }),
  row({ sku_code: 'edge-ria-site', family: 'edge', product_name: 'Edge Site', tier_key: 'core-15', tier_label: 'Year one, up to 15 core pages', billing_unit: 'year_one', price_standard_usd: 9999, display_order: 4 }),
  row({ sku_code: 'edge-ria-site', family: 'edge', product_name: 'Edge Site', tier_key: 'core-40', tier_label: 'Year one, 16 to 40 core pages', billing_unit: 'year_one', price_standard_usd: 14999, display_order: 5 }),
  row({ sku_code: 'academy-ria-foundation', family: 'academy', product_name: 'Academy foundation class', billing_unit: 'one_time', price_standard_usd: 299, display_order: 6 }),
  row({ sku_code: 'aivis-ria-firm', family: 'aivis', product_name: 'AI visibility', tier_key: 'firm', tier_label: 'Your firm', billing_unit: 'month_paid_yearly', price_standard_usd: 229, display_order: 7 }),
  row({ sku_code: 'aivis-ria-firm', family: 'aivis', product_name: 'AI visibility', tier_key: 'peers', tier_label: 'Your firm with peer comparison', billing_unit: 'month_paid_yearly', price_standard_usd: 499, display_order: 8 }),
];

/**
 * Edge Site, Done-for (D-GTM8-21 99c4c409): one-time, up to 15 pages or 16 to 40, renewing into Annual Review.
 * Not a seventh offer: it is shown beside Edge Site only, so it stays out of STAGED_OFFER_ROWS.
 */
export const STAGED_DONE_FOR = [
  { pages: 'Up to 15 pages', usd: 14999 },
  { pages: '16 to 40 pages', usd: 19999 },
] as const;

/** Kept for the GTM5.WB.1 test and any older import: the first three rows. */
export const STAGED_GROUP1_ROWS: readonly SkuRow[] = STAGED_OFFER_ROWS.filter((r) => r.family === 'forge');

/** True when staged rows may be shown on this deployment. */
export function stagedOfferAllowed(vercelEnv: string | undefined): boolean {
  return vercelEnv !== 'production';
}

/** Add each staged row the registry does not already carry (by SKU and tier). */
export function overlayStaged(rows: SkuRow[]): SkuRow[] {
  const key = (r: SkuRow) => `${r.sku_code}|${r.tier_key ?? ''}`;
  const have = new Set(rows.map((r) => r.sku_code));
  const haveKey = new Set(rows.map(key));
  return [...rows, ...STAGED_OFFER_ROWS.filter((r) => !have.has(r.sku_code) && !haveKey.has(key(r)))];
}
