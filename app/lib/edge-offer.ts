/**
 * The Edge Site words that depend on one open ruling: may work be shown before a signed agreement (WEB3.L.1, 347d4159)?
 * Until that is ruled, the sneak peek is on previews only and production invites an email and a call.
 */
const PREVIEW = {
  title: 'See your new website before you buy it',
  lede: 'We rebuild it from your own words and your existing brand, and it is read against the SEC Marketing Rule before you see it. Email us for a sneak peek: a sample we make after you ask, not the finished site. If you like it, book a call.',
  block: 'We rebuild it from your own words and your existing brand, and it is read against the SEC Marketing Rule before you see it.',
  link: 'How the sneak peek works',
  button: 'Email us for a sneak peek',
  subject: 'Sneak peek of our new website',
};
const PRODUCTION: typeof PREVIEW = {
  title: 'A new website, built from your own words',
  lede: 'We rebuild it from your own words and your existing brand, and it is read against the SEC Marketing Rule before you see it. Email us, and book a call if you like what you hear.',
  block: PREVIEW.block,
  link: 'See Edge Site',
  button: 'Email us about Edge Site',
  subject: 'Our new website',
};
export const edgeOffer = (vercelEnv: string | undefined) => (vercelEnv === 'production' ? PRODUCTION : PREVIEW);

/** The agreement line under every form. A sneak peek comes before an agreement, so the preview says "no paid work". */
export const agreementLine = (vercelEnv: string | undefined) => (vercelEnv === 'production' ? 'You get an agreement. Nothing starts before it is signed.' : 'You get an agreement. No paid work starts before it is signed.');
