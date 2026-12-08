import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  GLOSSARY_FAQS,
  GLOSSARY_PATH,
  GLOSSARY_TERMS,
  breadcrumbJsonLd,
  definedTermSetJsonLd,
} from './glossary';
import { faqJsonLd } from '../components/FaqBlock';
import { NOINDEX_ROUTES, ROUTES } from './site';

/** GTM5.WB.4 (GO a1bc5f12, D-GTM5-87): the glossary DRAFT. */
describe('glossary draft', () => {
  it('is noindex and kept out of the sitemap until Fernando reviews it', () => {
    expect((NOINDEX_ROUTES as readonly string[]).includes(GLOSSARY_PATH)).toBe(true);
    expect(ROUTES.some((r) => (r.path as string) === GLOSSARY_PATH)).toBe(false);
  });

  it('carries the DRAFT banner and noindex metadata', () => {
    const page = readFileSync(join(__dirname, '..', 'rias', 'glossary', 'page.tsx'), 'utf8');
    expect(page).toContain('robots: { index: false, follow: false }');
    expect(page).toContain('<DraftBanner />');
  });

  it('is not linked from any other page', () => {
    const appDir = join(__dirname, '..');
    const own = new Set([
      join(appDir, 'rias', 'glossary', 'page.tsx'),
      join(appDir, 'lib', 'glossary.ts'),
      join(appDir, 'lib', 'site.ts'),
      join(appDir, 'lib', 'wb4.test.ts'),
    ]);
    const linking: string[] = [];
    const walk = (d: string) => {
      for (const n of readdirSync(d)) {
        const p = join(d, n);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx?|txt)$/.test(n) && !own.has(p) && readFileSync(p, 'utf8').includes('/rias/glossary')) linking.push(p);
      }
    };
    walk(appDir);
    expect(linking).toEqual([]);
  });

  it('every term has a unique slug, a definition and a named source', () => {
    const slugs = GLOSSARY_TERMS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const t of GLOSSARY_TERMS) {
      expect(t.definition.length).toBeGreaterThan(40);
      expect(t.source.label.length).toBeGreaterThan(0);
      expect(t.source.url).toMatch(/^https?:\/\//);
    }
  });

  it('carries every seed term from the WB.3 page map (page 9)', () => {
    const names = GLOSSARY_TERMS.map((t) => t.term.toLowerCase()).join(' | ');
    for (const seed of [
      'marketing rule', 'advertisement', 'testimonial', 'endorsement', 'promoter',
      'third-party rating', 'hypothetical performance', 'extracted performance',
      'predecessor performance', 'gross and net performance', 'item 5.l', 'part 2a',
      'form crs', 'chief compliance officer', 'books and records', 'off-channel',
      'ai visibility', 'ai seo', 'ai overview', 'answer engine', 'llms.txt',
      'oai-searchbot', 'robots.txt',
    ]) {
      expect(names).toContain(seed);
    }
  });

  it('DefinedTermSet JSON-LD carries exactly the visible terms', () => {
    const ld = definedTermSetJsonLd();
    expect(ld['@type']).toBe('DefinedTermSet');
    expect(ld.hasDefinedTerm.map((d) => d.name)).toEqual(GLOSSARY_TERMS.map((t) => t.term));
    expect(ld.hasDefinedTerm.map((d) => d.description)).toEqual(GLOSSARY_TERMS.map((t) => t.definition));
  });

  it('FAQPage JSON-LD is built from the visible questions', () => {
    const ld = faqJsonLd(GLOSSARY_FAQS);
    expect(ld.mainEntity.map((q) => q.name)).toEqual(GLOSSARY_FAQS.map((f) => f.q));
  });

  it('BreadcrumbList runs Home > Investment advisers > Glossary', () => {
    const ld = breadcrumbJsonLd();
    expect(ld.itemListElement.map((i) => i.name)).toEqual(['Home', 'Investment advisers', 'Glossary']);
    expect(ld.itemListElement.map((i) => i.position)).toEqual([1, 2, 3]);
  });

  it('copy passes the Tiqsi word rules and the RIA gate word scan', () => {
    const copy = [
      ...GLOSSARY_TERMS.map((t) => `${t.term} ${t.definition}`),
      ...GLOSSARY_FAQS.map((f) => `${f.q} ${f.a}`),
    ].join('\n').toLowerCase();
    for (const banned of [
      'generative engine optimization', ' geo ', 'corpus', 'proprietary',
      'violat', 'illegal', 'unlawful', 'you must', 'required to', 'non-compliant',
      'guarantee', 'ensure', 'exam-ready', 'certif', 'endorsed by',
    ]) {
      expect(copy).not.toContain(banned);
    }
  });
});
