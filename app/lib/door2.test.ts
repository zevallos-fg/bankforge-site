import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { OFFER_PAGE, PAID_CREDIT_LINE } from './pricing';
import { ROUTES } from './site';
import { AUDIT_COPY, OFFERS } from '../components/WalkthroughForm';

/** GTM8.B.2 (GO 797f0e90): door 2, Watch and Annual Review. */
const read = (p: string) => readFileSync(path.resolve(__dirname, '..', p), 'utf8');
const pages = { 'forge-ria-watch': 'rias/watch/page.tsx', 'forge-ria-annual-review': 'rias/annual-review/page.tsx' };

describe('door 2', () => {
  it('each offer has a listed page, a form option and its own step 3', () => {
    for (const sku of Object.keys(pages)) {
      expect(ROUTES.some((r) => r.path === OFFER_PAGE[sku])).toBe(true);
      expect(OFFERS.some((o) => o.value === sku)).toBe(true);
      expect(AUDIT_COPY[sku]).toBeDefined();
    }
  });

  it('each page preselects its own offer and links to the other', () => {
    expect(read(pages['forge-ria-watch'])).toContain('offer="forge-ria-watch"');
    expect(read(pages['forge-ria-watch'])).toContain('href="/rias/annual-review"');
    expect(read(pages['forge-ria-annual-review'])).toContain('offer="forge-ria-annual-review"');
    expect(read(pages['forge-ria-annual-review'])).toContain('href="/rias/watch"');
  });

  it('states both credits from the shared constants, and no price of its own', () => {
    expect(PAID_CREDIT_LINE).toBe('After the first 20, the $2,000 fee for a Simple Review is credited toward Watch or Annual Review if booked within 90 days.');
    for (const p of Object.values(pages)) {
      expect(read(p)).toMatch(/\{TEASER_CREDIT_LINE\} \{PAID_CREDIT_LINE\}/);
      expect(read(p)).not.toMatch(/\$\d/);
    }
  });
});
