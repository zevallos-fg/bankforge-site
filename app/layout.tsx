import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import SiteNav from "./components/SiteNav";
import Footer from "./components/Footer";
import SiteShell from "./components/SiteShell";
import { SITE_URL, BRAND_NAME, LEGAL_ENTITY } from "./lib/site";
import { ENTITY_DESCRIPTION, OWNED_PROFILES } from './lib/entity';
import SpineFrame, { ThemeSwitch } from './components/SpineFrame';
import { spine, brandCard, activeTheme, themeVars, themeNames, themeStylesheet } from './lib/spine';

/** GTM7.T3: the theme switch is shown on previews only; production shows the brand card's active theme. */
const IS_PREVIEW = process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== 'production';
const FRAME_RECORDS = spine.pages.map((p) => ({ slug: p.slug, version_no: p.version_no, asset_version_id: p.asset_version_id, template_ref: p.template_ref }));

const dmSerif = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — see your public presence the way an examiner does`,
    template: `%s · ${BRAND_NAME}`,
  },
  description:
    "Tiqsi reviews the public websites of investment advisers, banks and credit unions against regulatory criteria, and measures how those firms appear in AI search. Findings carry their regulatory citation and go to your compliance counsel.",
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
      "Regulatory review of public websites for investment advisers, banks and credit unions, plus peer-benchmarked AI search visibility.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — see your public presence the way an examiner does`,
    description:
      "Regulatory review of public websites, plus peer-benchmarked AI search visibility.",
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
  url: SITE_URL,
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
      className={`${dmSerif.variable} ${dmSans.variable} h-full antialiased`}
      data-theme={activeTheme()}
      data-brand-card={spine.brand_card.brief_id}
      style={themeVars() as React.CSSProperties}
    >
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        {IS_PREVIEW && <style dangerouslySetInnerHTML={{ __html: themeStylesheet() }} />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <SiteShell
          nav={<SiteNav />}
          footer={<Footer />}
          bare={children}
          extra={
            IS_PREVIEW && (
              <ThemeSwitch
                themes={themeNames().map((n) => ({ name: n, label: brandCard.themes[n].label }))}
                active={activeTheme()}
              />
            )
          }
        >
          <SpineFrame records={FRAME_RECORDS}>{children}</SpineFrame>
        </SiteShell>
      </body>
    </html>
  );
}
