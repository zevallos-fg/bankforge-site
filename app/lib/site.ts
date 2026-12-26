/**
 * Single source of truth for the site's own identity and base URL.
 *
 * Every canonical, OpenGraph, sitemap, robots and llms.txt URL is built from
 * SITE_URL. No page may hard-code a hostname — that is what produced the 68
 * `bankforge.ai` literals this module replaces (TW1.A.1 recon Q5).
 *
 * The product brand is Tiqsi.ai. The legal entity is BankForge.ai LLC, per the
 * EIN (D-TW-11, cc_decision_universe bf34ac8e). Those are two different facts
 * and both are rendered: the brand in the header and content, the entity in the
 * footer copyright. No "d/b/a" or "a brand of" line is rendered — no fictitious
 * name filing is established.
 */

/** Base URL for the public site. Override per environment with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tiqsi.ai'
).replace(/\/+$/, '');

/** Product brand, shown in the header, titles and content. */
export const BRAND_NAME = 'Tiqsi.ai';

/** Legal entity, shown in the footer copyright only (D-TW-11). */
export const LEGAL_ENTITY = 'BankForge.ai LLC';

/** Copyright year — the site launched in 2026. */
export const COPYRIGHT_YEAR = '2026';

/**
 * Contact address. Still on the bankforge.ai domain: no ruling moves it, and
 * changing a live mailbox is not this track's call. Carried as an open item.
 */
export const CONTACT_EMAIL = 'outreach@bankforge.ai';

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path = '/'): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${suffix === '/' ? '' : suffix}`;
}

/**
 * The answer engines measured, named exactly as the live data supports.
 * Source: public.ai_visibility_msa_queries carries exactly three engine values
 * — chatgpt, perplexity, dataforseo (Google AI Overviews) — read 2026-09-25.
 * `gemini` is admitted by the CHECK constraint (migration 454) but has zero
 * rows, so it is NOT named here. Never add an engine this list cannot evidence.
 */
export const ANSWER_ENGINES = [
  'ChatGPT',
  'Perplexity',
  'Google AI Overviews',
] as const;

/**
 * Corpus reach, with the denominator and the read date attached. Every figure
 * here came from a live count on 2026-09-25 and none may be restated without
 * its date (COPY CLAIMS GATE rule 2).
 */
export const MEASURED = {
  readOn: 'September 2026',
  /**
   * SEC-registered advisers in our registry (ria_monthly_baseline, registration_status =
   * 'sec_registered'), read for record_month 2026-11 by GTM7.T3 on 2026-12-13: 14,856 of
   * 19,685 advisers tracked; the other 4,822 are exempt-reporting (7 unlabelled). The old
   * 23,011 was every adviser in the April 2026 read, exempt-reporting included, and was
   * labelled SEC-registered (gate 81b5f497). It carries its own date, riasReadOn.
   */
  rias: 14856,
  riasReadOn: 'November 2026',
  banks: 4312,
  creditUnions: 4374,
  /** AI-visibility queries executed since 2026-09-01, across the three engines. */
  aiVisibilityQueriesThisMonth: 15015,
} as const;

/**
 * The public route list, used by sitemap, robots and llms.txt generation.
 *
 * The eight money-page titles are the BUYER'S phrasing, not an internal product
 * label (D-TW-13). `llms.txt` prints this title verbatim and the sitemap is built
 * from the same list, so a title written as a product name here is a title an
 * answer engine reads as a product name. Four of the previous entries were
 * internal labels ("RIA Marketing Rule Review", "Bank AI Visibility") and are
 * now the question the page answers.
 *
 * Adding a page means adding it HERE. There is no second list: sitemap.ts and
 * llms.txt/route.ts both map over this array, which is why neither needed an edit
 * to pick the new pages up.
 */
export const ROUTES = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0, title: 'Home' },
  { path: '/ai-visibility', changeFrequency: 'monthly', priority: 0.9, title: 'What is AI visibility for financial institutions' },
  { path: '/rias', changeFrequency: 'weekly', priority: 0.9, title: 'For Investment Advisers' },
  { path: '/rias/compliance', changeFrequency: 'monthly', priority: 0.8, title: 'SEC Marketing Rule website review for RIAs' },
  { path: '/rias/pricing', changeFrequency: 'weekly', priority: 0.8, title: 'How much does an RIA marketing compliance review cost' },
  { path: '/rias/ai-visibility', changeFrequency: 'monthly', priority: 0.8, title: 'AI visibility for financial advisors' },
  { path: '/rias/ai-visibility/chatgpt', changeFrequency: 'monthly', priority: 0.7, title: 'How do financial advisors show up in ChatGPT' },
  { path: '/banks', changeFrequency: 'weekly', priority: 0.9, title: 'For Banks and Credit Unions' },
  { path: '/banks/compliance', changeFrequency: 'monthly', priority: 0.8, title: 'UDAAP website compliance review for community banks' },
  { path: '/banks/compliance/reg-dd', changeFrequency: 'monthly', priority: 0.7, title: 'Reg DD / Truth in Savings website disclosure check' },
  { path: '/banks/ai-visibility', changeFrequency: 'monthly', priority: 0.8, title: 'AI SEO for community banks' },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.9, title: 'Pricing' },
  { path: '/insights', changeFrequency: 'monthly', priority: 0.7, title: 'Insights' },
  { path: '/insights/bank-ai-score', changeFrequency: 'monthly', priority: 0.7, title: 'Why a bank AI visibility score is low' },
  // GTM8.B.1 (GO 8e1b2eb8): the three new front-door pages.
  { path: '/apply', changeFrequency: 'monthly', priority: 0.8, title: 'Apply for a review' },
  { path: '/rias/edge-site', changeFrequency: 'monthly', priority: 0.8, title: 'An adviser website with a record of who approved every page' },
  { path: '/academy', changeFrequency: 'monthly', priority: 0.7, title: 'AI in Regulated Industries: a foundation class' },
  // GTM8.B.2 (GO 797f0e90): the two door-2 pages.
  { path: '/rias/watch', changeFrequency: 'monthly', priority: 0.8, title: 'Watch: a monthly record of what changed on your adviser website' },
  { path: '/rias/annual-review', changeFrequency: 'monthly', priority: 0.8, title: 'Annual Review: your public record, read before an examiner reads it' },
  // GTM8.B.3 (GO d65c13b3): the free sample lesson of the Academy class.
  { path: '/academy/sample-lesson', changeFrequency: 'monthly', priority: 0.6, title: 'Lesson 1: Give AI the context it needs (free to read)' },
] as const;

/** Routes that exist but must not be indexed (launch is gated on legal review). */
// GTM5.WB.1: the State of RIA pages are DRAFT: noindex, disallowed, unlinked.
export const NOINDEX_ROUTES = ['/terms', '/privacy', '/state-of-ria-2026', '/state-of-ria-2026/methodology',
  // GTM8.D.4a: three looks for the redesign, preview only until Fernando picks one.
  '/looks'] as const;
