import type { SkuRow } from '@/app/lib/pricing';
import { offerData } from '@/app/lib/offer-data';

/** The offer data for search engines, from the same rows the page prints. It shows nothing. */
export default function OfferData({ rows }: { rows: SkuRow[] }) {
  const data = offerData(rows);
  if (data.length === 0) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
