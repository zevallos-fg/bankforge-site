import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro, CtaBand } from '@/app/components/PageIntro';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Notes on website compliance and AI search visibility for regulated financial institutions.',
  alternates: { canonical: '/insights' },
};

// GTM8.B.1 (GO 8e1b2eb8): State of RIA joins the list. It is still a draft and hidden
// from search; publishing it is Fernando's click. The page is not in production, so its card is not either (WEB3.S.1).
const posts = [
  ...(process.env.VERCEL_ENV === 'production' ? [] : [{
    href: '/state-of-ria-2026',
    title: 'State of RIA 2026',
    blurb:
      'Coming: what we are finding as we read the public websites of SEC-registered advisers, and how AI assistants describe them. Leave your details on the report page and we will send it when it is published.',
  }]),
  {
    href: '/insights/bank-ai-score',
    title: 'Why a bank’s AI visibility score comes back low',
    blurb:
      'Four things to check on the site: text an assistant can read, structured data, crawler rules, and pages that answer a customer’s question.',
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Insights"
        title="Notes from the reviews."
        lede="Short pieces on what we keep finding on public websites, and on how AI assistants read them."
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <ul className="space-y-6">
            {posts.map((p) => (
              <li key={p.href} className="border-b border-gray-200 pb-6 last:border-0">
                <Link href={p.href} className="group block">
                  <h2
                    className="text-xl text-bf-navy-deep group-hover:underline"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.blurb}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Want the same view of your own firm?"
        body="Tell us about your firm. We confirm the scope and send an agreement, and then we read."
      />
    </>
  );
}
