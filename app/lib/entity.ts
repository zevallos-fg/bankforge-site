/**
 * Entity disambiguation (GTM5.WB.1; node web-tiqsi-entity-disambiguation).
 *
 * ONE description, used verbatim everywhere the site describes itself in structured data. It says the country and the
 * kind of company plainly, so an engine does not confuse Tiqsi with another company of the same name (WEB3.S.1).
 */
export const ENTITY_DESCRIPTION =
  'Tiqsi is a US compliance company. It reads the public websites of investment advisers and banks for their compliance counsel, and measures whether AI assistants name the firm.';

/**
 * Owned profiles for Organization `sameAs`. Only URLs of profiles the company owns
 * and has published go here; none is invented. As of 2026-12-27 no owned profile
 * URL is on record (TW1.C.1 step 6 sends them here once steps 1-5 are done), so the
 * list is empty and `sameAs` is omitted rather than filled with a guess.
 */
export const OWNED_PROFILES: readonly string[] = [];
