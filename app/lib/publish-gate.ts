/**
 * The publish gate (GTM7.T4, D-GTM7-43). A page is served only from an edge.publication row that follows an approved
 * version, and only while that version is the current one. Everything else is refused, with the reason.
 *
 * PURE. proxy.ts applies it to every page request; the refusal goes to the log and into a header, and the monitor in
 * bank-audit-tool (scripts/edge-monitor.mjs) records it as an edge.exception row. This site holds no login that can
 * reach the Edge tables, and adding one is Fernando's (HR 102), so it cannot write that row itself.
 *
 * ON A PREVIEW ONLY, a reviewer can open a page that is not approved yet (?edge=draft), and see the allowed side with a
 * test record (?edge=test). In production neither does anything.
 */
import type { SpineExport } from './spine';

export type Verdict = { ok: true; publication_id: string } | { ok: false; reason: Refusal; what: string };
export type Refusal = 'not-on-spine' | 'not-published' | 'not-approved' | 'newer-version-not-approved' | 'retired';
export type EdgeMode = 'live' | 'draft' | 'test';

const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export function mayServe(path: string, record: Pick<SpineExport, 'pages'>): Verdict {
  const page = record.pages.find((p) => p.slug === clean(path));
  if (!page) return { ok: false, reason: 'not-on-spine', what: 'This page has no record on the Edge spine.' };
  const pub = page.publication;
  if (!pub) return { ok: false, reason: 'not-published', what: `Version ${page.version_no} has no publication record.` };
  if (pub.retired) return { ok: false, reason: 'retired', what: 'This page was retired.' };
  if (pub.approval?.decision !== 'approved' || !pub.approval.approval_id || pub.approval.asset_version_id !== pub.asset_version_id) return { ok: false, reason: 'not-approved', what: 'The publication record does not follow an approval of the same version.' };
  if (pub.asset_version_id !== page.asset_version_id) return { ok: false, reason: 'newer-version-not-approved', what: `Version ${page.version_no} is newer than the version that was approved.` };
  return { ok: true, publication_id: pub.publication_id };
}

/** The mode asked for, and 'live' always in production. */
export function edgeMode(asked: string | null | undefined, env: string | undefined): EdgeMode {
  return env !== 'production' && (asked === 'draft' || asked === 'test') ? asked : 'live';
}

/** Test data: one page published after an approval, one whose newer version is not approved. Never real rows. */
export function testRecord(real: Pick<SpineExport, 'pages'>): Pick<SpineExport, 'pages'> {
  const pub = (version: string) => ({ publication_id: 'test-publication', asset_version_id: version, published_hash: '0'.repeat(64), approval: { approval_id: 'test-approval', asset_version_id: version, decision: 'approved' as const, approver: 'test', approver_role: 'test', at: '2026-12-24T00:00:00Z' } });
  return { pages: real.pages.map((p) => (p.slug === '/rias' ? { ...p, publication: pub(p.asset_version_id) } : p.slug === '/pricing' ? { ...p, publication: pub('an-older-version') } : { ...p, publication: null })) };
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export function refusalPage(path: string, v: Extract<Verdict, { ok: false }>, preview: boolean): string {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Not published</title><body style="font:1.0625rem/1.5 system-ui,sans-serif;max-width:38rem;margin:4rem auto;padding:0 1.25rem;color:#1d1c1a"><h1 style="font-size:1.75rem">This page is not published</h1>${preview ? `<p>${esc(v.what)}</p><p>Preview only: <a href="${esc(path)}?edge=draft">open the draft</a>, or <a href="/rias?edge=test">see a page with a test approval</a>.</p>` : '<p>Please try again later.</p>'}</body></html>`;
}
