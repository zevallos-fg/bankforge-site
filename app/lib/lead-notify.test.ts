import { describe, it, expect } from 'vitest';
import { leadEmailHtml, notifyLead, escapeHtml } from './lead-notify';

const lead = { email: 'a@b.co', name: '<script>x</script>', institution: 'Firm & Co', lane: 'ria', message: null };

describe('lead notice (GTM7.T3)', () => {
  it('escapes every caller field', () => {
    const html = leadEmailHtml(lead, '2026-12-13T00:00:00Z');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).toContain('Firm &amp; Co');
    expect(escapeHtml(`"'`)).toBe('&quot;&#39;');
  });
  it('a missing key is not_configured, never a throw', async () => {
    expect(await notifyLead(lead, {})).toBe('not_configured');
  });
  it('a provider error is failed; a clean send is sent', async () => {
    expect(await notifyLead(lead, {}, async () => ({ error: 'no' }))).toBe('failed');
    expect(await notifyLead(lead, {}, async () => { throw new Error('x'); })).toBe('failed');
    let to = '';
    expect(await notifyLead(lead, {}, async (a) => { to = a.to; return {}; })).toBe('sent');
    expect(to).toBe('outreach@bankforge.ai');
  });
});
