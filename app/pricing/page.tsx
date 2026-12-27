import type { Metadata } from 'next';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';
import PricingTabs from '@/app/components/PricingTabs';
import DoneFor from '@/app/components/DoneFor';
import { getPricing } from '@/app/lib/pricing-server';
import { TEASER_CREDIT_LINE } from '@/app/lib/pricing';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'What a Tiqsi compliance review and AI visibility engagement costs, for investment advisers and for banks and credit unions.',
  alternates: { canonical: '/pricing' },
};

/**
 * Prices come from public.v_sku_catalog_public and from nowhere else. If that
 * read fails, the tables say pricing is being updated — they never fall back to
 * a remembered figure.
 */
export default async function PricingPage() {
  const pricing = await getPricing();

  if (!pricing.bound) {
    console.warn(
      `[pricing-page] WARNING: rendering the unavailable message. reason=${pricing.reason ?? 'unknown'}`,
    );
  }

  return (
    <>
      <PageIntro
        eyebrow="Pricing"
        title="What it costs, written down."
        lede={`Six offers for investment advisers. ${TEASER_CREDIT_LINE} Broker-dealer and bank reviews come later.`}
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <PricingTabs rows={pricing.rows} bound={pricing.bound} after={<DoneFor renewal={pricing.rows.find((r) => r.sku_code === 'forge-ria-annual-review')?.price_standard_usd} />} />

          <p className="mt-8 text-sm leading-relaxed text-gray-500">
            There is no signup and no payment on this site. Every option starts with a
            conversation, so we can tell you whether it is worth doing before you buy
            anything.
          </p>
        </div>
      </section>

      <CtaBand
        title="Not sure which one fits?"
        body="Apply once, and we will point you at the right one — including if that is none of them."
        subject="Pricing question"
      />
    </>
  );
}
