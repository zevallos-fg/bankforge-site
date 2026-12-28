import type { Metadata } from "next";
import { Hanken_Grotesk, Ysabeau } from "next/font/google";
import "./globals.css";
import "./looks/looks.css";
import "./site.css";
import SiteNav from "./components/SiteNav";
import Footer from "./components/Footer";
import SiteShell from "./components/SiteShell";
import { SITE_URL, BRAND_NAME, LEGAL_ENTITY } from "./lib/site";
import { ENTITY_DESCRIPTION, OWNED_PROFILES } from './lib/entity';
import SpineFrame from './components/SpineFrame';
import Breadcrumbs from './components/Breadcrumbs';
import { spine, activeTheme, themeVars } from './lib/spine';

// Production does not name the pages it does not have.
const FRAME_RECORDS = spine.pages.filter((p) => process.env.VERCEL_ENV !== 'production' || !p.slug.startsWith('/state-of-ria')).map((p) => ({ slug: p.slug, version_no: p.version_no, asset_version_id: p.asset_version_id, template_ref: p.template_ref }));

/** GTM9.D.1: the approved look's two typefaces, on every page (9b4e9a39). */
const ysabeau = Ysabeau({ subsets: ['latin'], variable: '--f-ysabeau', weight: 'variable' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--f-hanken', weight: 'variable' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — see your public presence the way an examiner does`,
    template: `%s · ${BRAND_NAME}`,
  },
  description:
    "Tiqsi reviews the public websites of investment advisers against regulatory criteria, and measures whether AI assistants name the firm. Bank and credit union reviews are coming later. Findings carry their regulatory citation and go to your compliance counsel.",
  keywords: [
    "RIA compliance review",
    "SEC Marketing Rule 206(4)-1",
    "bank website compliance",
    "UDAAP website review",
    "Regulation DD advertising",
    "credit union compliance",
    "AI SEO",
    "AI visibility",
  ],
  openGraph: {
    title: `${BRAND_NAME} — see your public presence the way an examiner does`,
    description:
      "Website compliance review for investment advisers, with AI visibility measurement. Bank and credit union reviews are coming later.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — see your public presence the way an examiner does`,
    description:
      "Website compliance review for investment advisers, with AI visibility measurement.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE_URL },
};

/**
 * Organization JSON-LD. `name` is the product brand; `legalName` is the entity
 * on the EIN (D-TW-11). Both are true and they are different, so both are said.
 */
// GTM5.WB.1: one consistent description; sameAs from owned profiles only.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND_NAME,
  legalName: LEGAL_ENTITY,
  "@id": `${SITE_URL}/#organization`,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
  foundingDate: "2026",
  areaServed: "United States",
  description: ENTITY_DESCRIPTION,
  ...(OWNED_PROFILES.length > 0 ? { sameAs: [...OWNED_PROFILES] } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ysabeau.variable} ${hanken.variable} h-full antialiased`}
      data-theme={activeTheme()}
      data-brand-card={spine.brand_card.brief_id}
      style={themeVars() as React.CSSProperties}
    >
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body
        className="min-h-full"
      >
        <SiteShell
          nav={<SiteNav />}
          footer={<Footer />}
          bare={children}
        >
          <Breadcrumbs />
          <SpineFrame records={FRAME_RECORDS}>{children}</SpineFrame>
        </SiteShell>
      </body>
    </html>
  );
}
