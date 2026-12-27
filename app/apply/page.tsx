import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';

/**
 * /apply -- step 2 of the one front-door form (GTM8.B.1, GO 8e1b2eb8, D-GTM8-5; designed
 * in GTM8.M.1). Every "Request" button on the site lands here, with ?offer=<sku> when the
 * reader clicked on a priced offer, which preselects it. A qualifying application opens
 * step 3, the review request, in place.
 *
 * Writes through /api/demo-request -> public.submit_walkthrough_request, signature and
 * grants unchanged. Preview only until Fernando walks through it.
 */
export const metadata: Metadata = {
  title: 'Apply for a review',
  description:
    'Apply to work with Tiqsi: a short form about your firm and your website. We check your answers against your public filings and reply by email.',
  alternates: { canonical: '/apply' },
};

export default function ApplyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Investment advisers · Apply"
        title="Apply for a review"
        lede="Tell us about your firm and its website. We reply by email with the offer that fits."
      />

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-3xl">
          <ol className="grid gap-3 text-sm leading-relaxed text-gray-600 md:grid-cols-3">
            <li className="rounded-lg border border-gray-200 p-4">
              <span className="block font-medium text-bf-navy-deep">1. Apply</span>
              Tell us about your firm and what prompted this.
            </li>
            <li className="rounded-lg border border-gray-200 p-4">
              <span className="block font-medium text-bf-navy-deep">2. We check and reply</span>
              We compare your answers with your public filings and tell you which offer fits.
            </li>
            <li className="rounded-lg border border-gray-200 p-4">
              <span className="block font-medium text-bf-navy-deep">3. Request the review</span>
              You say which sites to review and who signs. Nothing is delivered before the
              agreement is signed.
            </li>
          </ol>
        </div>
      </section>

      <CtaBand title="Your application" body="We check your answers against your public filings and reply by email." secondaryHref="/rias/pricing" secondaryLabel="See the six offers and their prices" />
      <section className="s-banks"><div className="wrap"><p>A bank, credit union or broker-dealer? <Link href="/banks#waitlist">Join the waitlist</Link> and we will write when reviews open.</p></div></section>
    </>
  );
}
