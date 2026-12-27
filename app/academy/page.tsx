import type { Metadata } from 'next';
import Link from 'next/link';
import { Btn, Row } from '@/app/looks/parts';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';
import PricingTable from '@/app/components/PricingTable';
import { getPricing } from '@/app/lib/pricing-server';

/**
 * /academy -- the Academy foundation class (GTM8.B.3, GO d65c13b3, door 3; first built in
 * GTM8.B.1). Plan: GTM8.M.4. The curriculum is the eleven modules of D-RES2-44, which replaced
 * M.4's eight lessons; Lesson 1 is free to read at /academy/sample-lesson. The price comes from
 * the pricing read and is paid once (D-GTM8-6). Left out on purpose:
 *  - the competitor price comparison (D-GTM7-40 sends its wording to the attorney first);
 *  - refunds and how long access lasts, which no ruling covers;
 *  - who built the class: the site names nobody (D-TW-10);
 *  - any checkout: the site takes no payment until terms and privacy are approved.
 * Only the sample lesson is written, and the page says so.
 */
export const metadata: Metadata = {
  title: 'Academy: AI in Regulated Industries, a foundation class',
  description:
    'A self-paced online class for compliance officers, principals and analysts: give AI the context it needs, check what it gives you, and keep a record of how you did it.',
  alternates: { canonical: '/academy' },
};

const modules = [
  { title: 'Give AI the context it needs', body: 'Write the task as if for a new colleague who cannot ask you anything.' },
  { title: 'Check the answer', body: 'The chat that wrote a draft never signs it off.' },
  { title: 'Long work and memory', body: 'Keep the facts outside the chat, and end each stage with a written handoff.' },
  { title: 'Read the source itself', body: 'Open the rule or the filing today, before you repeat what it says.' },
  { title: 'Numbers carry their scope', body: 'Ask “out of what, when, and filtered how?” before you use a number.' },
  { title: 'Build on what exists', body: 'Look for what you already have before you make something new.' },
  { title: 'Turn a repeated mistake into a check', body: 'If it happens twice, a reminder is not enough.' },
  { title: 'Measure every change', body: 'Say what you expect a change to do before you make it.' },
  { title: 'Start simple, then count the cost', body: 'Try the plain method first, and know what each task uses.' },
  { title: 'Put limits on AI that runs alone', body: 'Give it a budget, a stop rule, and no access it does not need.' },
  { title: 'Records, and what regulators expect', body: 'Keep what the AI produced and how you used it.' },
];

export default async function AcademyPage() {
  const pricing = await getPricing();
  const rows = pricing.rows.filter((r) => r.sku_code === 'academy-ria-foundation');
  return (
    <>
      <PageIntro
        actions={<Row><Btn href="/academy/sample-lesson">Read Lesson 1</Btn><Btn quiet href="#apply">Tell me when it opens</Btn></Row>}
        pic="brief"
        eyebrow="Academy"
        title="AI in Regulated Industries: the foundation class"
        lede="For a compliance officer, principal or analyst at an adviser or broker-dealer. Learn to use AI on compliance work, check what it gives you, and keep a record of how you did it."
      />

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            Read the first lesson now
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            It starts with a peanut butter and jelly sandwich, and ends with a one-page brief you
            can use on your next task. It is free, and there is nothing to fill in.
          </p>
          <Link
            href="/academy/sample-lesson"
            className="mt-5 inline-block rounded-lg bg-bf-navy px-6 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            Read Lesson 1
          </Link>
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            Eleven modules, each built around one habit
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            Every module opens with the problem as outside experts describe it, shows what happened
            when we ran into it in our own work, and gives you an exercise.
          </p>
          <ol className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {modules.map((m, i) => (
              <li key={m.title} className="border-t border-gray-300 pt-4">
                <h3 className="text-base font-medium text-bf-navy-deep">
                  {i + 1}. {m.title}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-gray-600">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            What it costs
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
            One price for the foundation class, paid once.
          </p>
          <div className="mt-6">
            <PricingTable rows={rows} lane="ria" bound={pricing.bound && rows.length > 0} />
          </div>
        </div>
      </section>

      <section className="bg-bf-slate px-6 py-14">
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-gray-700">
          <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
            Questions
          </h2>
          <p>
            <strong>Can I start today?</strong> You can read Lesson 1 today. The other lessons are
            still being written, so the class is not open yet. Leave your details and we will email
            you when it is.
          </p>
          <p>
            <strong>How is it taught?</strong> Online and at your own pace, in written lessons with
            exercises and downloads. There is no video and no live session.
          </p>
          <p>
            <strong>Does it carry continuing-education credit?</strong> No.
          </p>
          <p>
            <strong>Will it tell me whether my firm is compliant?</strong> No. The class teaches a
            way of working. It says nothing about your firm, and it is not legal or compliance
            advice. If you want your public website read, look at{' '}
            <Link href="/rias/compliance" className="text-bf-navy underline">
              Simple Review
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        offer="academy-ria-foundation"
        title="Tell me when the class opens"
        body="Leave your details and we will email you. This is not a purchase, and nothing is charged on this site."
        secondaryHref="/academy/sample-lesson"
        secondaryLabel="Read Lesson 1"
      />
    </>
  );
}
