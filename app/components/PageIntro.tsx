import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import WalkthroughForm from '@/app/components/WalkthroughForm';
import { Head } from '@/app/looks/parts';
import { NEXT } from '@/app/looks/copy';
import { agreementLine } from '@/app/lib/edge-offer';

/** The dark page header (GTM9.D.1). `pic` is one of the approved document pictures; `art` is a sample drawn as page text. */
const PICS = {
  papers: { wide: { src: '/looks/head-papers.webp', w: 2730, h: 1354 }, src: '/looks/hero-tall-dark.webp', w: 1300, h: 1548, alt: 'Two printed sample pages. The website of Sample Adviser LLC says “We are a fee-only firm.” Its Form ADV, Item 5.E, has Commissions checked. Not a real firm.' },
  review: { wide: { src: '/looks/head-review.webp', w: 2550, h: 1320 }, src: '/looks/review-dark.webp', w: 1500, h: 1500, alt: 'A printed Simple Review under a magnifying glass. It quotes three lines from a sample website and asks a question about each. Not a real firm.' },
  edge: { wide: { src: '/looks/edge-dark.webp', w: 2400, h: 1371 }, src: '/looks/edge-dark.webp', w: 2400, h: 1371, alt: 'The printed home page of a sample adviser, with one line marked, beside its approval record. Not a real firm.' },
  brief: { wide: { src: '/looks/head-brief.webp', w: 2550, h: 1320 }, src: '/looks/brief-dark.webp', w: 1500, h: 1500, alt: 'The printed one-page brief from Lesson 1, with a pencil beside it. The policy it describes is made up.' },
};

export function PageIntro({ eyebrow, title, lede, pic, art, actions }: { eyebrow: string; title: string; lede: string; pic?: keyof typeof PICS; art?: ReactNode; actions?: ReactNode }) {
  const p = pic && PICS[pic];
  return (
    <section className={`p-hero${p || art ? ' p-two' : ''}`} data-ground="dark">
      <div className="wrap p-in">
        <div className="p-text">
          <p className="p-eye">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="p-lede">{lede}</p>
          {actions}
        </div>
        {art && <div className="p-art">{art}</div>}
        {p && <span className="p-alt" role="img" aria-label={p.alt} />}
      </div>
      {p && <Image className="p-wide" src={p.wide.src} alt="" width={p.wide.w} height={p.wide.h} sizes="100vw" />}
      {p && <div className={`p-pic p-${pic}`}><Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="180vw" />{pic !== 'brief' && <p>Sample, not a real firm.</p>}</div>}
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
    <section className="sec s-apply" id="apply">
      <div className="wrap apply-in">
        <div>
          <Head title={title} body={body} />
          {offer !== 'academy-ria-foundation' && <div className="next"><h3>What happens next</h3><ol>{[...NEXT.slice(0, 2), agreementLine(process.env.VERCEL_ENV)].map((n) => <li key={n}>{n}</li>)}</ol></div>}
          {secondaryHref && secondaryLabel && <p className="s-second"><Link href={secondaryHref}>{secondaryLabel}</Link></p>}
        </div>
        <div className="form"><WalkthroughForm step="application" heading="Your details" body="Please leave out client information." offer={offer} /></div>
      </div>
    </section>
  );
}
