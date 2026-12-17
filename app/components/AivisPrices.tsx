import Link from 'next/link';
import { type SkuRow, headlinePrice, rowsForLane, PRICING_UNAVAILABLE_MESSAGE } from '@/app/lib/pricing';

/**
 * The two AI visibility prices, said where the AI visibility pages promise a peer
 * comparison (GTM8.B.1, GO 8e1b2eb8; GTM8.M.1 found the pages promised peer comparison to
 * everyone while the lower price covers the firm only). Prices come from the pricing read
 * and this file holds none. No billing period is printed, because none is ruled.
 */
export default function AivisPrices({ rows, bound }: { rows: SkuRow[]; bound: boolean }) {
  const tiers = bound ? rowsForLane(rows, 'ria').filter((r) => r.sku_code === 'aivis-ria-firm') : [];
  const firm = tiers.find((r) => r.tier_key === 'firm');
  const peers = tiers.find((r) => r.tier_key === 'peers');
  return (
    <section className="bg-white px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-xl border border-gray-200 p-8">
        <h2 className="text-xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
          What AI visibility costs
        </h2>
        {firm && peers ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
                {headlinePrice(firm)}
              </p>
              <p className="text-sm text-gray-600">Your firm only. No peer comparison.</p>
            </div>
            <div>
              <p className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
                {headlinePrice(peers)}
              </p>
              <p className="text-sm text-gray-600">Your firm with peers in your metro area, described by market and never named.</p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-gray-600">{PRICING_UNAVAILABLE_MESSAGE}</p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-gray-500">
          The peer comparison described on this page comes with the higher price. We will
          confirm the billing period when you apply.{' '}
          <Link href="/rias/pricing" className="text-bf-navy underline">
            All adviser prices
          </Link>
        </p>
      </div>
    </section>
  );
}
