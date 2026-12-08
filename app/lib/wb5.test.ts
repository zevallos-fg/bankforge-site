import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  LEAD_SOURCE_CAPTURE_ENABLED,
  LEAD_SOURCES_PATH,
  SELF_REPORT_OPTIONS,
  TEST_LEADS,
  classifyFirstTouch,
  monthlyLeadSources,
  resolveLeadSource,
} from './lead-source';
import { NOINDEX_ROUTES, ROUTES } from './site';

/** GTM5.WB.5 (GO a1bc5f12, D-GTM5-87): lead-source capture design, test data only. */
const own = 'tiqsi.ai';
const ft = (referrer: string, landingPath = '/rias', utmSource?: string, utmCampaign?: string) =>
  classifyFirstTouch({ referrer, landingPath, utmSource, utmCampaign, ownHost: own });

describe('first-touch classifier', () => {
  it('names each AI engine from its referrer host', () => {
    expect(ft('https://chatgpt.com/')).toMatchObject({ channel: 'ai_engine', detail: 'chatgpt' });
    expect(ft('https://chat.openai.com/c/1')).toMatchObject({ channel: 'ai_engine', detail: 'chatgpt' });
    expect(ft('https://www.perplexity.ai/search?q=x')).toMatchObject({ channel: 'ai_engine', detail: 'perplexity' });
    expect(ft('https://gemini.google.com/app')).toMatchObject({ channel: 'ai_engine', detail: 'gemini' });
    expect(ft('https://copilot.microsoft.com/')).toMatchObject({ channel: 'ai_engine', detail: 'copilot' });
    expect(ft('https://claude.ai/chat/1')).toMatchObject({ channel: 'ai_engine', detail: 'claude' });
  });

  it('reads the utm tag an engine appends even with no referrer', () => {
    expect(ft('', '/rias', 'chatgpt.com')).toMatchObject({ channel: 'ai_engine', detail: 'chatgpt' });
  });

  it('keeps google.com as search: an AI Overview cannot be told apart by referrer', () => {
    expect(ft('https://www.google.com/')).toMatchObject({ channel: 'other', detail: 'search' });
  });

  it('LinkedIn by host or utm; State of RIA by landing page when nothing else names the source', () => {
    expect(ft('https://www.linkedin.com/feed/')).toMatchObject({ channel: 'linkedin' });
    expect(ft('https://lnkd.in/x')).toMatchObject({ channel: 'linkedin' });
    expect(ft('', '/rias', 'linkedin')).toMatchObject({ channel: 'linkedin' });
    expect(ft('', '/state-of-ria-2026')).toMatchObject({ channel: 'state_of_ria', touchedStateOfRia: true });
    // arrival channel wins; the download is still recorded
    expect(ft('https://www.linkedin.com/', '/state-of-ria-2026')).toMatchObject({ channel: 'linkedin', touchedStateOfRia: true });
  });

  it('own host and no referrer read as direct; an unknown site as referral', () => {
    expect(ft('https://tiqsi.ai/rias')).toMatchObject({ channel: 'other', detail: 'direct' });
    expect(ft('')).toMatchObject({ channel: 'other', detail: 'direct' });
    expect(ft('https://example.org/post')).toMatchObject({ channel: 'other', detail: 'referral' });
    expect(ft('not a url')).toMatchObject({ channel: 'other', detail: 'direct' });
  });
});

describe('observed vs self-reported', () => {
  it('the answer sets the channel, but AI-sourced counts either signal and a disagreement is kept', () => {
    const r = resolveLeadSource(ft('https://www.google.com/'), 'chatgpt');
    expect(r).toMatchObject({ channel: 'ai_engine', engine: 'chatgpt', aiObserved: false, aiSelfReported: true, aiSourced: true, agreement: 'disagree' });
  });

  it('"not sure" and no answer fall back to the observed channel', () => {
    expect(resolveLeadSource(ft('https://claude.ai/'), 'not_sure')).toMatchObject({ channel: 'ai_engine', engine: 'claude', agreement: 'observed_only' });
    expect(resolveLeadSource(ft('https://lnkd.in/x'), null)).toMatchObject({ channel: 'linkedin', agreement: 'observed_only' });
  });

  it('every answer option maps to one of the four GO channels or to none', () => {
    for (const o of SELF_REPORT_OPTIONS) expect([null, 'ai_engine', 'state_of_ria', 'linkedin', 'other']).toContain(o.channel);
  });
});

describe('monthly view on the test fixture', () => {
  const months = monthlyLeadSources(TEST_LEADS);

  it('conserves leads and customers: every lead counted once, every customer once', () => {
    expect(months.reduce((s, m) => s + m.leads, 0)).toBe(TEST_LEADS.length);
    expect(months.reduce((s, m) => s + m.newCustomers, 0)).toBe(TEST_LEADS.filter((l) => l.customerMonth).length);
    for (const m of months) {
      expect(Object.values(m.byChannel).reduce((a, b) => a + b, 0)).toBe(m.leads);
      expect(m.aiSourcedLeads).toBeLessThanOrEqual(m.aiObservedLeads + m.aiSelfReportedLeads);
      expect(m.aiSourcedLeads).toBeGreaterThanOrEqual(Math.max(m.aiObservedLeads, m.aiSelfReportedLeads));
      expect(Object.values(m.byEngine).reduce((a, b) => a + b, 0)).toBe(m.aiSourcedLeads);
      expect(m.newCustomersAiSourced).toBeLessThanOrEqual(m.newCustomers);
    }
  });

  it('counts a customer in its signing month, not its lead month', () => {
    const dec = months.find((m) => m.month === '2026-12')!;
    expect(dec.newCustomers).toBe(2);
    expect(dec.newCustomersAiSourced).toBe(1); // TEST-008 said ChatGPT; TEST-006 said State of RIA
    expect(months.map((m) => m.month)).toEqual(['2026-10', '2026-11', '2026-12']);
  });

  it('pinned numbers for the fixture', () => {
    expect(months.map((m) => [m.month, m.leads, m.aiSourcedLeads, m.disagreements, m.newCustomers])).toEqual([
      ['2026-10', 5, 2, 0, 1],
      ['2026-11', 5, 3, 1, 1],
      ['2026-12', 4, 2, 0, 2],
    ]);
  });
});

describe('no real personal data, nothing live', () => {
  it('the fixture is synthetic and carries no email, name or firm field', () => {
    for (const l of TEST_LEADS) {
      expect(l.isTest).toBe(true);
      expect(l.leadId).toMatch(/^TEST-\d{3}$/);
      expect(JSON.stringify(l)).not.toContain('@');
      expect(Object.keys(l).sort()).toEqual(['createdMonth', 'customerMonth', 'firstTouch', 'isTest', 'leadId', 'selfReport']);
    }
  });

  it('capture is off, and no route, form or layout imports the lead-source module', () => {
    expect(LEAD_SOURCE_CAPTURE_ENABLED).toBe(false);
    const appDir = join(__dirname, '..');
    const allowed = new Set([
      join(appDir, 'internal', 'lead-sources', 'page.tsx'),
      join(appDir, 'lib', 'lead-source.ts'),
      join(appDir, 'lib', 'wb5.test.ts'),
    ]);
    const importers: string[] = [];
    const walk = (d: string) => {
      for (const n of readdirSync(d)) {
        const p = join(d, n);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.tsx?$/.test(n) && !allowed.has(p) && /lead-source['"]/.test(readFileSync(p, 'utf8'))) importers.push(p);
      }
    };
    walk(appDir);
    expect(importers).toEqual([]);
  });

  it('the page is noindex, out of the sitemap, carries the DRAFT banner and is linked from nowhere', () => {
    expect((NOINDEX_ROUTES as readonly string[]).includes(LEAD_SOURCES_PATH)).toBe(true);
    expect(ROUTES.some((r) => (r.path as string) === LEAD_SOURCES_PATH)).toBe(false);
    const appDir = join(__dirname, '..');
    const page = readFileSync(join(appDir, 'internal', 'lead-sources', 'page.tsx'), 'utf8');
    expect(page).toContain('robots: { index: false, follow: false }');
    expect(page).toContain('<DraftBanner />');
    expect(page).toContain('TEST DATA ONLY');
    const own = new Set([join(appDir, 'lib', 'lead-source.ts'), join(appDir, 'lib', 'site.ts'), join(appDir, 'lib', 'wb5.test.ts')]);
    const linking: string[] = [];
    const walk = (d: string) => {
      for (const n of readdirSync(d)) {
        const p = join(d, n);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx?|txt)$/.test(n) && !own.has(p) && readFileSync(p, 'utf8').includes('/internal/lead-sources')) linking.push(p);
      }
    };
    walk(appDir);
    expect(linking).toEqual([]);
  });
});
