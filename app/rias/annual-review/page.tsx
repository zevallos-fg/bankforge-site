import type { Metadata } from 'next';
import Link from 'next/link';
import { ExamSheet } from '@/app/looks/Sheets';
import { Btn, Row } from '@/app/looks/parts';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';
import PricingTable from '@/app/components/PricingTable';
import { getPricing } from '@/app/lib/pricing-server';
import { PAID_CREDIT_LINE, TEASER_CREDIT_LINE } from '@/app/lib/pricing';

/**
 * /rias/annual-review -- the Annual Review offer (GTM8.B.2, GO 797f0e90, door 2). Contents
 * follow the GTM8.M.3 plan. The price comes from the pricing read, not this file. A done-for
 * Edge Site renews into this offer with a yearly refresh (D-GTM8-21). Not stated because no
 * ruling carries it: how many deliveries a year and in which months. The name and the
 * "supports, does not replace" line wait on the attorney. Preview only until Fernando walks it.
 */
export const metadata: Metadata = {
  title: 'Annual Review: your public record, read before an examiner reads it',
  description:
    'Annual Review reads an investment adviser’s website beside its Form ADV and Form CRS, lists observations for compliance counsel, and prepares an exam packet and a dated evidence record.',
  alternates: { canonical: '/rias/annual-review' },
};

const parts = [
  { title: 'The review', body: 'Your website read beside your Form ADV, brochure and Form CRS. Each observation quotes the page, quotes the filing and names the rule area for counsel.' },
  { title: 'Peers and precedent', body: 'Where your firm sits among similar advisers, and published SEC and FINRA actions on the same kind of issue. Where we hold none, we say so.' },
  { title: 'The exam packet', body: 'What an examiner would likely ask for, why it is likely for your firm, and what to have ready.' },
  { title: 'The evidence record', body: 'What we read and when, with a place for your compliance officer to answer each observation.' },
  { title: 'Watch', body: 'The monthly report of what changed on your website and in your Form ADV, and whether AI assistants name your firm.' },
];

export default async function AnnualReviewPage() {
  const pricing = await getPricing();
  const rows = pricing.rows.filter((r) => r.sku_code === 'forge-ria-annual-review');
  return (
    <>
      <PageIntro
        actions={<Row><Btn href="#apply">Apply for Annual Review</Btn></Row>}
        art={<ExamSheet />}
        eyebrow="Investment advisers · Annual Review"
        title="Read your public record before an examiner does"
        lede="Your website, your Form ADV and your Form CRS describe the same firm. Annual Review reads them side by side, shows your compliance officer where they differ, and prepares what an examiner would likely ask for."
      />

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What is inside
          </h2>
          <dl className="mt-6">
            {parts.map((p) => (
              <div key={p.title} className="grid gap-2 border-t border-gray-200 py-5 md:grid-cols-[14rem_1fr]">
                <dt className="text-base font-medium text-bf-navy-deep">{p.title}</dt>
                <dd className="text-base leading-relaxed text-gray-600">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What it costs
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            One yearly price, paid up front. It includes Watch.
          </p>
          <div className="mt-6">
            <PricingTable rows={rows} lane="ria" bound={pricing.bound && rows.length > 0} />
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-700">
            <strong>Starting with a Simple Review?</strong> {TEASER_CREDIT_LINE} {PAID_CREDIT_LINE}
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-gray-700">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            Questions
          </h2>
          <p>
            <strong>Does this replace our own yearly compliance review?</strong> No. It supports it. We
            read the public record only. We do not see your policies, your testing or your client files.
          </p>
          <p>
            <strong>Do you tell us whether we comply?</strong> No. We flag observations for compliance
            counsel to review. Whether a rule is met is for your compliance officer and counsel to decide.
          </p>
          <p>
            <strong>Who checks the observations?</strong> A person reads and approves each one before it
            reaches you, and every quote is matched to its source.
          </p>
          <p>
            <strong>We only want to know what changed.</strong> Then{' '}
            <Link href="/rias/watch" className="text-bf-navy underline">
              Watch
            </Link>{' '}
            on its own is the better fit.
          </p>
          <p>
            <strong>What if you built our website for us?</strong> A done-for Edge Site renews into Annual
            Review, which then also includes a yearly refresh of the site.
          </p>
        </div>
      </section>

      <CtaBand
        offer="forge-ria-annual-review"
        title="Apply for Annual Review"
        body="Tell us if an exam is coming up, and we will confirm the scope before anything is signed."
        secondaryHref="/rias/watch"
        secondaryLabel="Compare with Watch"
      />
    </>
  );
}
