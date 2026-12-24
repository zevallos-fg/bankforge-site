import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { spine, brandCard, pageRecord, themeVars, themeNames, themeStylesheet } from './spine';

const root = path.resolve(__dirname, '..', '..');
const sha = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex');
// The spine stores the source as git holds it (LF). A Windows checkout may carry CRLF.
const lf = (s: string) => s.replace(/\r\n/g, '\n');

/**
 * The 16 pages of tenant 1 at v1 (migration 748), plus the five GTM8.B.1 added (GO 8e1b2eb8):
 * the two State of RIA drafts brought into the page system and the three new front-door
 * pages. Every one must be on the spine.
 */
const ROUTES = ['/', '/ai-visibility', '/banks', '/banks/ai-visibility', '/banks/compliance', '/banks/compliance/reg-dd',
  '/insights', '/insights/bank-ai-score', '/pricing', '/privacy', '/rias', '/rias/ai-visibility',
  '/rias/ai-visibility/chatgpt', '/rias/compliance', '/rias/pricing', '/terms',
  '/state-of-ria-2026', '/state-of-ria-2026/methodology', '/apply', '/rias/edge-site', '/academy',
  // GTM8.B.2 (GO 797f0e90): door 2.
  '/rias/watch', '/rias/annual-review',
  // GTM8.B.3 (GO d65c13b3): door 3's sample lesson.
  '/academy/sample-lesson'];

describe('spine export (GTM7.T3)', () => {
  it('names every one of the 24 routes, once', () => {
    expect(spine.pages.map((p) => p.slug).sort()).toEqual([...ROUTES].sort());
  });

  it('each route source is byte-identical to the source of the version the export names', () => {
    for (const p of spine.pages) {
      const onDisk = lf(readFileSync(path.join(root, p.source_path), 'utf8'));
      expect(sha(onDisk), `${p.slug} (${p.source_path}) differs from ${p.asset_version_id}`).toBe(p.source_sha256);
    }
  });

  it('the brand card file is the brief body the export names', () => {
    const body = JSON.stringify(JSON.parse(lf(readFileSync(path.join(root, 'app/spine/brand-card.json'), 'utf8'))));
    expect(sha(body)).toBe(spine.brand_card.body_sha256);
  });

  it('every template a page names is defined in the brand card', () => {
    for (const p of spine.pages) expect(Object.keys(brandCard.templates)).toContain(p.template_ref);
  });

  it('a theme switch is a data change: every theme defines the same variables', () => {
    const [first, ...rest] = themeNames();
    for (const n of rest) expect(Object.keys(themeVars(n)).sort()).toEqual(Object.keys(themeVars(first)).sort());
    expect(themeNames()).toContain(brandCard.active_theme);
    expect(themeStylesheet()).toContain('html[data-theme="evergreen"]');
  });

  it('looks a record up with or without a trailing slash, and returns null off the spine', () => {
    expect(pageRecord('/rias/')?.slug).toBe('/rias');
    expect(pageRecord('/not-a-page')).toBeNull();
  });
});
