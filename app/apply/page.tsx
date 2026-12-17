import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/app/components/PageIntro';
import WalkthroughForm from '@/app/components/WalkthroughForm';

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
    'Apply to work with Tiqsi: eight short questions about your firm and your website. We check your answers against your public filings before we call.',
  alternates: { canonical: '/apply' },
};

export default function ApplyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Investment advisers · Apply"
        title="Apply for a review"
        lede="Eight short questions. We read your answers beside your firm’s public filings before we call, so the first conversation is about your website."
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

      <section className="bg-bf-slate px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <WalkthroughForm step="application" lane="ria" id="apply" />
          <p className="mt-6 text-sm text-gray-600">
            Want to see the prices first?{' '}
            <Link href="/rias/pricing" className="text-bf-navy underline">
              All six adviser offers and their prices
            </Link>
            . A bank, credit union or broker-dealer?{' '}
            <Link href="/banks" className="text-bf-navy underline">
              Join the sign-up list on the bank pages
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
