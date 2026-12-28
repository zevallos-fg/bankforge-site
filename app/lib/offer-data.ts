import { type SkuRow, SKU_SCOPE, OFFER_PAGE, formatUsd } from './pricing';
import { SITE_URL, absoluteUrl } from './site';

/** What a buyer pays at the start: a monthly price that is paid yearly costs twelve months (D-WEB3-1). */
export const amountDue = (r: SkuRow): number | null =>
  r.price_standard_usd == null ? null : r.billing_unit === 'month_paid_yearly' ? r.price_standard_usd * 12 : r.price_standard_usd;

/** PURE. Service data with the same prices the page prints. A row with no public price gives nothing (WEB3.S.1). */
export function offerData(rows: SkuRow[]) {
  const priced = rows.filter((r) => amountDue(r) != null && r.display_rule !== 'by_quote');
  return [...new Set(priced.map((r) => r.sku_code))].map((sku) => {
    const tiers = priced.filter((r) => r.sku_code === sku);
    const page = OFFER_PAGE[sku];
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: tiers[0].product_name,
      ...(SKU_SCOPE[sku] ? { description: SKU_SCOPE[sku] } : {}),
      ...(page ? { url: absoluteUrl(page) } : {}),
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'United States',
      offers: tiers.map((r) => ({
        '@type': 'Offer',
        ...(r.tier_label ? { name: r.tier_label } : {}),
        price: amountDue(r),
        priceCurrency: 'USD',
        ...(r.billing_unit === 'month_paid_yearly' ? { description: `${formatUsd(r.price_standard_usd!)} a month, paid yearly, up front` } : {}),
        ...(r.family === 'academy' ? { description: 'Not open yet. Lesson 1 is free to read.' } : {}),
      })),
    };
  });
}
