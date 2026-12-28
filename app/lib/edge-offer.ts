/**
 * The Edge Site words that depend on one open ruling: may work be shown before a signed agreement (WEB3.L.1, 347d4159)?
 * Until that is ruled, the sneak peek is on previews only and production invites an email and a call.
 */
const PREVIEW = {
  title: 'See your new website before you buy it',
  lede: 'Rebuilt from your own words and your existing brand, and read against the SEC Marketing Rule before you see it. Email us for a sneak peek. If you like it, book a call.',
  block: 'Rebuilt from your own words and your existing brand, and read against the SEC Marketing Rule before you see it.',
  link: 'How the sneak peek works',
  button: 'Email us for a sneak peek',
  subject: 'Sneak peek of our new website',
};
const PRODUCTION: typeof PREVIEW = {
  title: 'A new website, built from your own words',
  lede: 'Rebuilt from your own words and your existing brand, and read against the SEC Marketing Rule before you see it. Email us, and book a call if you like what you hear.',
  block: PREVIEW.block,
  link: 'See Edge Site',
  button: 'Email us about Edge Site',
  subject: 'Our new website',
};
export const edgeOffer = (vercelEnv: string | undefined) => (vercelEnv === 'production' ? PRODUCTION : PREVIEW);
