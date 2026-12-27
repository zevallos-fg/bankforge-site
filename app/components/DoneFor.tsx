import { formatUsd } from '@/app/lib/pricing';
import { STAGED_DONE_FOR, stagedOfferAllowed } from '@/app/lib/offer-staged';

/** Edge Site, Done-for (99c4c409). Preview only until the price registry carries it. A server component: no price reaches a client bundle. */
export default function DoneFor() {
  if (!stagedOfferAllowed(process.env.VERCEL_ENV)) return null;
  return (
    <div className="donefor">
      <div>
        <h3>Edge Site, Done-for</h3>
        <p>One fee, paid once. It renews into Annual Review, which then includes a yearly refresh of the site.</p>
      </div>
      <dl>{STAGED_DONE_FOR.map((d) => <div key={d.pages}><dt>{d.pages}</dt><dd>{formatUsd(d.usd)}<span> one time</span></dd></div>)}</dl>
    </div>
  );
}
