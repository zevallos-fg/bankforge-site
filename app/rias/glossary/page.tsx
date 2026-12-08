import type { Metadata } from 'next';
import Link from 'next/link';
import { DraftBanner } from '@/app/components/DraftReport';
import FaqBlock from '@/app/components/FaqBlock';
import {
  GLOSSARY_FAQS,
  GLOSSARY_PATH,
  GLOSSARY_TERMS,
  GROUP_TITLES,
  breadcrumbJsonLd,
  definedTermSetJsonLd,
  type GlossaryGroup,
} from '@/app/lib/glossary';

/**
 * GTM5.WB.4 (GO a1bc5f12, D-GTM5-87): RIA marketing compliance and AI search
 * glossary. DRAFT: noindex, disallowed in robots.txt, out of the sitemap, and not
 * linked from any page. Fernando reviews it before it publishes.
 *
 * Slug, title and H1 are from the GTM5.WB.3 page map, page 9 (provisional
 * wording: no keyword data was bought). Every definition names its source, and
 * definitions not re-read against that source in this leg are listed in the leg
 * README as review items. EDUCATIONAL page: it reaches no conclusion about any
 * firm and carries the not-legal-advice line.
 */
export const metadata: Metadata = {
  title: 'RIA marketing compliance and AI search glossary (DRAFT)',
  description:
    'DRAFT. Plain-English definitions of SEC Marketing Rule, Form ADV and AI search terms for registered investment advisers, each with its source. Educational information, not legal advice.',
  alternates: { canonical: GLOSSARY_PATH },
  robots: { index: false, follow: false },
};

const GROUPS: GlossaryGroup[] = ['marketing-rule', 'filings-records', 'ai-search'];

export default function RiaGlossaryDraft() {
  return (
    <>
      <DraftBanner />
      <article className="mx-auto max-w-3xl px-6 py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
          <Link href="/" className="hover:underline">Home</Link>
          {' / '}
          <Link href="/rias" className="hover:underline">Investment advisers</Link>
          {' / '}
          <span>Glossary</span>
        </nav>

        <h1 className="mt-4 text-4xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
          Glossary
        </h1>

        {/* ANSWER FIRST */}
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          Plain-English definitions of the terms that come up when a registered
          investment adviser markets itself online: the SEC Marketing Rule
          (Rule 206(4)-1), the Form ADV filings that describe the firm, and the AI
          search engines that now answer buyers&rsquo; questions. Each definition names
          its source, so it can be checked against the rule or document itself.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-gray-500">
          Educational information, not legal advice.
        </p>

        <nav aria-label="Glossary sections" className="mt-8 flex flex-wrap gap-3 text-sm">
          {GROUPS.map((g) => (
            <a key={g} href={`#${g}`} className="rounded-full border border-gray-300 px-3 py-1 text-bf-navy-deep hover:bg-bf-slate">
              {GROUP_TITLES[g]}
            </a>
          ))}
        </nav>

        {GROUPS.map((g) => (
          <section key={g} id={g} className="mt-12">
            <h2 className="text-2xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
              {GROUP_TITLES[g]}
            </h2>
            <dl className="mt-4 divide-y divide-gray-200">
              {GLOSSARY_TERMS.filter((t) => t.group === g).map((t) => (
                <div key={t.slug} id={t.slug} className="scroll-mt-24 py-5">
                  <dt className="text-base font-medium text-bf-navy-deep">{t.term}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-gray-700">{t.definition}</dd>
                  <dd className="mt-2 text-sm text-gray-500">
                    Source:{' '}
                    <a href={t.source.url} className="underline" rel="noopener noreferrer">
                      {t.source.label}
                    </a>
                    {t.seeAlso ? (
                      <>
                        {' · '}See also:{' '}
                        <Link href={t.seeAlso.path} className="underline">
                          {t.seeAlso.label}
                        </Link>
                      </>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </article>

      <FaqBlock items={GLOSSARY_FAQS} heading="Questions advisers ask about these terms" />

      {/* CLOSING RESTATEMENT */}
      <section className="bg-white px-6 pb-14">
        <div className="mx-auto max-w-3xl border-t border-gray-200 pt-8">
          <p className="text-base leading-relaxed text-gray-700">
            In short: these are the words an adviser meets in the Marketing Rule, in its
            own Form ADV and in AI search, each defined in a sentence or two with its
            source beside it. Whether a rule applies to a particular page is a judgement
            for the adviser&rsquo;s compliance counsel.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Educational information, not legal advice.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }}
      />
    </>
  );
}
