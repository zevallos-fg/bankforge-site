import type { Metadata } from 'next';
import { previewMeta, previewOnly } from '@/app/lib/preview-only';
import { notFound } from 'next/navigation';
import { getPricing } from '@/app/lib/pricing-server';
import { formatUsd, unitLabel, PAID_CREDIT_LINE, PRICING_UNAVAILABLE_MESSAGE } from '@/app/lib/pricing';
import { isLook, PAGES } from '../../copy';
import Proof from '../../Proof';
import { ExamSheet, LessonSheet, ObservationSheet, WatchSheet } from '../../Sheets';
import { Apply, Btn, Head, Row } from '../../parts';

type P = { params: Promise<{ look: string; page: string }> };
const isPage = (s: string): s is keyof typeof PAGES => s in PAGES;

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  if (process.env.VERCEL_ENV === 'production') return previewMeta({});
  const { page } = await params;
  return isPage(page) ? { title: PAGES[page].name, description: PAGES[page].body } : {};
}

/** Doors 2 and 3 in the chosen look: one layout, themed by the look's tokens. */
export default async function OfferPage({ params }: P) {
  previewOnly();
  const { look, page } = await params;
  if (!isLook(look) || !isPage(page)) notFound();
  const c = PAGES[page];
  const pricing = await getPricing();
  const row = pricing.bound ? pricing.rows.find((r) => r.sku_code === c.sku) : undefined;
  const act = page === 'academy' ? 'Tell me when it opens' : `Apply for ${c.name}`;
  const other = c.other.href ?? `/looks/${look}/${c.other.to}`;
  return (
    <>
      <section className="sec o-hero" data-page={page}><div className="wrap o-hero-in"><div>
        <Head as="h1" title={c.title} body={c.body} />
        <Row>
          {page === 'academy' ? <Btn href={other}>{c.other.label}</Btn> : <Btn href="#apply">{act}</Btn>}
          {page === 'academy' ? <Btn quiet href="#price">See the price</Btn> : <Btn quiet href={other}>{c.other.label}</Btn>}
        </Row></div>
        {look === 'fit' && page === 'annual-review' && <ExamSheet />}
        {((look === 'fit' && page === 'watch') || look === 'marker' || (look === 'lens' && page === 'academy')) && <Proof page={page} fit={look === 'fit'} />}
      </div><div className="o-art" aria-hidden="true" /></section>

      {look === 'fit' && page === 'academy' && <section className="sec o-lesson"><div className="wrap split"><Head title="What you leave Lesson 1 with" body="A one-page brief to fill in before you ask AI for anything. Read it now, free." /><LessonSheet /></div></section>}

      <section className="sec o-inside"><div className="wrap">
        <Head title={c.inside.title} />
        {look === 'fit' && page === 'watch' && <WatchSheet />}{look === 'fit' && page === 'annual-review' && <ObservationSheet />}
        <ol className={page === 'academy' ? 'modules' : 'inside'}>
          {c.inside.items.map((i) => <li key={i.title}><h3>{i.title}</h3>{i.body && <p>{i.body}</p>}</li>)}
        </ol>
      </div></section>

      <section className="sec o-price" id="price"><div className="wrap o-price-in">
        <p className="figure">{row?.price_standard_usd != null ? <>{formatUsd(row.price_standard_usd)}<span> {unitLabel(row.billing_unit)}</span></> : PRICING_UNAVAILABLE_MESSAGE}</p>
        <div>
          {c.price.filter((p) => look !== 'fit' || p !== PAID_CREDIT_LINE).map((p) => <p key={p}>{p}</p>)}
          {c.refund && <p className="refund">{c.refund}</p>}
          <Row><Btn href="#apply">{act}</Btn></Row>
        </div>
      </div></section>

      <section className="sec o-faq"><div className="wrap">
        <Head title="Questions" />
        <dl className="faq">{(look === 'fit' && c.price.includes(PAID_CREDIT_LINE) ? [...c.faq, { q: 'What if the first 20 are gone?', a: PAID_CREDIT_LINE }] : c.faq).map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
      </div></section>

      <Apply title={c.form.title} body={c.form.body} offer={c.sku} />
    </>
  );
}
