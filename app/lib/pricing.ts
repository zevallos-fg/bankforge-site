/**
 * The ONLY place the site learns what anything costs.
 *
 * Prices are read at build time from `public.v_sku_catalog_public`, the view
 * fixed by the TW1 CONTRACT. There is deliberately no literal price anywhere in
 * this repo: the previous site carried them in five files and they drifted into
 * two different founding-rate expiries, one of which had already lapsed while
 * still being advertised (TD-SITE-FOUNDING-RATE-EXPIRY-CONTRADICTS-AND-HAS-LAPSED,
 * 0a63cda0).
 *
 * If the view cannot be read, the pricing sections say so and invite a
 * conversation. They NEVER fall back to a remembered number — a stale price
 * rendered confidently is the exact failure this module exists to prevent.
 */

/** One displayable SKU row. Mirrors the CONTRACT column list, in order. */
export interface SkuRow {
  sku_code: string;
  family: 'edge' | 'forge' | string;
  lane: 'ria' | 'bd' | 'bank' | string;
  slot: number;
  product_name: string;
  tier_key: string | null;
  tier_label: string | null;
  billing_unit: 'one_time' | 'month' | 'quarter' | 'year' | string;
  price_founding_usd: number | null;
  price_standard_usd: number | null;
  display_rule: 'exact' | 'starts_at' | 'by_quote' | string;
  site_status: 'early_access' | 'book_walkthrough' | 'waitlist' | 'live' | string;
  display_order: number;
  effective_from: string;
}

/** The CONTRACT column list, in order. Used to detect a contract drift. */
export const CONTRACT_COLUMNS: readonly (keyof SkuRow)[] = [
  'sku_code',
  'family',
  'lane',
  'slot',
  'product_name',
  'tier_key',
  'tier_label',
  'billing_unit',
  'price_founding_usd',
  'price_standard_usd',
  'display_rule',
  'site_status',
  'display_order',
  'effective_from',
] as const;

export interface PricingResult {
  /** True only when the view was read AND returned at least one row. */
  bound: boolean;
  rows: SkuRow[];
  /** Human-readable reason when `bound` is false. Rendered nowhere; logged. */
  reason: string | null;
  /** Column names the view returned that the contract does not name, and vice versa. */
  columnDiff: { missing: string[]; unexpected: string[] } | null;
}

/** Shown wherever a price would be, when the registry could not be read. */
export const PRICING_UNAVAILABLE_MESSAGE =
  'Pricing is being updated — request a walkthrough';

// getPricing() lives in ./pricing-server.ts (WEB2.A.1): it holds the server-only
// credential, and this module is imported by client components, so it must not.

// ─── Availability: coming later / coming soon (WEB2.A.1, D-WEB2-1 63aa7a80) ────

/**
 * Lanes whose products are on the site by name but not for sale yet.
 *
 *  - bank: "Coming later". Bank go-to-market is paused; the pages stay up with no
 *    prices and a waitlist (D-GTMR-31 45c9a547). Bank DATA collection is unaffected.
 *  - bd: "Coming soon". Broker-Dealer Simple shows without a price until LGL confirms
 *    the attorney's FINRA 2210 disclaimer scope (HR 47(b); D-GTMR-30 4fa33135).
 *
 * The registry already returns NULL prices for both (migration 675). This list is
 * the display half of the same ruling, so a bank row can never render "Custom
 * pricing" as though it were on sale and quoted.
 */
export const AVAILABILITY_LABEL: Record<string, string> = {
  bank: 'Coming later',
  bd: 'Coming soon',
};

/** The availability label for a row, or null when the row is on sale. */
export function availabilityLabel(row: SkuRow): string | null {
  return AVAILABILITY_LABEL[row.lane] ?? null;
}

/**
 * Belt and braces for the same ruling. A row in a not-yet-for-sale lane never
 * carries a price into the page, even if the view were to return one. Applied in
 * getPricing() to every row, so no page, table or llms.txt line can print it.
 */
export function withholdUnpublishedPrices(row: SkuRow): SkuRow {
  if (availabilityLabel(row) === null) return row;
  return { ...row, price_founding_usd: null, price_standard_usd: null };
}

/**
 * One-line scope shown under a product name, where the name alone does not say it.
 * forge-ria-3 follows D-GTM5-5 (34fee543): the union of the two Simples.
 * Wording passed the RIA compliance gate (HR 9) in WEB2.A.1.
 */
export const SKU_SCOPE: Record<string, string> = {
  // Group 1 (D-GTM5-76 3f1410c0; Annual Review price D-GTM6-2 9835030a). Wording
  // checked against the RIA compliance gate (HR 9) in GTM5.WB.1.
  'forge-ria-watch':
    'What changed on your website and in your Form ADV, every month, and whether AI assistants name your firm. Paid annually, up front.',
  'forge-ria-annual-review':
    'Everything in Watch, plus a reviewed read of your public communications against the SEC Marketing Rule, an exam file, and comparisons with peers, published enforcement precedent and what changed during the year. Paid annually, up front.',
  'forge-ria-simple-review':
    'A one-time reviewed read of your public website against the SEC Marketing Rule.',
  // GTM8.B.1 (GO 8e1b2eb8): the three offers the front door adds. Wording run through the
  // Edge gate (RIA compliance gate v1.6 rules) in that leg.
  'edge-ria-site':
    'We build your new website for you. Your own words are moved over, each page is read against the SEC Marketing Rule, and you approve each page before it goes live. The price is for year one and depends on how many core pages the site has.',
  'academy-ria-foundation':
    'AI in Regulated Industries: a self-paced online class on using AI in compliance work, checking what it gives you, and showing how you did it. Written lessons with exercises and downloads.',
  'aivis-ria-firm':
    'We ask ChatGPT, Perplexity and Google AI Overviews the questions a prospect would ask, every day, and record whether they name your firm. Up to 25 questions a day for your firm, or up to 40 with peer comparison.',
  'forge-bd-1': 'For broker-dealers. Not yet available — join the waitlist and we will tell you when it is.',
};

// ─── Presentation helpers ──────────────────────────────────────────────────

const UNIT_LABEL: Record<string, string> = {
  month_paid_yearly: 'a month, paid yearly, up front',
  one_time: 'one-time',
  month: 'per month',
  quarter: 'per quarter',
  year: 'per year',
  // GTM8.B.1: Edge Site is priced for year one (D-GTM8-4).
  year_one: 'year one',
  // GTM8.B.1: AI visibility has a ruled price and NO ruled period. Print no period rather
  // than guess one. (Academy is one-time: D-GTM8-6, GTM8.B.3.)
  unruled: '',
};

export function unitLabel(unit: string): string {
  return UNIT_LABEL[unit] ?? unit;
}

/** The badge on a price card. PricingTable used to call everything that is not Edge "Forge". */
export const FAMILY_LABEL: Record<string, string> = {
  edge: 'Edge',
  forge: 'Forge',
  academy: 'Academy',
  aivis: 'AI visibility',
};

export function familyLabel(family: string): string {
  return FAMILY_LABEL[family] ?? family;
}

/** What a year costs when a monthly price is paid yearly, or null (D-WEB3-1). */
export const yearlyTotal = (r: SkuRow): string | null => (r.billing_unit === 'month_paid_yearly' && r.price_standard_usd != null ? `${formatUsd(r.price_standard_usd * 12)} a year` : null);

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

/**
 * The headline price string for a row, per the display rule.
 * `starts_at` carries an asterisk; the footnote is rendered by the caller.
 */
export function headlinePrice(row: SkuRow): string {
  // Not for sale yet: say so, never "Custom pricing" (WEB2.A.1).
  const availability = availabilityLabel(row);
  if (availability) return availability;

  // A row whose only ruled price is the founding one headlines THAT price.
  if (foundingIsOnlyPrice(row)) return formatUsd(row.price_founding_usd);

  if (row.display_rule === 'by_quote' || row.price_standard_usd == null) {
    return 'Custom pricing';
  }
  const money = formatUsd(row.price_standard_usd);
  if (row.display_rule === 'starts_at') return `Starts at ${money}*`;
  return money;
}

/**
 * The founding-rate line, or null when no founding price is ruled.
 * Deliberately carries NO expiry date: two contradictory expiries on the old
 * site are why this module exists, and an expiry is a commercial term that
 * belongs in a conversation, not in cached HTML.
 */
export function foundingLine(row: SkuRow): string | null {
  if (availabilityLabel(row)) return null;
  if (row.price_founding_usd == null) return null;
  // The headline already IS this number, so the line qualifies it instead of
  // repeating it. One price, said once.
  if (foundingIsOnlyPrice(row)) return 'Founding rate for our first 5 clients';
  return `Founding rate for our first 5 clients: ${formatUsd(row.price_founding_usd)}`;
}

/**
 * True when the ONLY price ruled for a row is its founding rate.
 *
 * THE DEFECT THIS CLOSES. `forge-ria-bundle-exam-readiness` (Exam Readiness
 * Bundle) is ruled `display_rule: 'exact'` with `price_standard_usd` NULL and
 * `price_founding_usd` set. The old reader had no branch for that shape, so the
 * row fell through `price_standard_usd == null` and headlined "Custom pricing"
 * while `foundingLine` printed a specific founding rate immediately beneath it.
 * The page quoted a number and said in the same breath that it was not quoting
 * one (TD-SKU-EXAM-READINESS-BUNDLE-RENDERS-CUSTOM-PRICING-BESIDE-A-FOUNDING-RATE).
 *
 * FIXED IN THE READER, NOT THE REGISTRY. The row is not wrong: that bundle
 * genuinely has one ruled price and it is the founding one. The reader was the
 * thing with no way to say so, and the registry is a ruling surface this leg
 * does not write.
 *
 * `by_quote` STILL WINS. A row explicitly ruled quote-only is quoted whatever
 * else it carries, so adding a founding rate to such a row can never silently
 * turn a quote into a printed price.
 */
export function foundingIsOnlyPrice(
  row: SkuRow,
): row is SkuRow & { price_founding_usd: number } {
  return (
    row.display_rule !== 'by_quote' &&
    row.price_standard_usd == null &&
    row.price_founding_usd != null
  );
}

/** The call to action implied by the row's status (D-TW-10). */
export function ctaFor(status: string): { label: string; kind: 'walkthrough' | 'early' | 'waitlist' } {
  switch (status) {
    case 'early_access':
      return { label: 'Join early access', kind: 'early' };
    case 'waitlist':
      return { label: 'Join the waitlist', kind: 'waitlist' };
    default:
      // GTM5.WB.1: no checkout anywhere; Group 1 delivery waits on counsel (db9f1f86).
      return { label: 'Request a walkthrough', kind: 'walkthrough' };
  }
}

export const STARTS_AT_FOOTNOTE =
  '*Plus an increment for each additional $5B in assets; quoted.';

/** Rows for one lane, ordered for display. */
export function rowsForLane(rows: SkuRow[], lane: string): SkuRow[] {
  return rows
    .filter((r) => r.lane === lane)
    .sort((a, b) =>
      // GTM8.B.1: the adviser lane spans four families, and applyRiaOffer already set one
      // display_order across all of them (the front-door order). Other lanes keep family first.
      lane === 'ria'
        ? a.display_order - b.display_order
        : a.family.localeCompare(b.family) || a.display_order - b.display_order,
    );
}

// ─── The RIA offer: Group 1 (GTM5.WB.1, D-GTM5-76 3f1410c0, D-GTM6-2 9835030a) ──

/**
 * The adviser products on sale. Every other lane='ria' row the registry returns is
 * withheld from the site, which is how forge-ria-3 ($6,500/$9,000), the one-off
 * Simples, Comprehensive, Monitoring, the Exam Readiness Bundle and the Edge tiers
 * come off sale without the site deciding any price.
 */
export const RIA_GROUP1_SKUS = [
  'forge-ria-watch',
  'forge-ria-annual-review',
  'forge-ria-simple-review',
] as const;

/**
 * GTM8.B.1 (GO 8e1b2eb8, D-GTM8-5): all six adviser offers, in the order the front door
 * shows them. The first three are Group 1; the last three are new on this branch.
 */
export const RIA_OFFER_SKUS = [
  'forge-ria-simple-review',
  'forge-ria-watch',
  'forge-ria-annual-review',
  'edge-ria-site',
  'academy-ria-foundation',
  'aivis-ria-firm',
] as const;

/** Explicitly ruled off sale by the GO (a1bc5f12). Pinned by a test. */
export const RIA_OFF_SALE_SKUS = ['forge-ria-3'] as const;

/**
 * Apply the Group 1 offer to the catalogue:
 *  - lane='ria' keeps only the Group 1 SKUs, in Group 1 order;
 *  - no founding price is shown for any adviser row (the founding discount amount is
 *    open under D-GTM5-76, so no number is printed for it).
 * Rows in other lanes pass through untouched (BD coming soon, bank coming later).
 */
export function applyRiaOffer(rows: SkuRow[]): SkuRow[] {
  // GTM8.B.1: six offers, not three. A SKU with tiers (Edge Site, AI visibility) keeps
  // its tiers in tier order, so display_order is (offer index * 10) + tier position.
  const order = RIA_OFFER_SKUS as readonly string[];
  const tierPos = new Map<string, number>();
  return rows
    .filter((r) => r.lane !== 'ria' || order.includes(r.sku_code))
    .map((r) => {
      if (r.lane !== 'ria') return r;
      const n = tierPos.get(r.sku_code) ?? 0;
      tierPos.set(r.sku_code, n + 1);
      return { ...r, price_founding_usd: null, display_order: (order.indexOf(r.sku_code) + 1) * 10 + n };
    });
}

/**
 * GTM8.B.3r (D-GTM8-35, 2026-12-22): no refunds on the Academy class. One sentence, printed above
 * the price card's button and in the message after the class form is sent.
 */
export const CLASS_REFUND_LINE =
  'All sales are final. There are no refunds, because you get the lessons and files when you buy.';

/**
 * The one ruled credit sentence (D-GTM8-7 bafe1c83, GO 197587e6): ONE $2,000 credit, for the
 * first 20. Every page that names the free offer prints this constant. What a paying client
 * after the first 20 is credited is PAID_CREDIT_LINE below.
 */
export const TEASER_CREDIT_LINE =
  'The first 20 get the $2,000 Simple Review free, plus one $2,000 credit toward Watch or Annual Review if booked within 90 days.';

/**
 * The credit for every client after the first 20 (D-GTM8-10 86cca6d2, GTM8.B.2). The door-2
 * pages print it. The six door-1 pages take it in their own revision, after Fernando has
 * walked the door-1 preview (same ruling).
 */
export const PAID_CREDIT_LINE =
  'After the first 20, the $2,000 fee for a Simple Review is credited toward Watch or Annual Review if booked within 90 days.';

/** Offers with a page of their own, linked from their price card (GTM8.B.2). */
export const OFFER_PAGE: Record<string, string> = {
  'forge-ria-watch': '/rias/watch',
  'forge-ria-annual-review': '/rias/annual-review',
  // GTM8.B.3 (door 3).
  'academy-ria-foundation': '/academy',
};
