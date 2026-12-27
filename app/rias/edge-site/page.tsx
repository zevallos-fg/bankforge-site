import type { Metadata } from 'next';
import Link from 'next/link';
import { Btn, Row } from '@/app/looks/parts';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';
import PricingTable from '@/app/components/PricingTable';
import DoneFor from '@/app/components/DoneFor';
import { getPricing } from '@/app/lib/pricing-server';
import { TEASER_CREDIT_LINE } from '@/app/lib/pricing';

/**
 * /rias/edge-site -- the Edge Site offer (GTM8.B.1, GO 8e1b2eb8). Copy adapted from the
 * GTM8.M.5 draft (bank-audit-tool audit-output/2026-12/week-03/reports/gtm8-m5), with the
 * prices of D-GTM8-4 ($9,999 year one up to 15 core pages, $14,999 for 16 to 40). The
 * prices come from the pricing read, not this file. Left out of the M.5 draft because no
 * ruling carries it: the "then $6,000 a year for Watch" renewal line. The first-20 offer
 * and its one $2,000 credit are the ruled sentence (D-GTM8-7); its wording waits on the attorney.
 */
export const metadata: Metadata = {
  title: 'Edge Site: an adviser website with a record of who approved every page',
  description:
    'Edge Site rebuilds an investment adviser’s website from its own words and brand, reads each page against SEC Marketing Rule criteria before you see it, and keeps a dated approval record.',
  alternates: { canonical: '/rias/edge-site' },
};

const gets = [
  'Three designs based on your current brand. You choose one.',
  'Your existing copy, moved for you, with suggested changes marked line by line.',
  'Each page read against the SEC Marketing Rule criteria before you see it.',
  'Nothing published without your approval.',
  'A saved copy of your old site, made before we change anything.',
  'An approval record you can download at any time.',
];

export default async function EdgeSitePage() {
  const pricing = await getPricing();
  const edgeRows = pricing.rows.filter((r) => r.sku_code === 'edge-ria-site');
  return (
    <>
      <PageIntro
        actions={<Row><Btn href="#apply">Apply for Edge Site</Btn></Row>}
        eyebrow="Investment advisers · Edge Site"
        pic="edge"
        title="Your firm’s website, with a record of who approved every page"
        lede="We rebuild your site from your own words and brand. You approve every change before it goes live. You keep a dated record of each page: what it said, what was checked and who approved it."
      />

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What it costs
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Priced for the first year by the number of core pages, paid up front. Tell us
            your web address and we will count the pages and confirm which price applies.
          </p>
          <div className="mt-6">
            <PricingTable rows={edgeRows} lane="ria" bound={pricing.bound && edgeRows.length > 0} />
          </div>
          <DoneFor renewal={pricing.rows.find((r) => r.sku_code === 'forge-ria-annual-review')?.price_standard_usd} />
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What you get
          </h2>
          <ul className="mt-5 list-disc space-y-2 pl-6 text-base leading-relaxed text-gray-700">
            {gets.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <h2 className="mt-10 s-rule text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What we do not do
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            We do not decide whether your site complies with the law. That stays with your
            compliance officer and counsel. We do not promise search or AI rankings.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-gray-700">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            Questions
          </h2>
          <p><strong>Who owns the site?</strong> You do: the address, the words, the design files and the record.</p>
          <p><strong>Who approves the pages?</strong> The person your firm names, usually the chief compliance officer.</p>
          <p><strong>What if we have more than 40 core pages?</strong> Tell us your web address and we will count them and quote.</p>
          <p>
            <strong>Want a read of your current site first?</strong> A{' '}
            <Link href="/rias/compliance" className="text-bf-navy underline">
              Simple Review
            </Link>{' '}
            is a one-time reviewed read of your public website. {TEASER_CREDIT_LINE}
          </p>
        </div>
      </section>

      <CtaBand
        offer="edge-ria-site"
        title="Apply for an Edge Site"
        body="Tell us your web address and how you feel about your current website."
      />
    </>
  );
}
