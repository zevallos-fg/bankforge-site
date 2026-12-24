import { describe, expect, it } from 'vitest';
import { edgeMode, mayServe, refusalPage, testRecord } from './publish-gate';
import { spine } from './spine';

const test = testRecord(spine); const page = (slug: string) => test.pages.find((p) => p.slug === slug)!;
const withPub = (change: object) => ({ pages: test.pages.map((p) => (p.slug === '/rias' ? { ...p, publication: { ...p.publication!, ...change } } : p)) });

describe('the publish gate (GTM7.T4)', () => {
  it('serves a page whose current version was approved and then published', () => { expect(mayServe('/rias/', test)).toEqual({ ok: true, publication_id: 'test-publication' }); });
  it.each([
    ['a page with no publication', '/terms', test, 'not-published'], ['a page that is not on the spine', '/state-of-ria-2026', test, 'not-on-spine'], ['a newer version than the approved one', '/pricing', test, 'newer-version-not-approved'],
    ['a rejection', '/rias', withPub({ approval: { ...page('/rias').publication!.approval, decision: 'rejected' } }), 'not-approved'], ['an approval of another version', '/rias', withPub({ approval: { ...page('/rias').publication!.approval, asset_version_id: 'other' } }), 'not-approved'],
    ['a missing approval', '/rias', withPub({ approval: undefined }), 'not-approved'], ['a retired page', '/rias', withPub({ retired: true }), 'retired'],
  ])('refuses %s', (_n, path, rec, reason) => { expect(mayServe(path, rec as typeof test)).toMatchObject({ ok: false, reason }); });
  it('the committed export holds no publication: nothing real is approved yet, so every page is refused', () => { for (const p of spine.pages) expect(mayServe(p.slug, spine).ok, p.slug).toBe(false); });
  it('never opens a draft or a test record in production', () => { expect(edgeMode('draft', 'production')).toBe('live'); expect(edgeMode('test', 'production')).toBe('live'); expect(edgeMode('draft', 'preview')).toBe('draft'); expect(edgeMode('nonsense', 'preview')).toBe('live'); });
  it('tells a visitor nothing internal in production, and escapes the path', () => { const v = mayServe('/x', spine); if (v.ok) throw new Error(); expect(refusalPage('/x', v, false)).not.toMatch(/spine|draft|record/); expect(refusalPage('/"><script>', v, true)).not.toContain('<script>'); });
});
