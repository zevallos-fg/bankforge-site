import type { Metadata } from 'next';
import { DraftBanner } from '@/app/components/DraftReport';
import {
  CHANNEL_LABELS,
  ENGINE_LABELS,
  LEAD_SOURCES_PATH,
  SELF_REPORT_OPTIONS,
  TEST_LEADS,
  classifyFirstTouch,
  monthlyLeadSources,
  resolveLeadSource,
  type Channel,
  type Engine,
} from '@/app/lib/lead-source';

/**
 * GTM5.WB.5 (GO a1bc5f12, D-GTM5-87): lead-source capture design and the monthly
 * AI-sourced leads view, on the preview with SYNTHETIC TEST DATA ONLY.
 *
 * DRAFT and internal: noindex, disallowed in robots.txt, out of the sitemap, linked
 * from no page. Nothing on this page reads or writes the database, and no real
 * personal data is stored until terms-and-privacy-live (LGL) is done.
 */
export const metadata: Metadata = {
  title: 'Lead sources (DRAFT, test data)',
  description: 'DRAFT internal view of where walkthrough requests come from. Synthetic test data only.',
  alternates: { canonical: LEAD_SOURCES_PATH },
  robots: { index: false, follow: false },
};

const CHANNELS: Channel[] = ['ai_engine', 'state_of_ria', 'linkedin', 'other'];
const ENGINES: Engine[] = ['chatgpt', 'perplexity', 'gemini', 'copilot', 'claude'];

const th = 'border-b border-gray-300 px-2 py-1 text-left font-medium text-bf-navy-deep';
const td = 'border-b border-gray-100 px-2 py-1';

export default function LeadSourcesDraft() {
  const months = monthlyLeadSources(TEST_LEADS);
  return (
    <>
      <DraftBanner />
      <article className="mx-auto max-w-5xl px-6 py-14 text-sm text-gray-700">
        <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 font-medium text-amber-900">
          TEST DATA ONLY. Every row below is synthetic (lead ids TEST-001 to TEST-{String(TEST_LEADS.length).padStart(3, '0')}).
          Nothing is captured from visitors and nothing is stored until the terms and privacy pages are live.
        </p>

        <h1 className="mt-6 text-3xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
          Where walkthrough requests come from
        </h1>

        <h2 className="mt-8 text-xl text-bf-navy-deep">Monthly view: AI-sourced leads next to new customers</h2>
        <p className="mt-2">
          Leads count in the month they arrived; customers count in the month they signed. AI-sourced means the
          referrer or the visitor&apos;s own answer names an AI engine; both counts are shown so a disagreement stays visible.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>Month</th>
                <th className={th}>Leads</th>
                <th className={th}>AI-sourced</th>
                <th className={th}>AI by referrer</th>
                <th className={th}>AI by answer</th>
                {CHANNELS.map((c) => (
                  <th key={c} className={th}>{CHANNEL_LABELS[c]}</th>
                ))}
                <th className={th}>Read State of RIA</th>
                <th className={th}>Signals disagree</th>
                <th className={th}>New customers</th>
                <th className={th}>of which AI-sourced</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.month}>
                  <td className={td}>{m.month}</td>
                  <td className={td}>{m.leads}</td>
                  <td className={td}>{m.aiSourcedLeads}</td>
                  <td className={td}>{m.aiObservedLeads}</td>
                  <td className={td}>{m.aiSelfReportedLeads}</td>
                  {CHANNELS.map((c) => (
                    <td key={c} className={td}>{m.byChannel[c]}</td>
                  ))}
                  <td className={td}>{m.stateOfRiaTouched}</td>
                  <td className={td}>{m.disagreements}</td>
                  <td className={td}>{m.newCustomers}</td>
                  <td className={td}>{m.newCustomersAiSourced}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-lg text-bf-navy-deep">AI-sourced leads by engine</h3>
        <div className="mt-2 overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>Month</th>
                {ENGINES.map((e) => (
                  <th key={e} className={th}>{ENGINE_LABELS[e]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.month}>
                  <td className={td}>{m.month}</td>
                  {ENGINES.map((e) => (
                    <td key={e} className={td}>{m.byEngine[e]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 text-xl text-bf-navy-deep">The question the form would add</h2>
        <p className="mt-2">Shown here only. It is not on the live form until the privacy step is done.</p>
        <label className="mt-3 block max-w-md">
          <span className="font-medium text-bf-navy-deep">How did you hear about us?</span>
          <select disabled className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2">
            <option>Choose one (optional)</option>
            {SELF_REPORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>

        <h2 className="mt-10 text-xl text-bf-navy-deep">How each test lead was classified</h2>
        <div className="mt-2 overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className={th}>Lead</th>
                <th className={th}>Referrer</th>
                <th className={th}>utm_source</th>
                <th className={th}>Landing page</th>
                <th className={th}>By referrer</th>
                <th className={th}>Their answer</th>
                <th className={th}>Reported channel</th>
                <th className={th}>Signals</th>
              </tr>
            </thead>
            <tbody>
              {TEST_LEADS.map((l) => {
                const o = classifyFirstTouch(l.firstTouch);
                const r = resolveLeadSource(o, l.selfReport);
                return (
                  <tr key={l.leadId}>
                    <td className={td}>{l.leadId}</td>
                    <td className={td}>{l.firstTouch.referrer || '(none)'}</td>
                    <td className={td}>{l.firstTouch.utmSource ?? ''}</td>
                    <td className={td}>{l.firstTouch.landingPath}</td>
                    <td className={td}>{CHANNEL_LABELS[o.channel]} ({o.detail})</td>
                    <td className={td}>{l.selfReport ?? '(no answer)'}</td>
                    <td className={td}>{CHANNEL_LABELS[r.channel]}{r.engine ? ` (${ENGINE_LABELS[r.engine]})` : ''}</td>
                    <td className={td}>{r.agreement}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 text-xl text-bf-navy-deep">Known limits</h2>
        <ul className="mt-2 list-disc pl-6">
          <li>Google AI Overviews and AI Mode arrive as google.com, the same as an ordinary search result, so only the visitor&apos;s answer can name them.</li>
          <li>Some AI apps open links without a referrer; those read as direct unless the engine adds a utm tag or the visitor answers.</li>
          <li>Customers are marked by hand at signing; there is no checkout on the site.</li>
        </ul>
      </article>
    </>
  );
}
