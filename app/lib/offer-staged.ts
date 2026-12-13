import type { SkuRow } from './pricing';

/**
 * STAGED Group 1 rows (GTM5.WB.1). PREVIEW ONLY. Imported by pricing-server.ts and
 * nothing else, so it never reaches a client bundle.
 *
 * WHY THIS FILE EXISTS. The Group 1 prices (D-GTM5-76 3f1410c0; Annual Review exact
 * per D-GTM6-2 9835030a) go into the price registry through a STAGED migration that
 * Fernando applies, not this leg. Until it is applied the registry has no Group 1
 * rows, so a preview reading only the registry could not show the offer at all.
 * These rows mirror that staged migration value for value, and are used ONLY when:
 *   1. the deployment is not production (VERCEL_ENV !== 'production'), AND
 *   2. the registry itself was read, AND
 *   3. the registry does not yet carry that SKU (once applied, the registry wins).
 * Production never reads this file's numbers. Delete this file once the migration is
 * applied and the registry carries all three SKUs.
 *
 * Founding prices are NULL on purpose: the founding discount amount is open.
 */
export const STAGED_GROUP1_ROWS: readonly SkuRow[] = [
  {
    sku_code: 'forge-ria-watch',
    family: 'forge',
    lane: 'ria',
    slot: 5,
    product_name: 'Watch',
    tier_key: null,
    tier_label: null,
    billing_unit: 'year',
    price_founding_usd: null,
    price_standard_usd: 6000,
    display_rule: 'exact',
    site_status: 'book_walkthrough',
    display_order: 1,
    effective_from: 'staged',
  },
  {
    sku_code: 'forge-ria-annual-review',
    family: 'forge',
    lane: 'ria',
    slot: 6,
    product_name: 'Annual Review',
    tier_key: null,
    tier_label: null,
    billing_unit: 'year',
    price_founding_usd: null,
    price_standard_usd: 18000,
    display_rule: 'exact',
    site_status: 'book_walkthrough',
    display_order: 2,
    effective_from: 'staged',
  },
  {
    sku_code: 'forge-ria-simple-review',
    family: 'forge',
    lane: 'ria',
    slot: 7,
    product_name: 'Simple Review',
    tier_key: null,
    tier_label: null,
    billing_unit: 'one_time',
    price_founding_usd: null,
    price_standard_usd: 2000,
    display_rule: 'exact',
    site_status: 'book_walkthrough',
    display_order: 3,
    effective_from: 'staged',
  },
];

/** True when staged rows may be shown on this deployment. */
export function stagedOfferAllowed(vercelEnv: string | undefined): boolean {
  return vercelEnv !== 'production';
}

/** Add each staged row the registry does not already carry. */
export function overlayStaged(rows: SkuRow[]): SkuRow[] {
  const have = new Set(rows.map((r) => r.sku_code));
  return [...rows, ...STAGED_GROUP1_ROWS.filter((r) => !have.has(r.sku_code))];
}
