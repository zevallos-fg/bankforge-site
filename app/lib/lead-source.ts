/**
 * GTM5.WB.5 (GO a1bc5f12, D-GTM5-87): lead-source capture DESIGN and the monthly
 * view of AI-sourced leads next to new customers.
 *
 * DRAFT. TEST DATA ONLY. Nothing in this file stores anything, and nothing here is
 * mounted on a public page or wired into the walkthrough route:
 *  - LEAD_SOURCE_CAPTURE_ENABLED is false, so no first-touch capture runs and the
 *    "how did you hear about us" question is not shown on the live form.
 *  - The storage half is a STAGED, unapplied migration in the audit repo
 *    (audit-output/2026-12/week-01/reports/gtm5-wb5/STAGED-lead-source-attribution.sql).
 *  - No real personal data is stored until terms-and-privacy-live (LGL) is done.
 *    The attribution record below carries NO name, email or firm: it is keyed to a
 *    request id, and the test fixture is synthetic.
 *
 * Two signals, kept side by side and never overwritten by each other:
 *  1. OBSERVED: first-touch referrer host, utm_* parameters and landing path, read
 *     once per browser session (sessionStorage, no cookie).
 *  2. SELF-REPORTED: the visitor's answer to "How did you hear about us?".
 * The reported channel is the self-reported one when given, else the observed one.
 * "AI-sourced" is true when EITHER signal says an AI engine; the view shows each
 * signal's count so a disagreement is visible, not hidden in a total.
 */

export const LEAD_SOURCE_CAPTURE_ENABLED = false as const;

export const LEAD_SOURCES_PATH = '/internal/lead-sources' as const;

/** The four channels the GO names (D-GTM5-87 WEB.5). */
export type Channel = 'ai_engine' | 'state_of_ria' | 'linkedin' | 'other';

export type Engine = 'chatgpt' | 'perplexity' | 'gemini' | 'copilot' | 'claude';

/** Finer detail inside a channel: the engine, or how an "other" lead arrived. */
export type Detail = Engine | 'state_of_ria' | 'linkedin' | 'search' | 'direct' | 'referral' | 'unknown';

export const CHANNEL_LABELS: Record<Channel, string> = {
  ai_engine: 'AI engine',
  state_of_ria: 'State of RIA download',
  linkedin: 'LinkedIn',
  other: 'Other',
};

export const ENGINE_LABELS: Record<Engine, string> = {
  chatgpt: 'ChatGPT',
  perplexity: 'Perplexity',
  gemini: 'Gemini',
  copilot: 'Copilot',
  claude: 'Claude',
};

/**
 * Referrer hosts per AI engine. Google AI Overviews and AI Mode send google.com
 * like an ordinary search result, so they cannot be told apart by referrer and are
 * counted as search: a named limit, answered only by the self-reported question.
 */
const ENGINE_HOSTS: Record<Engine, string[]> = {
  chatgpt: ['chatgpt.com', 'chat.openai.com'],
  perplexity: ['perplexity.ai'],
  gemini: ['gemini.google.com', 'bard.google.com'],
  copilot: ['copilot.microsoft.com', 'copilot.cloud.microsoft'],
  claude: ['claude.ai'],
};

/** utm_source values the engines themselves append (ChatGPT adds utm_source=chatgpt.com). */
const ENGINE_UTM: Record<Engine, string[]> = {
  chatgpt: ['chatgpt.com', 'chatgpt', 'openai'],
  perplexity: ['perplexity', 'perplexity.ai'],
  gemini: ['gemini'],
  copilot: ['copilot'],
  claude: ['claude', 'claude.ai'],
};

const LINKEDIN_HOSTS = ['linkedin.com', 'lnkd.in'];
const SEARCH_HOSTS = ['google.', 'bing.com', 'duckduckgo.com', 'search.yahoo.com', 'ecosia.org', 'search.brave.com'];
const STATE_OF_RIA_PATH = '/state-of-ria-2026';

export type FirstTouch = {
  /** document.referrer, or '' when there was none. */
  referrer: string;
  /** Landing path, e.g. /state-of-ria-2026 */
  landingPath: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  /** Own host, so an internal referrer reads as direct. */
  ownHost?: string;
};

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function hostMatches(host: string, list: string[]): boolean {
  return list.some((h) => (h.endsWith('.') ? host.startsWith(h) || host.includes(`.${h}`) : host === h || host.endsWith(`.${h}`)));
}

function engineFromHost(host: string): Engine | null {
  for (const e of Object.keys(ENGINE_HOSTS) as Engine[]) if (hostMatches(host, ENGINE_HOSTS[e])) return e;
  return null;
}

function engineFromUtm(src: string): Engine | null {
  const s = src.toLowerCase().trim();
  for (const e of Object.keys(ENGINE_UTM) as Engine[]) if (ENGINE_UTM[e].includes(s)) return e;
  return null;
}

export type Observed = { channel: Channel; detail: Detail; touchedStateOfRia: boolean };

/**
 * Classify a first touch. Order: an explicit utm tag, then the referrer host, then
 * the landing page. A lead that arrived from an AI engine or LinkedIn and then
 * downloaded State of RIA keeps its arrival channel; the download is kept as
 * touchedStateOfRia so the view can count both.
 */
export function classifyFirstTouch(t: FirstTouch): Observed {
  const path = (t.landingPath || '').toLowerCase();
  const touchedStateOfRia =
    path.startsWith(STATE_OF_RIA_PATH) || (t.utmCampaign ?? '').toLowerCase().includes('state-of-ria');

  const utm = (t.utmSource ?? '').toLowerCase().trim();
  if (utm) {
    const e = engineFromUtm(utm);
    if (e) return { channel: 'ai_engine', detail: e, touchedStateOfRia };
    if (utm.includes('linkedin')) return { channel: 'linkedin', detail: 'linkedin', touchedStateOfRia };
  }

  const host = hostOf(t.referrer);
  const own = (t.ownHost ?? '').toLowerCase().replace(/^www\./, '');
  if (host && host !== own) {
    const e = engineFromHost(host);
    if (e) return { channel: 'ai_engine', detail: e, touchedStateOfRia };
    if (hostMatches(host, LINKEDIN_HOSTS)) return { channel: 'linkedin', detail: 'linkedin', touchedStateOfRia };
  }

  if (touchedStateOfRia) return { channel: 'state_of_ria', detail: 'state_of_ria', touchedStateOfRia };
  if (!host || host === own) return { channel: 'other', detail: utm ? 'referral' : 'direct', touchedStateOfRia };
  if (hostMatches(host, SEARCH_HOSTS)) return { channel: 'other', detail: 'search', touchedStateOfRia };
  return { channel: 'other', detail: 'referral', touchedStateOfRia };
}

/** The "How did you hear about us?" options, as the form would show them. */
export const SELF_REPORT_OPTIONS: { value: string; label: string; channel: Channel | null; engine?: Engine }[] = [
  { value: 'chatgpt', label: 'ChatGPT', channel: 'ai_engine', engine: 'chatgpt' },
  { value: 'perplexity', label: 'Perplexity', channel: 'ai_engine', engine: 'perplexity' },
  { value: 'gemini', label: 'Gemini or a Google AI answer', channel: 'ai_engine', engine: 'gemini' },
  { value: 'copilot', label: 'Microsoft Copilot', channel: 'ai_engine', engine: 'copilot' },
  { value: 'claude', label: 'Claude', channel: 'ai_engine', engine: 'claude' },
  { value: 'state_of_ria', label: 'The State of RIA report', channel: 'state_of_ria' },
  { value: 'linkedin', label: 'LinkedIn', channel: 'linkedin' },
  { value: 'search', label: 'A search engine', channel: 'other' },
  { value: 'referral', label: 'A colleague or referral', channel: 'other' },
  { value: 'other', label: 'Something else', channel: 'other' },
  { value: 'not_sure', label: 'Not sure', channel: null },
];

export type Agreement = 'agree' | 'disagree' | 'observed_only';

export type Resolved = {
  channel: Channel;
  engine: Engine | null;
  aiObserved: boolean;
  aiSelfReported: boolean;
  aiSourced: boolean;
  agreement: Agreement;
  touchedStateOfRia: boolean;
};

export function resolveLeadSource(observed: Observed, selfReport: string | null | undefined): Resolved {
  const opt = SELF_REPORT_OPTIONS.find((o) => o.value === (selfReport ?? ''));
  const selfChannel = opt?.channel ?? null;
  const aiObserved = observed.channel === 'ai_engine';
  const aiSelfReported = selfChannel === 'ai_engine';
  const observedEngine = aiObserved ? (observed.detail as Engine) : null;
  const channel = selfChannel ?? observed.channel;
  const engine = aiSelfReported ? (opt?.engine ?? null) : observedEngine;
  const agreement: Agreement = selfChannel === null ? 'observed_only' : selfChannel === observed.channel ? 'agree' : 'disagree';
  return {
    channel,
    engine,
    aiObserved,
    aiSelfReported,
    aiSourced: aiObserved || aiSelfReported,
    agreement,
    touchedStateOfRia: observed.touchedStateOfRia || selfChannel === 'state_of_ria',
  };
}

/** One lead's attribution. Deliberately holds no name, email or firm. */
export type LeadAttribution = {
  leadId: string;
  createdMonth: string; // YYYY-MM
  firstTouch: FirstTouch;
  selfReport: string | null;
  /** Month the lead became a customer, set by hand at signing; null if not (yet). */
  customerMonth: string | null;
  isTest: boolean;
};

export type MonthRow = {
  month: string;
  leads: number;
  aiSourcedLeads: number;
  aiObservedLeads: number;
  aiSelfReportedLeads: number;
  byChannel: Record<Channel, number>;
  byEngine: Record<Engine, number>;
  stateOfRiaTouched: number;
  disagreements: number;
  newCustomers: number;
  newCustomersAiSourced: number;
};

function emptyRow(month: string): MonthRow {
  return {
    month,
    leads: 0,
    aiSourcedLeads: 0,
    aiObservedLeads: 0,
    aiSelfReportedLeads: 0,
    byChannel: { ai_engine: 0, state_of_ria: 0, linkedin: 0, other: 0 },
    byEngine: { chatgpt: 0, perplexity: 0, gemini: 0, copilot: 0, claude: 0 },
    stateOfRiaTouched: 0,
    disagreements: 0,
    newCustomers: 0,
    newCustomersAiSourced: 0,
  };
}

/**
 * The monthly view: leads by the month they arrived, and new customers by the month
 * they signed (a customer is counted in its signing month, not its lead month, so
 * the two columns sit side by side the way the GO asks). Same rules as the staged
 * SQL view v_website_lead_sources_monthly.
 */
export function monthlyLeadSources(leads: LeadAttribution[]): MonthRow[] {
  const rows = new Map<string, MonthRow>();
  const row = (m: string) => rows.get(m) ?? (rows.set(m, emptyRow(m)), rows.get(m)!);
  for (const l of leads) {
    const r = resolveLeadSource(classifyFirstTouch(l.firstTouch), l.selfReport);
    const m = row(l.createdMonth);
    m.leads += 1;
    m.byChannel[r.channel] += 1;
    if (r.aiSourced) m.aiSourcedLeads += 1;
    if (r.aiObserved) m.aiObservedLeads += 1;
    if (r.aiSelfReported) m.aiSelfReportedLeads += 1;
    if (r.aiSourced && r.engine) m.byEngine[r.engine] += 1;
    if (r.touchedStateOfRia) m.stateOfRiaTouched += 1;
    if (r.agreement === 'disagree') m.disagreements += 1;
    if (l.customerMonth) {
      const c = row(l.customerMonth);
      c.newCustomers += 1;
      if (r.aiSourced) c.newCustomersAiSourced += 1;
    }
  }
  return [...rows.values()].sort((a, b) => a.month.localeCompare(b.month));
}

/**
 * SYNTHETIC TEST FIXTURE. Not real visitors, not real leads, no personal data.
 * Three months, built to exercise every branch: each engine, utm vs referrer, the
 * State of RIA landing, LinkedIn, search, direct, a disagreement, a "not sure", and
 * customers that sign in a later month than they arrived.
 */
const OWN = 'tiqsi.ai';
const T = (
  id: number,
  createdMonth: string,
  referrer: string,
  landingPath: string,
  selfReport: string | null,
  customerMonth: string | null = null,
  utmSource?: string,
  utmCampaign?: string,
): LeadAttribution => ({
  leadId: `TEST-${String(id).padStart(3, '0')}`,
  createdMonth,
  firstTouch: { referrer, landingPath, utmSource, utmCampaign, ownHost: OWN },
  selfReport,
  customerMonth,
  isTest: true,
});

export const TEST_LEADS: LeadAttribution[] = [
  T(1, '2026-10', 'https://chatgpt.com/', '/rias', 'chatgpt', '2026-11', 'chatgpt.com'),
  T(2, '2026-10', 'https://www.perplexity.ai/search', '/rias/compliance', null),
  T(3, '2026-10', 'https://www.linkedin.com/feed/', '/state-of-ria-2026', 'linkedin'),
  T(4, '2026-10', 'https://www.google.com/', '/rias', 'search', '2026-10'),
  T(5, '2026-10', '', '/', 'referral'),
  T(6, '2026-11', '', '/state-of-ria-2026', 'state_of_ria', '2026-12'),
  T(7, '2026-11', 'https://gemini.google.com/', '/rias/ai-visibility', 'gemini'),
  T(8, '2026-11', 'https://www.google.com/', '/rias/pricing', 'chatgpt', '2026-12'),
  T(9, '2026-11', 'https://lnkd.in/abc', '/rias', 'not_sure'),
  T(10, '2026-11', 'https://copilot.microsoft.com/', '/rias', null),
  T(11, '2026-12', 'https://claude.ai/', '/rias/ai-visibility/chatgpt', 'claude'),
  T(12, '2026-12', '', '/rias', null, null, 'linkedin', 'state-of-ria-2026'),
  T(13, '2026-12', 'https://duckduckgo.com/', '/rias/compliance', 'other'),
  T(14, '2026-12', 'https://chat.openai.com/', '/state-of-ria-2026/methodology', null),
];
