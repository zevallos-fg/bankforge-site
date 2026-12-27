import type { Metadata } from 'next';
import Link from 'next/link';
import { WatchSheet } from '@/app/looks/Sheets';
import { Btn, Row } from '@/app/looks/parts';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';
import PricingTable from '@/app/components/PricingTable';
import { getPricing } from '@/app/lib/pricing-server';
import { PAID_CREDIT_LINE, TEASER_CREDIT_LINE } from '@/app/lib/pricing';

/**
 * /rias/watch -- the Watch offer (GTM8.B.2, GO 797f0e90, door 2). Contents follow the GTM8.M.3
 * plan: changes and measurements only, no opinion (D-RG4-25), and more for clients whose site
 * we run (D-GTM7-16, D-GTM7-17). The price comes from the pricing read, not this file. Not
 * stated because no ruling carries it: how many websites the price covers and when the year
 * starts. Preview only until Fernando walks through it.
 */
export const metadata: Metadata = {
  title: 'Watch: a monthly record of what changed on your adviser website',
  description:
    'Watch gives an investment adviser a monthly report of what changed on its website and in its Form ADV, whether AI assistants name the firm, and what could not be checked.',
  alternates: { canonical: '/rias/watch' },
};

const monthly = [
  { title: 'What changed', body: 'Wording that appeared, moved or went away on your website, and new answers in your Form ADV. Each line has a date and a source.' },
  { title: 'Links that matter', body: 'An alert when a Form CRS, BrokerCheck or privacy link appears on your homepage or disappears from it.' },
  { title: 'AI visibility', body: 'Whether AI assistants name your firm when someone looks for an adviser in your market, and how many answers we read.' },
  { title: 'What we could not check', body: 'Every address we watch is listed. If we could not read one this month, the report says so.' },
];

export default async function WatchPage() {
  const pricing = await getPricing();
  const rows = pricing.rows.filter((r) => r.sku_code === 'forge-ria-watch');
  return (
    <>
      <PageIntro
        actions={<Row><Btn href="#apply">Apply for Watch</Btn></Row>}
        art={<WatchSheet />}
        eyebrow="Investment advisers · Watch"
        title="Know what changed on your website last month"
        lede="Websites change in small ways that nobody writes down. Watch reads yours every month, compares it with the month before, and sends you a dated record. If nothing changed, it says that too."
      />

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What you get each month
          </h2>
          <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {monthly.map((m) => (
              <div key={m.title} className="border-t border-gray-200 pt-4">
                <h3 className="text-base font-medium text-bf-navy-deep">{m.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What it costs
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            One yearly price, paid up front.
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
            <strong>Does Watch tell me whether a page is compliant?</strong> No. It reports what
            changed and which area the change touches. It gives no opinion, and it is not your yearly
            compliance review. If you want observations for your compliance officer and counsel, look
            at{' '}
            <Link href="/rias/annual-review" className="text-bf-navy underline">
              Annual Review
            </Link>
            , which includes Watch.
          </p>
          <p>
            <strong>Will you change my website?</strong> Only if we run it. For{' '}
            <Link href="/rias/edge-site" className="text-bf-navy underline">
              Edge Site
            </Link>{' '}
            clients, Watch also covers a fresh check when rules or your filings change, page fixes
            that you approve, and the approval record. For every other site we report and you decide.
          </p>
          <p>
            <strong>Can you see pages behind a login?</strong> No. Watch reads what the public can read.
          </p>
        </div>
      </section>

      <CtaBand
        offer="forge-ria-watch"
        title="Apply for Watch"
        body="List every web address you want watched, and we will confirm the scope before anything is signed."
        secondaryHref="/rias/annual-review"
        secondaryLabel="Compare with Annual Review"
      />
    </>
  );
}
