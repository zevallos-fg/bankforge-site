import Link from 'next/link';
import type { ReactNode } from 'react';
import WalkthroughForm from '../components/WalkthroughForm';
import { CONTACT_EMAIL, COPYRIGHT_YEAR, LEGAL_ENTITY } from '../lib/site';
import { CLASS_REFUND_LINE, PRICING_UNAVAILABLE_MESSAGE, formatUsd, rowsForLane, unitLabel, type PricingResult, type SkuRow } from '../lib/pricing';
import { AI, CTA, LEGAL, LOOKS, LOOK_NAME, LOOK_PAGE, OFFER_LINE, OFFERS_HEAD, STEPS, type Look } from './copy';

/** The ONE button. Every action on every look uses it, which is what keeps a row aligned. */
export function Btn({ href, children, quiet }: { href: string; children: ReactNode; quiet?: boolean }) {
  const cls = quiet ? 'btn btn-quiet' : 'btn';
  return href.startsWith('#') ? <a className={cls} href={href}>{children}</a> : <Link className={cls} href={href}>{children}</Link>;
}
export const Row = ({ children }: { children: ReactNode }) => <div className="btn-row">{children}</div>;

export function Head({ title, body, as = 'h2' }: { title: string; body?: string; as?: 'h1' | 'h2' }) {
  const H = as;
  return (
    <div className="head">
      <H>{title}</H>
      {body && <p className="lede">{body}</p>}
    </div>
  );
}

export function Nav({ look }: { look: Look }) {
  const b = `/looks/${look}`;
  const links = [
    [`${b}/annual-review`, 'Annual Review'], [`${b}/watch`, 'Watch'], [`${b}/academy`, 'Academy'], [`${b}#prices`, 'Prices'],
  ];
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="word" href={b}>Tiqsi</Link>
        <nav aria-label="Main" className="nav-links">
          {links.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}
        </nav>
        <Link className="btn btn-sm" href={`${b}#apply`}>Apply</Link>
        <details className="menu">
          <summary aria-label="Menu"><span /><span /></summary>
          <nav aria-label="Menu">{links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}<a href={`${b}#apply`}>Apply</a></nav>
        </details>
      </div>
    </header>
  );
}

export function Foot({ look, credit }: { look: Look; credit?: ReactNode }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot-word" aria-hidden="true">Tiqsi</p>
        <div className="foot-cols">
          <p>{LEGAL}</p>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />
            Banks and credit unions: coming later.
          </p>
          <p>
            <Link href="/privacy">Privacy</Link><br /><Link href="/terms">Terms</Link><br />
            &copy; {COPYRIGHT_YEAR} {LEGAL_ENTITY}
          </p>
        </div>
        {credit && <p className="foot-credit">{credit}</p>}
        <p className="switcher">
          Preview. Compare the looks:{' '}
          {LOOKS.map((l) => (l === look ? <strong key={l}>{LOOK_NAME[l]}</strong> : <Link key={l} href={`/looks/${l}`}>{LOOK_NAME[l]}</Link>))}
        </p>
      </div>
    </footer>
  );
}

const amount = (r: SkuRow) => (r.price_standard_usd == null ? 'Ask us' : formatUsd(r.price_standard_usd));

/** Six offers, one per block. Prices come only from the pricing read. */
export function Offers({ look, pricing }: { look: Look; pricing: PricingResult }) {
  const rows = pricing.bound ? rowsForLane(pricing.rows, 'ria') : [];
  const skus = [...new Set(rows.map((r) => r.sku_code))];
  return (
    <section className="sec s-offers" id="prices">
      <div className="wrap">
        <Head title={OFFERS_HEAD.title} body={OFFERS_HEAD.body} />
        {skus.length === 0 ? (
          <p className="lede">{PRICING_UNAVAILABLE_MESSAGE}</p>
        ) : (
          <ul className="offers">
            {skus.map((sku) => {
              const mine = rows.filter((r) => r.sku_code === sku);
              const page = LOOK_PAGE[sku];
              return (
                <li key={sku} className={`offer o-${sku}`}>
                  <h3>{mine[0].product_name.replace(' foundation class', '')}</h3>
                  <p className="offer-line">{OFFER_LINE[sku]}</p>
                  <p className="offer-price">
                    {amount(mine[0])}{mine.length > 1 && <> to {amount(mine[mine.length - 1])}</>}
                    {unitLabel(mine[0].billing_unit) && <span> {unitLabel(mine[0].billing_unit)}</span>}
                  </p>
                  {sku === 'academy-ria-foundation' && <p className="refund">{CLASS_REFUND_LINE}</p>}
                  <Btn quiet href={page ? `/looks/${look}/${page}` : `/looks/${look}?offer=${sku}#apply`}>
                    {page ? 'See what you get' : 'Apply'}
                  </Btn>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

/** What an assistant's answer looks like. Peers are blank bars on purpose: they are never named. */
export function AiAnswer() {
  return (
    <figure className="answer">
      <p className="answer-q">{AI.question}</p>
      <div className="answer-a">
        <p>Here are some firms to consider:</p>
        <ol>{[78, 64, 71].map((w) => <li key={w}><span className="bar" style={{ width: `${w}%` }} /></li>)}</ol>
        <p className="answer-you">Your firm was not in this answer.</p>
      </div>
      <figcaption>Sample answer. Not a real result.</figcaption>
    </figure>
  );
}

export function Steps() {
  return <ol className="steps">{STEPS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>;
}

export function Apply({ title, body, offer }: { title: string; body: string; offer?: string }) {
  return (
    <section className="sec s-apply" id="apply">
      <div className="wrap apply-in"><Head title={title} body={body} /><div className="form"><WalkthroughForm step="application" heading="Your firm" body="Please leave out client information." offer={offer} /></div></div>
    </section>
  );
}

export { CTA };
