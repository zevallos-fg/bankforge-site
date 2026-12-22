import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { OFFER_PAGE } from './pricing';
import { ROUTES } from './site';
import { AUDIT_COPY, CLASS_AFTER, CLASS_OFFER, OFFERS } from '../components/WalkthroughForm';

/** GTM8.B.3 (GO d65c13b3): door 3, the Academy foundation class. */
const read = (p: string) => readFileSync(path.resolve(__dirname, '..', p), 'utf8');
const page = read('academy/page.tsx');
const lesson = read('academy/sample-lesson/page.tsx');
const form = read('components/WalkthroughForm.tsx');

describe('door 3', () => {
  it('the class has a listed page, a price-card link, a listed sample lesson and a form option', () => {
    expect(OFFER_PAGE[CLASS_OFFER]).toBe('/academy');
    for (const p of ['/academy', '/academy/sample-lesson']) expect(ROUTES.some((r) => r.path === p)).toBe(true);
    expect(OFFERS.some((o) => o.value === CLASS_OFFER)).toBe(true);
    expect(page).toContain(`offer="${CLASS_OFFER}"`);
  });

  it('names eleven modules (D-RES2-44) and says the class is not open', () => {
    expect(page.match(/\{ title: '/g)).toHaveLength(11);
    expect(page).toContain('the class is not open yet');
    expect(lesson).toContain('The class is not open yet');
  });

  it('prints no price, no $499, no competitor and no refund term of its own', () => {
    for (const s of [page, lesson].map((t) => t.replace(/\/\*\*[\s\S]*?\*\//g, ''))) {
      expect(s).not.toMatch(/\$\d|\b499\b|ICBA|BankersHub|Finseca|refund/i);
    }
  });

  it('a class applicant never reaches the review step or the broker-dealer sign-up message', () => {
    expect(AUDIT_COPY[CLASS_OFFER]).toBeUndefined();
    expect(form).toContain("step === 'application' && !forClass && next?.kind === 'audit'");
    expect(form).toContain('{forClass ? CLASS_AFTER : after[step]}');
    expect(CLASS_AFTER).toContain('not open yet');
  });

  it('the class price card leads to the class form, not to a review application', () => {
    const card = read('components/PricingTable.tsx');
    expect(card).toContain("isClass ? '/academy#apply'");
    expect(card).toContain("{isClass ? 'Tell me when it opens' : cta.label}");
  });

  it('a class applicant is not required to give a firm, a website or an asset band', () => {
    expect(form).toContain("required: step === 'application' && !forClass");
    expect(form).toContain("step === 'application' && !forClass && (");
  });
});
