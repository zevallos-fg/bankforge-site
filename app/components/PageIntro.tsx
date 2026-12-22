import Link from 'next/link';
import WalkthroughForm from '@/app/components/WalkthroughForm';

/** Standard page header: eyebrow, title, lede. */
export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="bg-bf-navy-deep px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">{eyebrow}</p>
        <h1
          className="mt-5 text-3xl leading-tight md:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{lede}</p>
      </div>
    </section>
  );
}

/** A list of what the review looks at. Each item names its regulatory anchor. */
export function FindingList({
  heading,
  intro,
  items,
}: {
  heading: string;
  intro?: string;
  items: { title: string; body: string; anchor: string }[];
}) {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2
          className="text-2xl text-bf-navy-deep"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {heading}
        </h2>
        {intro && (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-600">{intro}</p>
        )}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {items.map((i) => (
            <div key={i.title} className="rounded-xl border border-gray-200 p-6">
              <h3 className="text-base font-medium text-bf-navy-deep">{i.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{i.body}</p>
              <p className="mt-3 text-xs uppercase tracking-wide text-bf-navy">
                {i.anchor}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Closing call to action. No signup and no payment (D-TW-10).
 *
 * GTM8.B.1 (GO 8e1b2eb8): the band now carries the application form itself, step 2 of
 * the one front-door form, instead of a button that opened an email draft. An email
 * draft leaves no record, so a request that came that way could not be counted.
 * `label` and `subject` are kept so existing callers compile; the form names its own
 * button.
 */
export function CtaBand({
  title,
  body,
  secondaryHref,
  secondaryLabel,
  offer,
}: {
  title: string;
  body: string;
  /** GTM8.B.2: the offer this page is about, preselected in the form. */
  offer?: string;
  label?: string;
  subject?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="bg-bf-slate px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <WalkthroughForm step="application" id="apply" heading={title} body={body} offer={offer} />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-bf-navy-deep hover:bg-white transition-colors"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
