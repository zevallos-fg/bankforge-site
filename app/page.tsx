import Link from 'next/link';
import type { Metadata } from 'next';
import { MEASURED, ANSWER_ENGINES, BRAND_NAME } from './lib/site';
import PricingTable from './components/PricingTable';
import { CtaBand } from './components/PageIntro';
import { getPricing } from './lib/pricing-server';
import { TEASER_CREDIT_LINE } from './lib/pricing';

export const metadata: Metadata = {
  title: `${BRAND_NAME} — see your public presence the way an examiner does`,
  description:
    'Tiqsi reviews the public websites of investment advisers, banks and credit unions against regulatory criteria, and measures how those firms appear in AI search.',
  alternates: { canonical: '/' },
};

const audiences = [
  {
    href: '/rias',
    eyebrow: 'Investment advisers',
    title: 'SEC Marketing Rule, read off your own website',
    body: 'Testimonial and endorsement disclosure, third-party ratings, performance advertising and Regulation S-P notice access — each finding carries the rule it comes from.',
  },
  {
    href: '/banks',
    eyebrow: 'Banks and credit unions',
    title: 'The disclosures an examiner opens a browser to check',
    body: 'Deposit rate advertising — Regulation DD for banks, the NCUA rule at 12 CFR part 707 for credit unions — plus Regulation Z triggering terms, Equal Housing Lender presence, UDAAP language and FFIEC non-deposit disclaimers.',
  },
];

const how = [
  {
    step: '01',
    title: 'We read what the public reads',
    body: 'Only public pages. No login, no agent on your network, and nothing asked of your IT team.',
  },
  {
    step: '02',
    title: 'Every finding carries its citation',
    body: 'Each item is graded High, Medium or Low and names the regulation behind it, so your compliance counsel can act on it or set it aside on the merits.',
  },
  {
    step: '03',
    title: 'A person reviews it before you see it',
    body: 'Findings are reviewed before delivery. We flag items for counsel; we do not conclude that a violation has occurred.',
  },
];

export default async function HomePage() {
  // GTM8.B.1 (GO 8e1b2eb8): the six adviser offers, from the same price read as /pricing.
  const pricing = await getPricing();
  return (
    <>
      {/* Hero */}
      <section className="bg-bf-navy-deep px-6 py-24 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">
            Compliance and AI visibility for regulated firms
          </p>
          <h1
            className="mt-5 text-4xl leading-tight md:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            See your public presence the way an examiner does.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
            Your website is the part of your firm a regulator can read without asking
            permission — and increasingly it is also what an AI assistant reads when
            someone asks for a firm like yours. Tiqsi looks at both, and shows you
            what each one finds.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="rounded-lg bg-white px-5 py-3 text-sm font-medium text-bf-navy-deep hover:bg-gray-100 transition-colors"
            >
              See pricing
            </Link>
            <Link
              href="/rias"
              className="rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              For investment advisers
            </Link>
          </div>
        </div>
      </section>

      {/* Measured scope */}
      <section className="border-b border-gray-200 bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-sm uppercase tracking-[0.15em] text-gray-500">
            What we measure against
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            <Stat
              value={MEASURED.rias.toLocaleString('en-US')}
              label={`SEC-registered investment advisers tracked, ${MEASURED.riasReadOn}`}
            />
            <Stat
              value={MEASURED.banks.toLocaleString('en-US')}
              label={`FDIC-insured banks with a recorded asset tier, ${MEASURED.readOn}`}
            />
            <Stat
              value={MEASURED.creditUnions.toLocaleString('en-US')}
              label={`NCUA-supervised credit unions tracked, ${MEASURED.readOn}`}
            />
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-500">
            Those counts are what your results are compared against. A finding on its
            own is an opinion; a finding next to how your peer set handles the same
            thing is a priority.
          </p>
        </div>
      </section>

      {/* Audiences */}
      <section className="bg-bf-slate px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="text-2xl text-bf-navy-deep"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Two regulatory worlds, one method
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {audiences.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="group block rounded-xl border border-gray-200 bg-white p-7 transition-colors hover:border-bf-navy"
              >
                <p className="text-xs uppercase tracking-[0.15em] text-bf-navy">
                  {a.eyebrow}
                </p>
                <h3
                  className="mt-3 text-xl text-bf-navy-deep"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{a.body}</p>
                <span className="mt-5 inline-block text-sm font-medium text-bf-navy group-hover:underline">
                  Read more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI visibility */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="text-2xl text-bf-navy-deep"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            When someone asks an AI assistant for a firm like yours
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-600">
            We put the questions your prospects actually ask to{' '}
            {ANSWER_ENGINES.join(', ')} and record what comes back — whether you are
            named, and which firms are named instead. We show what differs between
            your site and theirs; no one can see why an engine chose one firm over another. Results are read against a peer set: advisers against peers in
            their metro area, banks and credit unions within their asset tier and state.
            Peers are described by market and never named.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            {MEASURED.aiVisibilityQueriesThisMonth.toLocaleString('en-US')} such
            questions were put to those three engines since 1 {MEASURED.readOn}.
          </p>
          <p className="mt-6 text-sm text-gray-500">
            We report what the engines returned on the dates we asked. Answers move,
            and a measurement is a reading rather than a promise.
          </p>
          <p className="mt-6 text-base">
            <Link href="/ai-visibility" className="text-bf-navy underline">
              What is AI visibility for financial institutions?
            </Link>
          </p>
        </div>
      </section>

      {/* The six offers (GTM8.B.1) */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="text-2xl text-bf-navy-deep"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Six ways to work with us, for investment advisers
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-600">
            Start with a Simple Review. {TEASER_CREDIT_LINE} Keep watch with
            Watch or Annual Review, rebuild your site with Edge Site, train your compliance staff to use AI with
            the Academy class, or take only the AI visibility read.
          </p>
          <div className="mt-8">
            <PricingTable rows={pricing.rows} lane="ria" bound={pricing.bound} />
          </div>
          <p className="mt-6 text-sm">
            <Link href="/rias" className="text-bf-navy underline">
              Which one is for you
            </Link>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-bf-slate px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="text-2xl text-bf-navy-deep"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            How a review works
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {how.map((h) => (
              <div key={h.step} className="rounded-xl border border-gray-200 bg-white p-6">
                <span className="text-xs font-medium tracking-[0.2em] text-bf-navy">
                  {h.step}
                </span>
                <h3 className="mt-3 text-base font-medium text-bf-navy-deep">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA: the application form itself, not an email draft (GTM8.B.1) */}
      <CtaBand
        title="Walk through it with us"
        body="Apply, and we will take your site, show you what the review surfaces, and you can decide whether it is worth acting on."
      />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p
        className="text-3xl text-bf-navy-deep"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {value}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-500">{label}</p>
    </div>
  );
}
