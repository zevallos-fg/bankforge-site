import type { Metadata } from 'next';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';
import PricingTable from '@/app/components/PricingTable';
import { getPricing } from '@/app/lib/pricing-server';

/**
 * /academy -- the Academy foundation class (GTM8.B.1, GO 8e1b2eb8). Content from the
 * GTM8.M.4 plan (bank-audit-tool audit-output/2026-12/week-03/reports/gtm8-m4): working
 * title "AI in Regulated Industries", written lessons with no video. M.4's eight-lesson
 * list is NOT shown: D-RES2-44 (2026-12-17) replaced it with an eleven-module curriculum
 * whose first lesson is communication, so the page names no lesson until that settles. Price $299 from the pricing read (D-GTM7-39/-40); one-time or yearly is not
 * ruled, so no period is printed. Left out on purpose:
 *  - the competitor price comparison (D-GTM7-40 sends its wording to the attorney first);
 *  - continuing-education credit, which the class does not carry;
 *  - any checkout: the site takes no payment until terms and privacy are approved.
 * No lesson is written yet, and the page says so.
 */
export const metadata: Metadata = {
  title: 'Academy: AI in Regulated Industries, a foundation class',
  description:
    'A self-paced online class for compliance officers, principals and analysts: use AI on compliance work, check what it gives you, and show how you did it.',
  alternates: { canonical: '/academy' },
};


export default async function AcademyPage() {
  const pricing = await getPricing();
  const rows = pricing.rows.filter((r) => r.sku_code === 'academy-ria-foundation');
  return (
    <>
      <PageIntro
        eyebrow="Academy"
        title="AI in Regulated Industries: the foundation class"
        lede="For a compliance officer, principal or analyst at an adviser or broker-dealer. Use AI on compliance work, check what it gives you, and show how you did it."
      />

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            The class
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Written lessons with exercises and downloads, online and at your own pace,
            starting with how to give an AI tool the context it needs. Each lesson ends with
            something you can use: a finished document or a working setup. The lessons are
            being written now; apply and we will tell you when the class opens.
          </p>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-500">
            The class teaches a method. It contains no findings about your firm, and it does
            not carry continuing-education credit.
          </p>
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What it costs
          </h2>
          <div className="mt-6">
            <PricingTable rows={rows} lane="ria" bound={pricing.bound && rows.length > 0} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us you want a place"
        body="Choose the Academy class as the offer that interests you. Nothing is charged on this site."
      />
    </>
  );
}
