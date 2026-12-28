import { OFFER_PAGE, CLASS_REFUND_LINE, PAID_CREDIT_LINE, TEASER_CREDIT_LINE } from '../lib/pricing';

/**
 * GTM8.D.4a: the words for the redesigned front door and doors 2 and 3, once, for every look.
 *
 * Rules held here and tested in looks.test.ts:
 *  - no corpus count anywhere; the comparison is called "peer benchmarked" (D-GTM8-36)
 *  - no price (prices come from the pricing read)
 *  - the Academy says "no refunds" before its button, and states no access length and no
 *    opening date (D-GTM8-35)
 *  - findings are questions for counsel, never conclusions (Hard Rule 47)
 */
export const LOOKS = ['fit', 'cornerstone', 'marker', 'lens'] as const;
export type Look = (typeof LOOKS)[number];
export const isLook = (s: string): s is Look => (LOOKS as readonly string[]).includes(s);

export const LOOK_NAME: Record<Look, string> = { fit: 'Fit', cornerstone: 'Cornerstone', marker: 'Marker', lens: 'Lens' };
export const LOOK_IDEA: Record<Look, string> = {
  fit: 'A web page, a filing, and a glass held over the line that does not match.',
  cornerstone: 'Photographs of fitted stone. Calm and permanent.',
  marker: 'A yellow highlighter and a page you can click. Direct and quick.',
  lens: 'Glass objects on hot color. Bold and modern.',
};

/** HQ5.LK.1: the ground the papers lie on. Two versions of the same page, for Fernando to pick from. */
export const GROUNDS = ['dark', 'warm'] as const;
export type Ground = (typeof GROUNDS)[number];
export const isGround = (s: unknown): s is Ground => s === 'dark' || s === 'warm';

export const HERO: Record<Look, { title: string; body: string }> = {
  fit: { title: 'Does your website match your filings?', body: 'Annual Review reads both and shows your compliance counsel where they differ.' },
  cornerstone: { title: 'Does your website match your filings?', body: 'Tiqsi reads both and shows your compliance counsel where they differ.' },
  marker: { title: 'Read your website the way an examiner would', body: 'Here is a sample page. Pick a marked line to see what we would ask.' },
  lens: { title: 'Website and filings, side by side', body: 'We read your website with your Form ADV and list questions for your counsel.' },
};

export const CTA = { apply: 'Apply for a review', prices: 'See prices' };

export const READ = {
  title: 'One page, four questions',
  body: 'The firm is made up. The questions are the ones we ask.',
};

export type Mark = { id: string; line: string; short: string; source: string; ask: string };
export const MARKS: Mark[] = [
  { id: 'fee', line: 'We are a fee-only firm.', short: 'Fee-only', source: 'Form ADV Part 1A, Item 5.E', ask: 'The filing lists commissions. How do the two fit together?' },
  { id: 'rating', line: 'Named a top adviser in 2023.', short: 'Top adviser', source: 'Marketing Rule, 206(4)-1(c)', ask: 'Who gave the rating, for what period, and did the firm pay for it?' },
  { id: 'claim', line: 'Trusted by hundreds of families.', short: 'Hundreds of families', source: 'Marketing Rule, 206(4)-1(a)(2)', ask: 'Could the firm back up that number if the SEC asked?' },
  { id: 'quote', line: '“They changed how we think about money.”', short: 'A client quote', source: 'Marketing Rule, 206(4)-1(b)', ask: 'Does the page say if this is a client, and if they were paid?' },
];

export const AI = {
  title: 'Ask an AI for an adviser. Does it name you?',
  body: 'We ask ChatGPT, Perplexity and Google AI Overviews what your prospects ask, and record every answer.',
  question: 'Who is a good financial adviser near me?',
};

export const PEERS = {
  title: 'See where you stand',
  body: 'Peer benchmarked against similar advisers, in Annual Review or AI visibility with peers. Peers are never named.',
};

export const STEPS = [
  { title: 'You apply', body: 'Tell us about the firm. We confirm the scope and send an agreement.' },
  { title: 'We read', body: 'Your public website. Annual Review adds your filings. No login, nothing to install.' },
  { title: 'A person checks', body: 'Every observation, before you see it. Each names the page and the rule area.' },
  { title: 'Counsel decides', body: 'We flag. Your compliance counsel judges.' },
];

export const OFFER_LINE: Record<string, string> = {
  'forge-ria-simple-review': 'One read of your website against the SEC Marketing Rule.',
  'forge-ria-watch': 'What changed on your website and in your Form ADV, every month, and whether AI assistants name you.',
  'forge-ria-annual-review': 'Website beside filings, peer benchmarked, with an exam file. Includes Watch.',
  'edge-ria-site': 'A new website, checked before it goes live. Priced by page count.',
  'academy-ria-foundation': 'A class on using AI in compliance work. Not open yet; Lesson 1 is free.',
  'aivis-ria-firm': 'Whether AI assistants name your firm, asked every day. The higher price adds peers.',
};
/** The offers with a page inside each look. The rest open the form. */
export const LOOK_PAGE: Record<string, 'watch' | 'annual-review' | 'academy'> = {
  'forge-ria-watch': 'watch',
  'forge-ria-annual-review': 'annual-review',
  'academy-ria-foundation': 'academy',
};
void OFFER_PAGE;

export const OFFERS_HEAD = { title: 'Pick where to start', body: TEASER_CREDIT_LINE };
export const EDGE = { title: 'Or we build the site', body: 'Edge Site is a new website, checked before it goes live, with a record of who approved each page.' };
export const APPLY = { title: 'Tell us about your firm', body: 'We check your answers and reply by email.' };
/** What happens after the form, beside every firm application. */
export const NEXT = ['We check your answers against your public filings.', 'We confirm the scope with you.', 'You get an agreement. Nothing starts before it is signed.'];
export const LEGAL = 'We flag observations for compliance counsel. We do not decide whether a rule was broken, and nothing here is legal advice.';

export type OfferPageCopy = {
  sku: string; name: string; title: string; body: string;
  inside: { title: string; items: { title: string; body: string }[] };
  price: string[]; refund?: string;
  faq: { q: string; a: string }[];
  form: { title: string; body: string };
  other: { label: string; to: 'watch' | 'annual-review' | null; href?: string };
};

export const PAGES: Record<'watch' | 'annual-review' | 'academy', OfferPageCopy> = {
  watch: {
    sku: 'forge-ria-watch', name: 'Watch',
    title: 'Know what changed last month',
    body: 'We read your website and Form ADV every month and send you a dated record of what moved.',
    inside: { title: 'In every report', items: [
      { title: 'What changed', body: 'Wording that appeared, moved or went away. Each line has a date and a source.' },
      { title: 'Homepage links', body: 'A line when a Form CRS, BrokerCheck or privacy link comes or goes.' },
      { title: 'AI answers', body: 'Whether AI assistants name your firm.' },
      { title: 'What we could not read', body: 'If a page would not load, we say so.' },
    ] },
    price: ['One yearly price, paid up front.', TEASER_CREDIT_LINE, PAID_CREDIT_LINE],
    faq: [
      { q: 'Does Watch tell me if a page is compliant?', a: 'No. It reports changes. For observations your counsel can act on, choose Annual Review.' },
      { q: 'Will you change my website?', a: 'Only if we run it as an Edge Site, and only after you approve the change.' },
      { q: 'Can you see behind a login?', a: 'No. We read what the public can read.' },
    ],
    form: { title: 'Apply for Watch', body: 'List every web address you want watched. We confirm the scope before anything is signed.' },
    other: { label: 'See Annual Review', to: 'annual-review' },
  },
  'annual-review': {
    sku: 'forge-ria-annual-review', name: 'Annual Review',
    title: 'Read your record before an examiner does',
    body: 'Your website, Form ADV and Form CRS, read side by side, with a file for exam prep.',
    inside: { title: 'What you get', items: [
      { title: 'The review', body: 'Each observation quotes the page and the filing, and names the rule area.' },
      { title: 'Peer benchmarked', body: 'Where you stand among similar advisers, and published SEC actions on the same topics, for context.' },
      { title: 'The exam file', body: 'What an examiner may ask your firm for, and what to have ready.' },
      { title: 'The record', body: 'What we read and when, with room for your compliance officer to answer.' },
    ] },
    price: ['One yearly price, paid up front. Includes Watch.', TEASER_CREDIT_LINE, PAID_CREDIT_LINE],
    faq: [
      { q: 'Does this replace our own yearly review?', a: 'No. It supports it. We do not see your policies, testing or client files.' },
      { q: 'Will you tell us if we comply?', a: 'No. We flag observations. Your compliance officer and counsel decide.' },
      { q: 'Who checks the work?', a: 'A person approves every observation before it reaches you.' },
    ],
    form: { title: 'Apply for Annual Review', body: 'Tell us if an exam is coming. We confirm the scope before anything is signed.' },
    other: { label: 'See Watch', to: 'watch' },
  },
  academy: {
    sku: 'academy-ria-foundation', name: 'Academy',
    title: 'Learn to use AI in compliance work',
    body: 'A self-paced class for compliance officers, principals and analysts. Lesson 1 is free to read now.',
    inside: { title: 'Eleven modules, one habit each', items: [
      { title: 'Give AI the context it needs', body: '' }, { title: 'Check the answer', body: '' },
      { title: 'Long work and memory', body: '' }, { title: 'Read the source itself', body: '' },
      { title: 'Numbers carry their scope', body: '' }, { title: 'Build on what exists', body: '' },
      { title: 'Turn a repeated mistake into a check', body: '' }, { title: 'Measure every change', body: '' },
      { title: 'Start simple, then count the cost', body: '' }, { title: 'Put limits on AI that runs alone', body: '' },
      { title: 'Records, and what regulators expect', body: '' },
    ] },
    price: ['One price, paid once. The class is not open yet.'],
    refund: CLASS_REFUND_LINE,
    faq: [
      { q: 'Can I start today?', a: 'You can read Lesson 1 today. The other lessons are still being written, so the class is not open yet.' },
      { q: 'How is it taught?', a: 'Written lessons, exercises and downloads, at your own pace. No video and no live sessions.' },
      { q: 'Does it carry continuing-education credit?', a: 'No.' },
      { q: 'Is it legal or compliance advice?', a: 'No. It teaches a way of working and says nothing about your firm.' },
    ],
    form: { title: 'Tell me when it opens', body: 'We will email you. Nothing is charged on this site.' },
    other: { label: 'Read Lesson 1', to: null, href: '/academy/sample-lesson' },
  },
};
