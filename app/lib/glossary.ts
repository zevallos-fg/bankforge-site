import { absoluteUrl } from './site';
import type { FaqItem } from '../components/FaqBlock';

/**
 * GTM5.WB.4 (GO a1bc5f12, D-GTM5-87): the RIA marketing compliance and AI search
 * glossary. DRAFT, for Fernando's review before it publishes.
 *
 * Terms come from the seed list in the GTM5.WB.3 page map (page 9), which took
 * them from the searches ChatGPT itself ran on the eight money prompts, plus the
 * site's own pages. Each definition names its source.
 *
 * `checked` says how each definition was written, and it is not decoration:
 *  - 'site-read-2026-09-26': restates what /rias/compliance already says, which
 *    was read from the official text on 2026-09-26.
 *  - 'not-re-read': written in plain English from the named source WITHOUT a
 *    fresh read of it in this leg (the leg's network fetch was refused). Every
 *    one of these is a review item: read it against its source before publish.
 *
 * The visible page, the DefinedTermSet JSON-LD and the FAQPage JSON-LD are all
 * built from the arrays in this file, so they cannot disagree with each other.
 */

export const GLOSSARY_PATH = '/rias/glossary';

export type GlossaryGroup = 'marketing-rule' | 'filings-records' | 'ai-search';

export const GROUP_TITLES: Record<GlossaryGroup, string> = {
  'marketing-rule': 'The SEC Marketing Rule',
  'filings-records': 'Filings, disclosures and records',
  'ai-search': 'AI search and AI SEO',
};

export type GlossaryTerm = {
  slug: string;
  term: string;
  group: GlossaryGroup;
  definition: string;
  source: { label: string; url: string };
  checked: 'site-read-2026-09-26' | 'not-re-read';
  /** An existing page on this site that explains the term further. */
  seeAlso?: { label: string; path: string };
};

const ECFR_206_4_1 = 'https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206(4)-1';
const ECFR_204_2 = 'https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.204-2';
const ECFR_204_5 = 'https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.204-5';
const ECFR_206_4_7 = 'https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206(4)-7';
const ECFR_FORM_ADV = 'https://www.ecfr.gov/current/title-17/chapter-II/part-279/section-279.1';

const MR = { label: 'Rule 206(4)-1, 17 CFR 275.206(4)-1', url: ECFR_206_4_1 };
const SEE_MR = { label: 'SEC Marketing Rule website review', path: '/rias/compliance' };
const SEE_AIV = { label: 'AI visibility for financial advisors', path: '/rias/ai-visibility' };
const SEE_CHATGPT = { label: 'How financial advisors show up in ChatGPT', path: '/rias/ai-visibility/chatgpt' };

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  // ---- The SEC Marketing Rule ----
  {
    slug: 'marketing-rule',
    term: 'Marketing Rule (Rule 206(4)-1)',
    group: 'marketing-rule',
    definition:
      'Rule 206(4)-1 under the Investment Advisers Act of 1940, codified at 17 CFR 275.206(4)-1. It governs advertisements by registered investment advisers. The SEC describes it as consolidating the former advertising rule (1961) and the former cash solicitation rule, Rule 206(4)-3 (1979). The compliance date was November 4, 2022.',
    source: MR,
    checked: 'site-read-2026-09-26',
    seeAlso: SEE_MR,
  },
  {
    slug: 'general-prohibitions',
    term: 'General prohibitions',
    group: 'marketing-rule',
    definition:
      'The seven statements and practices that paragraph (a) of the Marketing Rule says an advertisement may not include. They run from untrue statements of material fact, through claims the adviser has no reasonable basis to substantiate on demand, to presenting benefits without fair and balanced treatment of material risks, and end with anything otherwise materially misleading.',
    source: { label: 'Rule 206(4)-1(a)(1)-(a)(7)', url: ECFR_206_4_1 },
    checked: 'site-read-2026-09-26',
    seeAlso: SEE_MR,
  },
  {
    slug: 'advertisement',
    term: 'Advertisement',
    group: 'marketing-rule',
    definition:
      'Under the Marketing Rule, an advertisement has two parts. The first is a communication by the adviser to more than one person that offers its advisory services to prospective clients or private fund investors, or offers new services to current ones. Live, unscripted oral remarks, regulatory filings and most one-on-one communications fall outside this part. The second part is any testimonial or endorsement the adviser pays for, in cash or otherwise.',
    source: { label: 'Rule 206(4)-1(e), definition of advertisement', url: ECFR_206_4_1 },
    checked: 'not-re-read',
    seeAlso: SEE_MR,
  },
  {
    slug: 'testimonial',
    term: 'Testimonial',
    group: 'marketing-rule',
    definition:
      'A statement by a current client or private fund investor about their experience with the adviser or its people, or one that solicits or refers other clients or investors to the adviser. The SEC describes the conditions for using one as clear and prominent disclosure of whether the person is a client and whether they are paid, written agreements with paid promoters, and disqualification of certain bad actors.',
    source: { label: 'Rule 206(4)-1(b) and (e)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
    seeAlso: SEE_MR,
  },
  {
    slug: 'endorsement',
    term: 'Endorsement',
    group: 'marketing-rule',
    definition:
      'The same kind of statement as a testimonial, but made by someone who is not a current client or private fund investor: approval, support or a recommendation of the adviser, a description of a positive experience with it, or a referral to it. The same disclosure, written-agreement and disqualification conditions apply.',
    source: { label: 'Rule 206(4)-1(b) and (e)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
    seeAlso: SEE_MR,
  },
  {
    slug: 'promoter',
    term: 'Promoter',
    group: 'marketing-rule',
    definition:
      'The person who gives a testimonial or an endorsement. When a promoter is paid above a small threshold, the rule calls for a written agreement with the adviser, and certain people barred by past misconduct may not act as promoters.',
    source: { label: 'Rule 206(4)-1(b)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
    seeAlso: SEE_MR,
  },
  {
    slug: 'third-party-rating',
    term: 'Third-party rating',
    group: 'marketing-rule',
    definition:
      'A rating or ranking of an adviser made by a person who is not related to it and who makes such ratings in the ordinary course of business. The rule permits one in an advertisement when the adviser provides disclosures and meets criteria about how the rating was prepared.',
    source: { label: 'Rule 206(4)-1(c) and (e)', url: ECFR_206_4_1 },
    checked: 'site-read-2026-09-26',
    seeAlso: SEE_MR,
  },
  {
    slug: 'gross-and-net-performance',
    term: 'Gross and net performance',
    group: 'marketing-rule',
    definition:
      'Gross performance is a return before fees and expenses are taken out; net performance is the return after the fees and expenses a client paid or would have paid. The Marketing Rule does not allow gross performance in an advertisement unless net performance is shown with at least equal prominence, over the same period and calculated the same way.',
    source: { label: 'Rule 206(4)-1(d)(1) and (e)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
  },
  {
    slug: 'hypothetical-performance',
    term: 'Hypothetical performance',
    group: 'marketing-rule',
    definition:
      'Performance results that no portfolio of the adviser actually achieved, such as model results, backtested results and targeted or projected returns. An advertisement may show it only if the adviser has policies and procedures reasonably designed so that it is relevant to the likely financial situation and objectives of the audience, and explains the criteria, assumptions, risks and limits behind it.',
    source: { label: 'Rule 206(4)-1(d)(6) and (e)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
  },
  {
    slug: 'extracted-performance',
    term: 'Extracted performance',
    group: 'marketing-rule',
    definition:
      'The performance of a subset of investments taken out of a larger portfolio. An advertisement that shows it must also offer to provide, or provide, the performance of the whole portfolio it came from.',
    source: { label: 'Rule 206(4)-1(d)(5) and (e)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
  },
  {
    slug: 'predecessor-performance',
    term: 'Predecessor performance',
    group: 'marketing-rule',
    definition:
      'Performance achieved by an account or fund that the adviser did not manage the whole time, typically a record carried over from a portfolio manager’s earlier firm. The rule allows it under conditions, among them that the people primarily responsible for it are the same and the accounts are sufficiently similar, with disclosure of where it came from.',
    source: { label: 'Rule 206(4)-1(d)(7) and (e)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
  },
  {
    slug: 'ai-washing',
    term: 'AI washing',
    group: 'marketing-rule',
    definition:
      'An informal name, used by regulators and the press, for overstating or misdescribing how a firm uses artificial intelligence. There is no separate AI rule for advisers’ marketing: a statement about AI in an advertisement is read against the same general prohibitions as any other statement, including the one on claims the adviser cannot substantiate on demand.',
    source: { label: 'Rule 206(4)-1(a)', url: ECFR_206_4_1 },
    checked: 'not-re-read',
    seeAlso: SEE_MR,
  },

  // ---- Filings, disclosures and records ----
  {
    slug: 'form-adv-item-5l',
    term: 'Form ADV Part 1A, Item 5.L',
    group: 'filings-records',
    definition:
      'The marketing questions in an adviser’s Form ADV filing, added for the Marketing Rule. They ask whether the adviser’s advertisements include performance results, references to specific investment advice, testimonials, endorsements, third-party ratings, hypothetical performance or predecessor performance, and whether it pays for testimonials, endorsements or ratings. The answers are public.',
    source: { label: 'Form ADV, 17 CFR 279.1', url: ECFR_FORM_ADV },
    checked: 'not-re-read',
  },
  {
    slug: 'form-adv-part-2a',
    term: 'Form ADV Part 2A (the brochure)',
    group: 'filings-records',
    definition:
      'The plain-English brochure an adviser files with the SEC and gives to clients. It is organized in 18 items covering, among others, the firm’s services, fees, conflicts of interest, investment methods and risks, and disciplinary history. What it says about how the firm works can be compared with what the firm’s website says.',
    source: { label: 'Form ADV, 17 CFR 279.1', url: ECFR_FORM_ADV },
    checked: 'not-re-read',
  },
  {
    slug: 'form-crs',
    term: 'Form CRS (client relationship summary)',
    group: 'filings-records',
    definition:
      'A short relationship summary that advisers and broker-dealers serving retail investors give them, filed as Form ADV Part 3 by advisers. It describes services, fees and costs, conflicts, the standard of conduct and disciplinary history in a set order, with set questions a client can ask.',
    source: { label: 'Rule 204-5, 17 CFR 275.204-5', url: ECFR_204_5 },
    checked: 'not-re-read',
  },
  {
    slug: 'chief-compliance-officer',
    term: 'Chief compliance officer (CCO)',
    group: 'filings-records',
    definition:
      'The person a registered adviser designates to administer its compliance policies and procedures. The compliance rule also calls for the adviser to review those policies and procedures at least once a year.',
    source: { label: 'Rule 206(4)-7, 17 CFR 275.206(4)-7', url: ECFR_206_4_7 },
    checked: 'not-re-read',
  },
  {
    slug: 'books-and-records',
    term: 'Books and records (Rule 204-2)',
    group: 'filings-records',
    definition:
      'The rule listing the records an adviser keeps and for how long. For marketing it covers copies of advertisements and the records that support the performance and other claims in them. Most records are kept for five years, the first two in an easily accessible place.',
    source: { label: 'Rule 204-2, 17 CFR 275.204-2', url: ECFR_204_2 },
    checked: 'not-re-read',
  },
  {
    slug: 'off-channel-communications',
    term: 'Off-channel communications',
    group: 'filings-records',
    definition:
      'Business messages sent by a firm’s people on channels the firm does not capture, such as personal texting or messaging apps. The term comes up under the books-and-records rules, because messages a firm does not capture are messages it cannot keep.',
    source: { label: 'Rule 204-2, 17 CFR 275.204-2', url: ECFR_204_2 },
    checked: 'not-re-read',
  },

  // ---- AI search and AI SEO ----
  {
    slug: 'ai-visibility',
    term: 'AI visibility',
    group: 'ai-search',
    definition:
      'Whether, and how, a firm appears in the answers AI engines give, such as ChatGPT, Perplexity and Google AI Overviews. It is measured by asking the engines the questions a buyer would ask and recording which firms and sources the answers name.',
    source: { label: 'Tiqsi.ai usage', url: absoluteUrl('/rias/ai-visibility') },
    checked: 'not-re-read',
    seeAlso: SEE_AIV,
  },
  {
    slug: 'ai-seo',
    term: 'AI SEO',
    group: 'ai-search',
    definition:
      'Work on a website so that AI engines can find it, read it and cite it in their answers: clear answers near the top of a page, structured data, crawler access and pages that cite primary sources.',
    source: { label: 'Tiqsi.ai usage', url: absoluteUrl('/rias/ai-visibility') },
    checked: 'not-re-read',
    seeAlso: SEE_AIV,
  },
  {
    slug: 'answer-engine',
    term: 'Answer engine',
    group: 'ai-search',
    definition:
      'A search product that replies with a written answer, usually with links to its sources, instead of a list of results. ChatGPT search, Perplexity and Google AI Overviews are examples.',
    source: { label: 'Tiqsi.ai usage', url: absoluteUrl('/rias/ai-visibility') },
    checked: 'not-re-read',
    seeAlso: SEE_AIV,
  },
  {
    slug: 'ai-overview',
    term: 'AI Overview',
    group: 'ai-search',
    definition:
      'Google’s AI-written summary shown above some search results, with links to the pages it drew on. Google describes how sites appear in it on its page about AI features and your website.',
    source: { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    checked: 'not-re-read',
    seeAlso: SEE_AIV,
  },
  {
    slug: 'oai-searchbot',
    term: 'OAI-SearchBot',
    group: 'ai-search',
    definition:
      'The crawler OpenAI uses to find pages to show in ChatGPT search results. OpenAI lists it separately from GPTBot, its crawler for model training, so a site can allow one and block the other in robots.txt.',
    source: { label: 'OpenAI: overview of OpenAI crawlers', url: 'https://platform.openai.com/docs/bots' },
    checked: 'not-re-read',
    seeAlso: SEE_CHATGPT,
  },
  {
    slug: 'robots-txt-ai-rules',
    term: 'robots.txt AI rules',
    group: 'ai-search',
    definition:
      'Lines in a site’s robots.txt file that allow or block named AI crawlers by their user agent. They are requests that well-behaved crawlers follow, not access controls, and blocking a search crawler can keep a site out of that engine’s answers.',
    source: { label: 'RFC 9309, the Robots Exclusion Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9309' },
    checked: 'not-re-read',
    seeAlso: SEE_CHATGPT,
  },
  {
    slug: 'llms-txt',
    term: 'llms.txt',
    group: 'ai-search',
    definition:
      'A proposed convention, not a standard: a plain Markdown file at /llms.txt that summarizes a site and links its key pages for language models. Engines are not obliged to read it, and none of the major ones has said its answers depend on it.',
    source: { label: 'llmstxt.org proposal', url: 'https://llmstxt.org/' },
    checked: 'not-re-read',
    seeAlso: SEE_AIV,
  },
];

export const GLOSSARY_FAQS: readonly FaqItem[] = [
  {
    q: 'What is the difference between a testimonial and an endorsement?',
    a: 'Who gives it. Under the SEC Marketing Rule a testimonial comes from a current client or private fund investor, and an endorsement comes from anyone else. The same conditions apply to both: clear and prominent disclosure of whether the person is a client and whether they are paid, a written agreement with a paid promoter, and disqualification of certain bad actors.',
  },
  {
    q: 'Can an adviser show hypothetical performance on its website?',
    a: 'The Marketing Rule allows it only with conditions: policies and procedures reasonably designed so that it is relevant to the likely financial situation and objectives of the audience, and information about the criteria, assumptions, risks and limits behind it. Because a public website reaches a broad audience, whether those conditions are met there is a question for the adviser’s counsel.',
  },
  {
    q: 'What is Form ADV Item 5.L?',
    a: 'The set of marketing questions in Form ADV Part 1A. An adviser answers whether its advertisements include performance results, testimonials, endorsements, third-party ratings, hypothetical or predecessor performance, and related points. The answers are public, so what a firm files can be compared with what its website shows.',
  },
  {
    q: 'Does an adviser’s website need an llms.txt file?',
    a: 'No rule calls for one. llms.txt is a proposed convention that some sites use to summarize themselves for language models, and engines are not obliged to read it. Clear answers on the page, structured data and crawler access in robots.txt matter more to whether an AI engine can cite a site.',
  },
  {
    q: 'Is this glossary legal advice?',
    a: 'No. It is educational information in plain English, with the source of each definition named beside it. Whether a rule applies to a particular page or practice is a judgement for the adviser’s compliance counsel.',
  },
];

/** schema.org DefinedTermSet for the page. Exported so a test can check it. */
export function definedTermSetJsonLd(terms: readonly GlossaryTerm[] = GLOSSARY_TERMS) {
  const setUrl = absoluteUrl(GLOSSARY_PATH);
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${setUrl}#terms`,
    name: 'RIA marketing compliance and AI search glossary',
    url: setUrl,
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `${setUrl}#${t.slug}`,
      name: t.term,
      description: t.definition,
      url: `${setUrl}#${t.slug}`,
      inDefinedTermSet: `${setUrl}#terms`,
    })),
  };
}

/** schema.org BreadcrumbList: Home > Investment advisers > Glossary. */
export function breadcrumbJsonLd() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Investment advisers', path: '/rias' },
    { name: 'Glossary', path: GLOSSARY_PATH },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}
