'use client';

import { useEffect, useState } from 'react';
import { CLASS_REFUND_LINE } from '../lib/pricing';

/**
 * THE ONE FORM (GTM8.B.1, GO 8e1b2eb8, D-GTM8-5; designed in GTM8.M.1).
 *
 * Every request on the site goes through this component, to `/api/demo-request`, which
 * calls `public.submit_walkthrough_request` with its signature and grants unchanged.
 * Validation and rate limiting live in that function, so nothing here duplicates them.
 *
 * Four steps share it:
 *  - `download`     step 1, the State of RIA report page: name, firm, role, work email,
 *                   an optional follow-up box
 *  - `application`  step 2, /apply and every "Request" button: the eight questions
 *  - `audit`        step 3, shown after a qualifying application: which websites, who
 *                   signs, preferred month
 *  - `waitlist`     the bank sign-up list (the bank pages are "coming later")
 *
 * The step travels as a request tag (app/lib/request-tags.ts) and the answers as the
 * message, because the RPC has no column for either. The staged migration in
 * bank-audit-tool (supabase/staged/gtm8_b1_orders_table_STAGED.sql) adds them; it is not
 * applied. The RPC accepts at most three requests per email in 24 hours, which is exactly
 * the three steps.
 *
 * There is still no signup and no payment on the site. The `company_website` field is a
 * honeypot: hidden, `aria-hidden`, out of the tab order. A filled value makes the route
 * return 200 without writing a row.
 */

type State =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string };

export type FormStep = 'download' | 'application' | 'audit' | 'waitlist';

const TAG: Record<FormStep, string | undefined> = {
  download: 'sor-download',
  application: 'application',
  audit: 'audit-request',
  waitlist: 'bank-waitlist',
};

const LANES: { value: string; label: string }[] = [
  { value: 'ria', label: 'Investment adviser' },
  { value: 'bank', label: 'Bank or credit union' },
  { value: 'bd', label: 'Broker-dealer' },
  { value: 'other', label: 'Something else' },
];

/** Assets under management, in bands. The first two route away from Simple Review. */
const AUM_BANDS = [
  { value: 'under-100m', label: 'Under $100 million' },
  { value: '100m-1b', label: '$100 million to $1 billion' },
  { value: '1b-5b', label: '$1 billion to $5 billion' },
  { value: '5b-plus', label: 'Over $5 billion' },
  { value: 'prefer-not', label: 'Prefer not to say' },
];

const TRIGGERS = [
  { value: 'exam', label: 'Getting ready for an exam' },
  { value: 'new-cco', label: 'A new compliance officer' },
  { value: 'redesign', label: 'A website redesign' },
  { value: 'yearly', label: 'The yearly review' },
  { value: 'other', label: 'Something else' },
];

const SATISFACTION = [
  { value: 'happy', label: 'Happy with it' },
  { value: 'mixed', label: 'It does the job' },
  { value: 'unhappy', label: 'Unhappy with it' },
];

const WAYS = [
  { value: 'with-us', label: 'Do the work with you' },
  { value: 'run-it', label: 'Have you run it' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export const OFFERS = [
  { value: 'forge-ria-simple-review', label: 'Simple Review' },
  { value: 'forge-ria-watch', label: 'Watch' },
  { value: 'forge-ria-annual-review', label: 'Annual Review' },
  { value: 'edge-ria-site', label: 'Edge Site' },
  { value: 'academy-ria-foundation', label: 'Academy foundation class' },
  { value: 'aivis-ria-firm', label: 'AI visibility' },
  { value: 'not-sure', label: 'Not sure' },
];

const DEFAULTS: Record<FormStep, { heading: string; body: string; button: string }> = {
  download: {
    heading: 'Get the State of RIA report',
    body: 'Tell us who you are and we will send the report to your work email when it is published.',
    button: 'Send me the report',
  },
  application: {
    heading: 'Apply for a review',
    body: 'Eight short questions. We check your answers against your firm’s public filings before we call, so the first conversation is about your site and not about forms.',
    button: 'Send my application',
  },
  audit: {
    heading: 'Request the review',
    body: 'Tell us which sites to read, who signs, and when suits you. We confirm the scope and send the agreement. Nothing is delivered before it is signed.',
    button: 'Request the review',
  },
  waitlist: {
    heading: 'Join the waitlist',
    body: 'Tell us what you are registered as and we will tell you when it is available.',
    button: 'Join the waitlist',
  },
};

/** GTM8.B.2: step 3 names the offer the reader applied for. Any other offer keeps the default copy. */
export const AUDIT_COPY: Record<string, { heading: string; body: string; after: string }> = {
  'forge-ria-watch': {
    heading: 'Set up Watch',
    body: 'Tell us which sites to watch, who signs, and when to start. We confirm the scope and send the agreement. Nothing starts before it is signed.',
    after: 'Thank you. One more step if you are ready: tell us what to watch.',
  },
  'forge-ria-annual-review': {
    heading: 'Set up your Annual Review',
    body: 'Tell us which sites to read, who signs, and when suits you. We confirm the scope and send the agreement. Nothing is delivered before it is signed.',
    after: 'Thank you. One more step if you are ready: tell us what to review.',
  },
};

/**
 * GTM8.B.3 (GO d65c13b3): the Academy class is bought by a person, not a firm. Its applicant is
 * not asked about the firm's assets or website, and never reaches "tell us what to review" or
 * "our work for broker-dealers is not available yet": the class is for both.
 */
export const CLASS_OFFER = 'academy-ria-foundation';
export const CLASS_AFTER =
  `Thank you. You are on the list for the Academy foundation class. The class is not open yet, and we will email you when it is. You have not bought anything. If you buy the class later: ${CLASS_REFUND_LINE}`;

const field = 'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm';
const labelText = 'text-sm font-medium text-bf-navy-deep';

/** Answers as plain lines, capped under the RPC's 2,000-character limit. */
function answersMessage(fd: FormData, keys: [string, string][]): string {
  const lines = keys
    .map(([k, label]) => [label, String(fd.get(k) ?? '').trim()] as const)
    .filter(([, v]) => v.length > 0)
    .map(([label, v]) => `${label}: ${v.replace(/\s+/g, ' ')}`);
  return lines.join('\n').slice(0, 1900);
}

const MESSAGE_KEYS: Record<FormStep, [string, string][]> = {
  download: [['role', 'Role'], ['follow_up', 'Follow-up']],
  application: [
    ['crd', 'CRD'],
    ['websites', 'Websites'],
    ['aum', 'AUM band'],
    ['role', 'Role and who else decides'],
    ['trigger', 'What prompted this'],
    ['satisfaction', 'Website satisfaction'],
    ['way', 'With us or run it'],
    ['offer', 'Offer of interest'],
    ['message', 'Anything else'],
  ],
  audit: [['websites', 'Websites to review'], ['signer', 'Who signs'], ['month', 'Preferred month'], ['message', 'Anything else']],
  waitlist: [['message', 'Message']],
};

/** Which next step a sent application leads to (GTM8.M.1 routing). */
export function nextAfterApplication(lane: string, aum: string, satisfaction: string): 'audit' | 'smaller' | 'list' {
  if (lane === 'bank' || lane === 'bd') return 'list';
  // Target firms are nearly all $1 billion and up (GTM8.M.1): they get a person and the
  // Simple Review. Everyone else is pointed at the smaller offers; an unhappy website
  // points at Edge Site (the caller reads `satisfaction` for that wording).
  void satisfaction;
  return aum === '1b-5b' || aum === '5b-plus' ? 'audit' : 'smaller';
}

export default function WalkthroughForm({
  step = 'application',
  lane = 'ria',
  heading,
  body,
  tag,
  id,
  offer: presetOffer,
}: {
  step?: FormStep;
  lane?: string;
  /** Kept for the bank pages: an explicit tag overrides the step's own. */
  tag?: string;
  /** Anchor id, so a link elsewhere can go straight to the form. */
  id?: string;
  heading?: string;
  body?: string;
  /** GTM8.B.2: preselects an offer on that offer's own page. ?offer= in the address still wins. */
  offer?: string;
}) {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [offer, setOffer] = useState(OFFERS.some((x) => x.value === presetOffer) ? String(presetOffer) : 'not-sure');
  const [laneSel, setLaneSel] = useState(lane);
  const [next, setNext] = useState<{ kind: 'audit' | 'smaller' | 'list'; unhappy: boolean; email: string; name: string; firm: string } | null>(null);
  const d = DEFAULTS[step];
  const forClass = step === 'application' && offer === CLASS_OFFER;

  // /apply?offer=<sku> preselects the offer the reader clicked on.
  useEffect(() => {
    if (step !== 'application' || typeof window === 'undefined') return;
    const o = new URLSearchParams(window.location.search).get('offer');
    if (o && OFFERS.some((x) => x.value === o)) setOffer(o);
  }, [step]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: 'sending' });

    const fd = new FormData(e.currentTarget);
    const chosenLane = String(fd.get('lane') ?? lane);
    const firm = String(fd.get('institution') ?? '');
    const crd = String(fd.get('crd') ?? '').trim();
    const payload = {
      email: String(fd.get('email') ?? ''),
      name: String(fd.get('name') ?? ''),
      institution: crd ? `${firm} (CRD ${crd})`.slice(0, 200) : firm,
      lane: chosenLane,
      message: answersMessage(fd, MESSAGE_KEYS[step]),
      company_website: String(fd.get('company_website') ?? ''),
      tag: tag ?? TAG[step],
    };

    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        if (step === 'application') {
          const satisfaction = String(fd.get('satisfaction') ?? '');
          setNext({
            kind: nextAfterApplication(chosenLane, String(fd.get('aum') ?? ''), satisfaction),
            unhappy: satisfaction === 'unhappy',
            email: payload.email,
            name: payload.name,
            firm,
          });
        }
        setState({ kind: 'sent' });
        return;
      }

      // Say what actually happened. A form that reports success on a refusal is how a
      // request goes missing without anyone knowing.
      if (res.status === 429) {
        setState({ kind: 'error', message: 'We have already had a few requests from this address today. Email us directly and we will pick it up.' });
        return;
      }
      if (res.status === 400) {
        setState({ kind: 'error', message: 'That email address does not look right. Please check it and try again.' });
        return;
      }
      setState({ kind: 'error', message: 'Something went wrong on our side. Please email us instead.' });
    } catch {
      setState({ kind: 'error', message: 'We could not reach the server. Please email us instead.' });
    }
  }

  const frame = 'rounded-xl border border-gray-200 bg-white p-8';
  const h2 = (t: string) => (
    <h2 className="text-xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
      {t}
    </h2>
  );

  if (state.kind === 'sent') {
    if (step === 'application' && !forClass && next?.kind === 'audit') {
      return (
        <div id={id} className="grid gap-6">
          <div className={frame}>
            {h2('Application received')}
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              {AUDIT_COPY[offer]?.after ?? 'Thank you. One more step if you are ready: tell us what to review.'}
            </p>
          </div>
          <WalkthroughForm step="audit" lane="ria" heading={AUDIT_COPY[offer]?.heading} body={AUDIT_COPY[offer]?.body} />
        </div>
      );
    }
    const after: Record<FormStep, string> = {
      download: 'Thank you. We will send the report to this address when it is published. Want the same view of your own firm? Apply for a review.',
      application:
        next?.kind === 'list'
          ? 'Thank you. Our work for broker-dealers, banks and credit unions is not available yet, so you are on the sign-up list and we will tell you when it is.'
          : next?.unhappy
            ? 'Thank you. From your answers, AI visibility, the Academy class or an Edge Site may fit better than a full review, and since you are unhappy with your website, Edge Site is the place to start. We will reply by email.'
            : 'Thank you. From your answers, AI visibility or the Academy class may fit better than a full review. We will reply by email with what we suggest.',
      audit: 'Thank you. We will confirm the scope and send the agreement. Nothing is delivered before it is signed.',
      waitlist: 'Thank you. You are on the list, and we will tell you when it is available.',
    };
    return (
      <div id={id} className={frame}>
        {h2('Request received')}
        <p className="mt-3 text-base leading-relaxed text-gray-600">{forClass ? CLASS_AFTER : after[step]}</p>
        {step === 'download' && (
          <a href="/apply" className="mt-4 inline-block text-sm text-bf-navy underline">
            Apply for a review of your firm
          </a>
        )}
        <p className="mt-3 text-sm text-gray-500">Nothing has been charged and no account has been created.</p>
      </div>
    );
  }

  const select = (name: string, label: string, options: { value: string; label: string }[], extra?: { value?: string; onChange?: (v: string) => void; required?: boolean }) => (
    <label className="block">
      <span className={labelText}>
        {label}
        {extra?.required && <span aria-hidden="true"> *</span>}
      </span>
      <select
        name={name}
        required={extra?.required}
        {...(extra?.onChange ? { value: extra.value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => extra.onChange?.(e.target.value) } : { defaultValue: '' })}
        className={field}
      >
        {!extra?.onChange && <option value="">Choose one</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  const text = (name: string, label: string, opts: { type?: string; required?: boolean; max?: number; auto?: string } = {}) => (
    <label className="block">
      <span className={labelText}>
        {label}
        {opts.required && <span aria-hidden="true"> *</span>}
      </span>
      <input type={opts.type ?? 'text'} name={name} required={opts.required} autoComplete={opts.auto} maxLength={opts.max ?? 200} className={field} />
    </label>
  );

  return (
    <div id={id} className={frame}>
      {h2(heading ?? d.heading)}
      <p className="mt-3 text-base leading-relaxed text-gray-600">{body ?? d.body}</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          {text('name', 'Your name', { max: 120, auto: 'name', required: step !== 'waitlist' })}
          {text('email', 'Work email', { type: 'email', required: true, max: 254, auto: 'email' })}
        </div>

        {step !== 'audit' && (
          <div className="grid gap-4 md:grid-cols-2">
            {text('institution', step === 'waitlist' ? 'Firm or institution' : 'Firm name', { auto: 'organization', required: step === 'application' && !forClass })}
            {forClass ? text('role', 'Your role', { max: 120 }) : step === 'application' ? text('crd', 'CRD number', { max: 12 }) : step === 'download' ? text('role', 'Your role', { max: 120 }) : <span />}
          </div>
        )}

        {(step === 'application' || step === 'waitlist') && (
          select('lane', 'What are you registered as?', LANES, { value: laneSel, onChange: setLaneSel })
        )}

        {forClass && select('offer', 'Which offer interests you most?', OFFERS, { value: offer, onChange: setOffer })}

        {step === 'application' && !forClass && (
          <>
            {text('websites', 'Website addresses', { max: 400, required: true })}
            <div className="grid gap-4 md:grid-cols-2">
              {select('aum', 'Assets under management', AUM_BANDS, { required: true })}
              {text('role', 'Your role, and who else decides', { max: 200 })}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {select('trigger', 'What prompted this?', TRIGGERS)}
              {select('satisfaction', 'How do you feel about your website?', SATISFACTION)}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {select('way', 'Would you rather do the work with us, or have us run it?', WAYS)}
              {select('offer', 'Which offer interests you most?', OFFERS, { value: offer, onChange: setOffer })}
            </div>
          </>
        )}

        {step === 'audit' && (
          <>
            {text('websites', 'Which websites should we review?', { max: 400, required: true })}
            <div className="grid gap-4 md:grid-cols-2">
              {text('signer', 'Who signs the agreement?', { max: 200 })}
              {text('month', 'Preferred month', { max: 40 })}
            </div>
          </>
        )}

        {step === 'download' ? (
          <label className="block">
            <span className={labelText}>Anything you would like us to follow up on (optional)</span>
            <textarea name="follow_up" rows={3} maxLength={1000} className={field} />
          </label>
        ) : (
          <label className="block">
            <span className={labelText}>{step === 'waitlist' ? 'What would you like us to look at?' : 'Anything else we should know?'}</span>
            <textarea name="message" rows={3} maxLength={1000} className={field} />
          </label>
        )}

        {/* Honeypot. Never shown, never focusable, never announced. */}
        <div aria-hidden="true" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
          <label htmlFor={`company_website_${step}`}>Company website</label>
          <input id={`company_website_${step}`} type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </div>

        <p className="text-xs leading-relaxed text-gray-500">
          Please do not send client information or anything else that is not public. How we use
          these details is in our{' '}
          <a href="/privacy" className="text-bf-navy underline">
            privacy notice
          </a>
          .
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={state.kind === 'sending'}
            className="rounded-lg bg-bf-navy px-6 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {state.kind === 'sending' ? 'Sending…' : forClass ? 'Tell me when it opens' : d.button}
          </button>
          <p className="text-xs text-gray-500">No signup and no payment. We reply by email.</p>
        </div>

        {state.kind === 'error' && (
          <p role="alert" className="text-sm text-red-700">
            {state.message}
          </p>
        )}
      </form>
    </div>
  );
}
