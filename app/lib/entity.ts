/**
 * Entity disambiguation (GTM5.WB.1; node web-tiqsi-entity-disambiguation).
 *
 * ONE description, used verbatim everywhere the site describes itself in structured data. It says the country and the
 * kind of company plainly, so an engine does not confuse Tiqsi with another company of the same name (WEB3.S.1).
 */
export const ENTITY_DESCRIPTION =
  'Tiqsi is a US compliance company. It reads the public websites of investment advisers for their compliance counsel, and measures whether AI assistants name the firm. Reviews for banks and credit unions are coming later.';

/**
 * Owned profiles for Organization `sameAs`. Only profiles the company owns. The LinkedIn page is under the legal name
 * (WEB-3 d3908e50, read 2026-12-27). linkedin.com/company/tiqsi belongs to an unrelated company: never use it.
 */
export const OWNED_PROFILES: readonly string[] = ['https://www.linkedin.com/company/bankforge-ai'];
