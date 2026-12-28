import {
  type SkuRow,
  headlinePrice,
  foundingLine,
  unitLabel,
  yearlyTotal,
  ctaFor,
  rowsForLane,
  availabilityLabel,
  SKU_SCOPE,
  OFFER_PAGE,
  STARTS_AT_FOOTNOTE,
  PRICING_UNAVAILABLE_MESSAGE,
  TEASER_CREDIT_LINE,
  CLASS_REFUND_LINE,
} from '@/app/lib/pricing';
import OfferData from '@/app/components/OfferData';

/**
 * Renders the catalogue for one lane. Every number here came from
 * v_sku_catalog_public; this component has no price of its own and no default.
 * When `rows` is empty it says pricing is being updated rather than inventing
 * a figure.
 */
export default function PricingTable({
  rows,
  lane,
  bound,
}: {
  rows: SkuRow[];
  lane: 'ria' | 'bank' | 'bd';
  bound: boolean;
}) {
  const laneRows = bound ? rowsForLane(rows, lane) : [];

  if (!bound || laneRows.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-bf-slate p-8 text-center">
        <p className="text-base text-gray-700">{PRICING_UNAVAILABLE_MESSAGE}</p>
        <a
          href="/apply"
          className="mt-4 inline-block rounded-lg bg-bf-navy px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          Request a walkthrough
        </a>
      </div>
    );
  }

  const showFootnote = laneRows.some((r) => r.display_rule === 'starts_at');

  return (
    <div>
      <OfferData rows={laneRows} />
      <div className="grid gap-4 md:grid-cols-2">
        {laneRows.filter((r, i) => r.lane !== 'ria' || laneRows.findIndex((x) => x.sku_code === r.sku_code) === i).map((row) => {
          // GTM9.D.1: an adviser offer with sizes is one card, with every size inside it.
          const sizes = row.lane === 'ria' ? laneRows.filter((x) => x.sku_code === row.sku_code) : [row];
          const lead = row.sku_code === 'forge-ria-annual-review' || (row.lane === 'ria' && laneRows.every((x) => x.sku_code === row.sku_code));
          const cta = row.lane === 'ria' ? { ...ctaFor(row.site_status), label: `Apply for ${row.product_name}` } : ctaFor(row.site_status);
          const founding = foundingLine(row);
          // Not for sale yet (WEB2.A.1): no unit line, and the bank waitlist is the
          // tagged form on the bank pages rather than an email.
          const availability = availabilityLabel(row);
          const scope = SKU_SCOPE[row.sku_code];
          // GTM8.B.1: every adviser card leads to the one application form, not an email
          // draft, so the request leaves a record that can be counted.
          // GTM8.B.3: the class is not open, so its card leads to its own "tell me when" form.
          const isClass = row.family === 'academy';
          const href = row.lane === 'bank' ? '/banks#waitlist' : isClass ? '/academy#apply' : `/apply?offer=${encodeURIComponent(row.sku_code)}`;
          const unit = unitLabel(row.billing_unit);
          return (
            <div
              key={`${row.sku_code}-${row.tier_key ?? 'base'}`}
              className={`price-card${lead ? ' is-lead' : ''} flex flex-col rounded-xl border border-gray-200 bg-white p-6`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className="text-lg text-bf-navy-deep"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {row.product_name}
                </h3>
              </div>

              {sizes.length === 1 && row.tier_label && (
                <p className="mt-1 text-sm text-gray-500">{row.tier_label}</p>
              )}

              {scope && (
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{scope}</p>
              )}

              {sizes.length > 1 ? (
                <dl className="sizes">{sizes.map((x) => <div key={x.tier_key}><dt>{x.tier_label}</dt><dd>{headlinePrice(x)}{yearlyTotal(x) && <>{' '}<span className="per">a month. Paid yearly, up front: {yearlyTotal(x)}</span></>}</dd></div>)}</dl>
              ) : (
                <>
              <p className="mt-4 text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
                {headlinePrice(row)}
              </p>
              {!availability && unit && (
                <p className="text-sm text-gray-500">{unit}</p>
              )}
                </>
              )}

              {row.sku_code === 'forge-ria-simple-review' && (
                <p className="mt-2 text-xs leading-relaxed text-gray-500">{TEASER_CREDIT_LINE}</p>
              )}

              {founding && (
                <p className="mt-2 text-xs leading-relaxed text-gray-500">{founding}</p>
              )}

              {/* Not on the offer's own page, where its card is the only one. */}
              {laneRows.length > 1 && OFFER_PAGE[row.sku_code] && (
                <a href={OFFER_PAGE[row.sku_code]} className="mt-3 text-sm text-bf-navy underline">
                  What {row.product_name} includes
                </a>
              )}

              {isClass && (
                <p className="mt-4 text-sm leading-relaxed font-medium text-bf-navy-deep">{CLASS_REFUND_LINE}</p>
              )}

              <a
                href={href}
                className="mt-5 inline-block rounded-lg bg-bf-navy px-4 py-2 text-center text-sm font-medium text-white hover:opacity-90 transition-opacity"
              >
                {isClass ? 'Tell me when it opens' : cta.label}
              </a>
            </div>
          );
        })}
      </div>

      {showFootnote && (
        <p className="mt-4 text-xs text-gray-500">{STARTS_AT_FOOTNOTE}</p>
      )}
    </div>
  );
}
