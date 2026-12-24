/**
 * The Edge spine, as this site reads it (GTM7.T3, GO 1ed64224, D-GTM7-43).
 *
 * Tiqsi is tenant 1 of the Edge spine (bank-audit-tool migration 748, schema `edge`).
 * Every page on this site is an `edge.asset` with versions in `edge.asset_version`;
 * the brand card is an `edge.brief` record. This module is the ONE place the site
 * reads those records, from two files committed beside it:
 *
 *  - app/spine/brand-card.json  the body of the brand-card brief, byte for byte
 *  - app/spine/tenant-1.json    the export: which version of each page is current,
 *                               its template, its theme, and the hash of its source
 *
 * WHY A COMMITTED EXPORT AND NOT A LIVE READ. No application credential can reach
 * schema `edge` from this site: the schema is not exposed by the database API, anon
 * holds nothing on it, and the site holds no database URL. Exposing the schema or
 * adding a credential is Fernando's (HR 102). So the records are exported at build
 * time and the build PROVES the pages are those records: app/lib/spine.test.ts fails
 * if any route's source differs by one byte from the source_text of the version the
 * export names. Named in the leg report as the spine's read-path shortfall.
 *
 * A THEME SWITCH IS A DATA CHANGE. The colours live in the brand card; `active_theme`
 * picks one. Changing that one value and re-exporting changes the whole site. On a
 * preview, a button flips between the themes so a reviewer can compare with one click.
 */
import brandCardJson from '../spine/brand-card.json';
import exportJson from '../spine/tenant-1.json';

export type ThemeName = keyof typeof brandCardJson.themes;
export type TemplateRef = keyof typeof brandCardJson.templates;

export type PageRecord = {
  slug: string;
  asset_id: string;
  asset_version_id: string;
  version_no: number;
  content_sha256: string;
  source_path: string;
  source_sha256: string;
  template_ref: TemplateRef;
  template_version: string;
  theme_ref: string | null;
  /** The newest edge.publication row of this page, with the approval it follows. Absent until one exists (GTM7.T4). */
  publication?: PublicationRecord | null;
};

export type PublicationRecord = {
  publication_id: string; asset_version_id: string; published_hash: string;
  approval: { approval_id: string; asset_version_id: string; decision: 'approved' | 'rejected'; approver: string; approver_role: string; at: string };
  /** True when the page was retired after this row. */ retired?: boolean;
};

export type SpineExport = {
  tenant: { tenant_id: number; tenant_key: string };
  exported_at: string;
  exported_by: string;
  brand_card: { brief_id: string; body_sha256: string };
  pages: PageRecord[];
};

export const brandCard = brandCardJson;
export const spine = exportJson as unknown as SpineExport;

export function pageRecord(slug: string): PageRecord | null {
  const clean = slug.length > 1 ? slug.replace(/\/+$/, '') : slug;
  return spine.pages.find((p) => p.slug === clean) ?? null;
}

export function themeNames(): ThemeName[] {
  return Object.keys(brandCard.themes) as ThemeName[];
}

export function activeTheme(): ThemeName {
  return brandCard.active_theme as ThemeName;
}

/** The CSS custom properties of one theme, as an inline-style object. */
export function themeVars(name: ThemeName = activeTheme()): Record<string, string> {
  return { ...brandCard.themes[name].vars };
}

/** A stylesheet that defines every theme under [data-theme=...], for the preview switch. */
export function themeStylesheet(): string {
  return themeNames()
    .map((n) => {
      const body = Object.entries(brandCard.themes[n].vars).map(([k, v]) => `${k}:${v}`).join(';');
      return `html[data-theme="${n}"]{${body}}`;
    })
    .join('\n');
}
