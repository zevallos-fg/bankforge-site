import Link from 'next/link';
import type { ReactNode } from 'react';
import WalkthroughForm from '../components/WalkthroughForm';
import { CONTACT_EMAIL, COPYRIGHT_YEAR, LEGAL_ENTITY } from '../lib/site';
import { CLASS_REFUND_LINE, OFFER_PAGE, PRICING_UNAVAILABLE_MESSAGE, formatUsd, rowsForLane, unitLabel, type PricingResult, type SkuRow } from '../lib/pricing';
import { Peek } from './Sheets';
import { AI, CTA, LEGAL, NEXT, LOOKS, LOOK_NAME, LOOK_PAGE, OFFER_LINE, OFFERS_HEAD, STEPS, type Look } from './copy';

/** The ONE button. Every action on every look uses it, which is what keeps a row aligned. */
export function Btn({ href, children, quiet }: { href: string; children: ReactNode; quiet?: boolean }) {
  const cls = quiet ? 'btn btn-quiet' : 'btn';
  // The form reads ?offer= once, when the page loads. A Link to the same page does not load it again, so the offer was never picked.
  return /^#|\?offer=/.test(href) ? <a className={cls} href={href}>{children}</a> : <Link className={cls} href={href}>{children}</Link>;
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
        {look !== 'fit' && <p className="foot-word" aria-hidden="true">Tiqsi</p>}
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
          {look === 'fit'
            ? <>Preview. The ground: <Link href="/looks/fit?ground=dark">Dark</Link> <Link href="/looks/fit?ground=warm">Warm</Link> <Link href="/looks/grounds">Side by side</Link></>
            : <>Preview. Compare the looks:{' '}{LOOKS.map((l) => (l === look ? <strong key={l}>{LOOK_NAME[l]}</strong> : <Link key={l} href={`/looks/${l}`}>{LOOK_NAME[l]}</Link>))}</>}
        </p>
      </div>
    </footer>
  );
}

const SITE_PAGE: Record<string, string> = { ...OFFER_PAGE, 'forge-ria-simple-review': '/rias/compliance', 'edge-ria-site': '/rias/edge-site', 'aivis-ria-firm': '/rias/ai-visibility' };
const amount = (r: SkuRow) => (r.price_standard_usd == null ? 'Ask us' : formatUsd(r.price_standard_usd));

/** Six offers, one per block. Prices come only from the pricing read. */
export function Offers({ look, pricing, site }: { look: Look; pricing: PricingResult; site?: boolean }) {
  // GTM9.D.1: `site` is the public front door, where each offer leads to its own page or to the form.
  const to = (sku: string, page?: string) => site ? SITE_PAGE[sku] ?? `/apply?offer=${sku}` : page ? `/looks/${look}/${page}` : `/looks/${look}?offer=${sku}#apply`;
  const rows = pricing.bound ? rowsForLane(pricing.rows, 'ria') : [];
  const skus = [...new Set(rows.map((r) => r.sku_code))];
  return (
    <section className="sec s-offers" id="prices">
      <div className="wrap">
        <Head title={OFFERS_HEAD.title} body={site ? 'Six offers for investment advisers, each with its price.' : OFFERS_HEAD.body} />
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
                  <p className="offer-line">{OFFER_LINE[sku]}{look === 'fit' && sku === 'forge-ria-simple-review' && ' Annual Review adds your filings.'}</p>
                  <p className="offer-price">
                    {amount(mine[0])}{mine.length > 1 && <> to {amount(mine[mine.length - 1])}</>}
                    {unitLabel(mine[0].billing_unit) && <span> {unitLabel(mine[0].billing_unit)}</span>}
                  </p>
                  {look === 'fit' && (page === 'watch' || page === 'annual-review') && <Peek of={page} />}
                  {sku === 'academy-ria-foundation' && <p className="refund">{CLASS_REFUND_LINE}</p>}
                  <Btn quiet={sku !== (site ? 'forge-ria-annual-review' : 'forge-ria-simple-review')} href={to(sku, page)}>
                    {page || (site && SITE_PAGE[sku]) ? 'See what you get' : 'Apply'}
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

/** What an assistant's answer looks like. Peers are described on purpose: they are never named. */
export function AiAnswer() {
  return (
    <figure className="answer">
      <p className="answer-q">{AI.question}</p>
      <div className="answer-a">
        <p>Here are some firms to consider:</p>
        <ol>{['A firm in your city', 'A national firm', 'A firm two towns over'].map((w) => <li key={w}>{w}</li>)}</ol>
        <p className="answer-you">Sample Adviser LLC was not named.</p>
      </div>
      <figcaption>Sample answer. Not a real result.</figcaption>
    </figure>
  );
}

/** A labelled sample of the peer view: described, never named, never a count. */
export function PeerSample() {
  const rows = [['Form CRS linked from the homepage', 'No', 'Most do'], ['Ratings shown with their date', 'No', 'Some do'], ['Privacy notice linked from the form', 'Yes', 'Most do']];
  return (
    <figure className="peers-t">
      <table>
        <thead><tr><th scope="col">On the website</th><th scope="col">Your firm</th><th scope="col">Peers</th></tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table>
      <figcaption>Sample. Not real data.</figcaption>
    </figure>
  );
}

export function Steps() {
  return <ol className="steps">{STEPS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>;
}

export function Apply({ title, body, offer }: { title: string; body: string; offer?: string }) {
  return (
    <section className="sec s-apply" id="apply">
      <div className="wrap apply-in"><div><Head title={title} body={body} />
        {offer !== 'academy-ria-foundation' && <div className="next"><h3>What happens next</h3><ol>{NEXT.map((n) => <li key={n}>{n}</li>)}</ol></div>}</div><div className="form"><WalkthroughForm step="application" heading="Your details" body="Please leave out client information." offer={offer} /></div></div>
    </section>
  );
}

export { CTA };
