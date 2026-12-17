import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/app/components/PageIntro';
import PricingTable from '@/app/components/PricingTable';
import FaqBlock, { type FaqItem } from '@/app/components/FaqBlock';
import WalkthroughForm from '@/app/components/WalkthroughForm';
import { rowsForLane } from '@/app/lib/pricing';
import { getPricing } from '@/app/lib/pricing-server';

/**
 * MONEY PAGE 2 (D-TW-13) — buyer prompt: "How much does an RIA marketing
 * compliance review cost". New route.
 *
 * Every figure on this page comes from `public.v_sku_catalog_public` through
 * app/lib/pricing.ts. There is no price literal in this file, and none may be
 * added: the whole point of that module is that the site has exactly one place
 * where it learns what anything costs.
 *
 * It prints NO expiry date for the founding rate. Two contradictory expiries on
 * the old site — one of which had already lapsed while still being advertised —
 * are why the pricing reader exists (TD-SITE-FOUNDING-RATE-EXPIRY-CONTRADICTS-
 * AND-HAS-LAPSED, 0a63cda0). An expiry is a commercial term for a conversation,
 * not for cached HTML.
 *
 * This is also the one page that mounts the walkthrough form, so the intake path
 * rewritten in S2 is reachable by a person rather than only by a POST.
 */

export const metadata: Metadata = {
  title: 'How much does an RIA marketing compliance review cost',
  description:
    'What Tiqsi charges a registered investment adviser: Simple Review, Watch, Annual Review, Edge Site, the Academy foundation class and AI visibility, each with its price.',
  alternates: { canonical: '/rias/pricing' },
};

/*
 * GTM5.WB.1 (D-GTM5-76 3f1410c0; D-GTM6-2 9835030a): the adviser offer is Group 1.
 * Every figure still comes from the server-side price read; this file has no price
 * literal. Copy checked against the RIA compliance gate (HR 9).
 */
const faqs: readonly FaqItem[] = [
  {
    q: 'How much does an RIA marketing compliance review cost?',
    a: 'There are six ways to work with us, each shown above with its price. Simple Review is a one-time reviewed read of your website. Watch is an annual subscription that keeps an eye on your public website and on how AI assistants describe your firm. Annual Review includes Watch and adds a reviewed read of your public communications against the SEC Marketing Rule. Edge Site is a rebuilt website, checked before it goes live. The Academy foundation class teaches compliance staff to use AI on their work and check what it gives them. AI visibility is a read of how AI assistants describe your firm, with or without peer comparison.',
  },
  {
    q: 'Is there a smaller way to start?',
    a: 'Yes. Simple Review is a one-time engagement. It is free for our first 20 clients, and its fee is credited toward Watch or Annual Review if you book either within 90 days. The Academy class and AI visibility are smaller still. If none of the six fits what you need, say so and we will tell you, including if the answer is that you do not need us yet.',
  },
  {
    q: 'Do I pay on the website?',
    a: 'No. There is no signup and no payment on this site. Every engagement starts with a short application, so we can show you what the work looks at on your own site before you decide anything.',
  },
  {
    q: 'How are Watch and Annual Review billed?',
    a: 'Both are annual and paid up front. Simple Review is a one-time fee. Edge Site is priced for its first year by the number of core pages. We will confirm the billing period for the Academy class and AI visibility when you apply.',
  },
  {
    q: 'What is included in the written report?',
    a: 'Items graded High, Medium or Low, each naming the page and element it was found on and the paragraph of the rule it relates to. A person reads the findings before they reach you. We flag items for review by your compliance staff and counsel; we draw no conclusions about them.',
  },
];

export default async function RiaPricingPage() {
  const pricing = await getPricing();

  if (!pricing.bound) {
    console.warn(
      `[rias-pricing] WARNING: rendering the unavailable message. reason=${
        pricing.reason ?? 'unknown'
      }`,
    );
  }

  const riaRows = rowsForLane(pricing.rows, 'ria');

  return (
    <>
      <PageIntro
        eyebrow="Investment advisers · Pricing"
        title="How much does an RIA marketing compliance review cost?"
        lede="Six ways to work with us, each with its price. Apply once and we will tell you which one fits."
      />

      {/* ANSWER FIRST */}
      <section className="bg-white px-6 pt-14 pb-6">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-gray-700">
            Six ways to work with us, each listed below with its price. Simple Review is
            a one-time reviewed read of your website, free for our first 20 clients, and its
            fee is credited toward Watch or Annual Review if you book either within 90
            days. Watch is an annual subscription that keeps an eye on your public website
            and on how AI assistants describe your firm. Annual Review includes Watch and
            adds a reviewed read of your public communications against the SEC Marketing
            Rule, with a written report. Edge Site, the Academy foundation class and AI
            visibility are for firms that want a new site, trained staff, or only the AI
            read. There is no signup and no payment on this site: every engagement starts
            with a short application.
          </p>
          {pricing.bound && (
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              {riaRows.length} adviser price rows are shown.
            </p>
          )}
        </div>
      </section>

      <section className="bg-white px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <PricingTable rows={pricing.rows} lane="ria" bound={pricing.bound} />

          {/* Broker-dealers (WEB2.A.1): Broker-Dealer Simple, coming soon. */}
          <h2
            className="mt-12 text-xl text-bf-navy-deep"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            For broker-dealers
          </h2>
          <div className="mt-4">
            <PricingTable rows={pricing.rows} lane="bd" bound={pricing.bound} />
          </div>

          <p className="mt-10 border-t border-gray-200 pt-8 text-sm leading-relaxed text-gray-600">
            Annual Review and Watch are annual and paid up front. Simple Review is a
            one-time fee, credited toward Watch or Annual Review if you book either
            within 90 days. Findings are flagged for review by your compliance staff and
            counsel; they are not conclusions.
          </p>
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <WalkthroughForm
            step="application"
            lane="ria"
            id="apply"
            heading="Apply, and we will tell you which offer fits"
            body="Eight short questions. We reply with what a review would look at on your own site, and what it would cost."
          />
        </div>
      </section>

      <FaqBlock items={faqs} heading="Questions advisers ask about cost" />

      {/* CLOSING RESTATEMENT */}
      <section className="bg-white px-6 pb-14">
        <div className="mx-auto max-w-3xl border-t border-gray-200 pt-8">
          <p className="text-base leading-relaxed text-gray-700">
            In short: Watch and Annual Review are annual, Simple Review is one-time and
            credited toward Watch or Annual Review, Edge Site is priced for year one, and
            the current figures are in the rows above.
            Nothing is charged on this site.
          </p>
          <p className="mt-5 text-sm text-gray-600">
            Related:{' '}
            <Link href="/rias" className="text-bf-navy underline">
              everything for investment advisers
            </Link>
            {' · '}
            <Link href="/rias/compliance" className="text-bf-navy underline">
              what a Marketing Rule review covers
            </Link>
            {' · '}
            <Link href="/pricing" className="text-bf-navy underline">
              pricing for every lane
            </Link>
            {' · '}
            <Link href="/ai-visibility" className="text-bf-navy underline">
              what AI visibility is
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
