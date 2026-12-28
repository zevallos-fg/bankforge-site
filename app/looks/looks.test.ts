import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import * as copy from './copy';
import { CLASS_REFUND_LINE, CONTRACT_COLUMNS } from '../lib/pricing';
import { STAGED_OFFER_ROWS } from '../lib/offer-staged';

/** GTM8.D.4a: what every look must keep, whichever one is picked. */
const here = (p: string) => readFileSync(path.resolve(__dirname, p), 'utf8');
const words = JSON.stringify([copy.HERO, copy.READ, copy.MARKS, copy.AI, copy.PEERS, copy.STEPS, copy.OFFER_LINE, copy.EDGE, copy.APPLY, copy.LEGAL, copy.PAGES, copy.LOOK_IDEA]);
const source = ['copy.ts', 'parts.tsx', 'ReadDemo.tsx', 'Proof.tsx', '[look]/page.tsx', '[look]/[page]/page.tsx'].map(here).join('\n');

describe('the three looks', () => {
  it('prints no corpus count and says peer benchmarked', () => {
    for (const s of [source, here('../llms.txt/route.ts')]) {
      expect(s).not.toMatch(/14,?856|4,?312|4,?374|15,?015|MEASURED|What we measure against/);
    }
    expect(copy.PEERS.body).toMatch(/^Peer benchmarked/);
    expect(source + words).not.toMatch(/eight (short )?questions/i);
  });

  it('states no price of its own beyond the ruled credit line', () => {
    const own = words.replaceAll('$2,000', '');
    expect(own).not.toMatch(/\$\d/);
  });

  it('says no refunds above the Academy button, on the front door and on the class page', () => {
    expect(copy.PAGES.academy.refund).toBe(CLASS_REFUND_LINE);
    const card = here('parts.tsx');
    expect(card.indexOf('{CLASS_REFUND_LINE}')).toBeGreaterThan(-1);
    expect(card.indexOf('{CLASS_REFUND_LINE}')).toBeLessThan(card.indexOf("? 'See what you get' : 'Apply'}"));
    const page = here('[look]/[page]/page.tsx');
    expect(page.indexOf('{c.refund &&')).toBeLessThan(page.indexOf('<Row><Btn href="#apply">{act}</Btn></Row>'));
  });

  it('gives the Academy no access length and no opening date, and lists eleven modules', () => {
    expect(JSON.stringify(copy.PAGES.academy)).not.toMatch(/\d+ (days|months|weeks)|lifetime|January|February|March|2027/i);
    expect(copy.PAGES.academy.inside.items).toHaveLength(11);
    const old = here('../academy/page.tsx');
    for (const m of copy.PAGES.academy.inside.items) expect(old).toContain(m.title);
  });

  it('asks questions for counsel and never concludes', () => {
    expect(words).not.toMatch(/violat|illegal|unlawful|non-?compliant|you must|deficien/i);
    for (const m of copy.MARKS) expect(m.ask).toMatch(/\?/);
  });

  it('avoids the tells: dashes, exclamation marks and hype', () => {
    expect(words).not.toMatch(/[\u2014\u2013!]| - |seamless|unlock|supercharge|leverage|cutting[- ]edge|world[- ]class|effortless|empower/i);
  });

  it('labels every made-up thing as made up', () => {
    expect(source).toContain('Sample page. Not a real firm.');
    expect(source).toContain('Sample answer. Not a real result.');
    expect(source).toContain('Illustration, not real data.');
    expect(source).toContain('Sample. Not real data.');
    expect(source).toContain('Sample approval record.');
  });

  it('keeps headlines short', () => {
    for (const h of [...Object.values(copy.HERO), copy.READ, copy.AI, copy.PEERS, copy.EDGE, copy.APPLY, ...Object.values(copy.PAGES)]) {
      expect(h.title.split(/\s+/).length, h.title).toBeLessThanOrEqual(10);
    }
  });

  it('uses one button component, and every offer has a line', () => {
    expect(source.match(/className=\{?['"`]btn(?!-row)/g) ?? []).toHaveLength(1);
    for (const r of STAGED_OFFER_ROWS) expect(copy.OFFER_LINE[r.sku_code], r.sku_code).toBeTruthy();
    expect(CONTRACT_COLUMNS.length).toBeGreaterThan(0);
  });

  it('records a licence for every image, and a design file for every look', () => {
    const dir = path.resolve(__dirname, '../../public/looks');
    const lic = readFileSync(path.join(dir, 'LICENSES.md'), 'utf8');
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.webp'))) expect(lic, f).toContain(f);
    for (const l of copy.LOOKS) expect(existsSync(path.resolve(__dirname, `../../design/DESIGN-${l}.md`))).toBe(true);
  });

  it('shows documents and one stone close-up on the combined look, and no place (D-HQ5-76)', () => {
    const page = here('[look]/page.tsx'); const fit = page.slice(page.indexOf('function Fit('), page.indexOf('function Cornerstone('));
    const css = here('looks.css').split('\n').filter((l) => /\[data-look='fit'\]|^\s*\.(k|f|g)-/.test(l)).join('\n');
    for (const f of ['wall', 'gate', 'ridge', 'terrace', 'office', 'print-']) expect(fit).not.toContain(`/looks/${f}`);
    // a rule replaced further down still names its old picture: only the last one for each page counts
    for (const p of ['watch', 'annual-review', 'academy']) expect([...css.matchAll(new RegExp(`${p}'\\][^{]*\\{ --pic: url\\(/looks/([a-z-]+)`, 'g'))].pop()?.[1]).toMatch(/^(ground|brief)-dark$/);
    expect(css.match(/stone-joint/g)).toHaveLength(1);
  });

  it('is not indexed', () => {
    expect(here('grounds/page.tsx')).toContain('index: false');
    expect(here('[look]/layout.tsx')).toContain('index: false');
    expect(here('page.tsx')).toContain('index: false');
  });
});

describe('where the looks are served', () => {
  const at = async (env: string | undefined) => {
    const was = process.env.VERCEL_ENV;
    if (env === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = env;
    try {
      const { default: config } = await import('../../next.config');
      return ((await config.redirects?.()) ?? []).filter((r) => r.destination.startsWith('/looks')).map((r) => r.source);
    } finally {
      if (was === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = was;
    }
  };
  it('never redirects a public page to /looks: the pages carry the look themselves (GTM9.D.1)', async () => {
    expect(await at('preview')).toEqual([]);
    expect(await at('production')).toEqual([]);
    expect(await at(undefined)).toEqual([]);
  });
  it('the first button on the front door is Annual Review (Fernando 2026-12-24)', () => {
    const hero = readFileSync('app/looks/[look]/page.tsx', 'utf8').split('k-hero')[1]; const first = /<Btn href="([^"]+)">([^<]+)</.exec(hero);
    expect(first?.slice(1)).toEqual(['/looks/fit?offer=forge-ria-annual-review#apply', 'Apply for Annual Review']);
    const home = readFileSync('app/page.tsx', 'utf8').split('k-hero')[1]; const real = /<Btn href="([^"]+)">([^<]+)</.exec(home);
    expect(real?.slice(1)).toEqual(['/apply?offer=forge-ria-annual-review', 'Apply for Annual Review']);
  });
  it('no public page prints a corpus count, and Done-for is not sold anywhere (GTM9.P.1)', () => {
    for (const p of ['page', 'banks/page', 'ai-visibility/page', 'banks/ai-visibility/page', 'rias/page', 'rias/ai-visibility/page', 'rias/ai-visibility/chatgpt/page'])
      expect(readFileSync(`app/${p}.tsx`, 'utf8'), p).not.toMatch(/MEASURED|23,?011|14,?856|4,?312|4,?374|15,?015/);
    const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
    for (const f of walk('app').filter((x) => /\.(tsx|css|ts)$/.test(x) && !x.endsWith('.test.ts') && !x.endsWith('offer-staged.ts'))) expect(readFileSync(f, 'utf8'), f).not.toMatch(/done-?for|19,?999/i);
  });
});
