import Link from 'next/link';
import OfferData from '@/app/components/OfferData';
import { type SkuRow, headlinePrice, yearlyTotal, rowsForLane, PRICING_UNAVAILABLE_MESSAGE } from '@/app/lib/pricing';

/**
 * The two AI visibility prices, said where the AI visibility pages promise a peer
 * comparison (GTM8.B.1, GO 8e1b2eb8; GTM8.M.1 found the pages promised peer comparison to
 * everyone while the lower price covers the firm only). Prices come from the pricing read
 * and this file holds none. A month, paid yearly up front (D-WEB3-1).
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
        <OfferData rows={tiers} />
        {firm && peers ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
                {headlinePrice(firm)} <span>a month</span>
              </p>
              <p className="text-sm text-gray-600">Your firm only, up to 25 questions a day. Paid yearly, up front: {yearlyTotal(firm)}.</p>
            </div>
            <div>
              <p className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
                {headlinePrice(peers)} <span>a month</span>
              </p>
              <p className="text-sm text-gray-600">Your firm with peer comparison, up to 40 questions a day. Peers are described by market and never named. Paid yearly, up front: {yearlyTotal(peers)}.</p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-gray-600">{PRICING_UNAVAILABLE_MESSAGE}</p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-gray-500">
          The peer comparison described on this page comes with the higher price.{' '}
          <Link href="/rias/pricing" className="text-bf-navy underline">
            All adviser prices
          </Link>
        </p>
      </div>
    </section>
  );
}
