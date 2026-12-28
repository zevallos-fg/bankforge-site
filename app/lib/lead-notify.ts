import { Resend } from 'resend';

/**
 * Tell a person that a walkthrough request landed (GTM7.T3, GO 1ed64224).
 *
 * WHY. GTM7.T.1 (d5aa85fd) found the walkthrough route wrote a row and emailed nobody:
 * no mail call on main and no trigger on `website_demo_requests`. A lead nobody hears
 * about is the same as no lead, so the route now sends one email after the row lands.
 *
 * WHAT IT NEVER DOES.
 *  - It never runs before the row is written, so an email cannot exist without a row.
 *  - It never fails the request: the row is the record, the email is the notice. A
 *    missing key or a send error is reported in the return value, never thrown.
 *  - It never prints a credential value; a missing one is named.
 *  - Every caller-supplied field is HTML-escaped (the old /api/waitlist route was not).
 */
export const LEAD_NOTIFY_TO = 'outreach@bankforge.ai';
export const LEAD_NOTIFY_KEY_VAR = 'RESEND_API_KEY' as const;

export type LeadNotice = {
  email: string;
  name: string | null;
  institution: string | null;
  lane: string;
  message: string | null;
};

export type NotifyResult = 'sent' | 'not_configured' | 'failed';

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** PURE. The email body, every field escaped. */
export function leadEmailHtml(n: LeadNotice, at: string): string {
  const row = (k: string, v: string | null | undefined) =>
    `<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v ?? '(blank)')}</p>`;
  return [
    '<h2>New walkthrough request</h2>',
    row('Email', n.email),
    row('Name', n.name),
    row('Institution', n.institution),
    row('Lane', n.lane),
    row('Message', n.message),
    row('Received', at),
    '<p>The row is in public.website_demo_requests.</p>',
  ].join('\n');
}

export async function notifyLead(
  n: LeadNotice,
  env: Record<string, string | undefined> = process.env,
  send?: (args: { from: string; to: string; subject: string; html: string }) => Promise<{ error?: unknown } | void>,
): Promise<NotifyResult> {
  const key = env[LEAD_NOTIFY_KEY_VAR] || '';
  if (!key && !send) {
    console.warn(`[lead-notify] WARNING: ${LEAD_NOTIFY_KEY_VAR} is not set in this environment; the row landed, no email was sent.`);
    return 'not_configured';
  }
  const args = {
    from: 'Tiqsi site <onboarding@resend.dev>',
    to: LEAD_NOTIFY_TO,
    subject: `Walkthrough request (${n.lane}) - ${n.institution || n.email}`.slice(0, 180),
    html: leadEmailHtml(n, new Date().toISOString()),
  };
  try {
    const out = send ? await send(args) : await new Resend(key).emails.send(args);
    if (out && (out as { error?: unknown }).error) {
      console.warn('[lead-notify] WARNING: the email provider refused the send.');
      return 'failed';
    }
    return 'sent';
  } catch {
    console.warn('[lead-notify] WARNING: the email send threw.');
    return 'failed';
  }
}
