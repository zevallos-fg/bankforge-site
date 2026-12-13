/**
 * Entity disambiguation (GTM5.WB.1; node web-tiqsi-entity-disambiguation).
 *
 * ONE description, used verbatim everywhere the site describes itself in
 * structured data. It is the canonical line from the TW1.C.1 profile checklist, so
 * the site and every owned profile say the same sentence.
 */
export const ENTITY_DESCRIPTION =
  'Tiqsi.ai — AI visibility and marketing compliance for community banks and registered investment advisers.';

/**
 * Owned profiles for Organization `sameAs`. Only URLs of profiles the company owns
 * and has published go here; none is invented. As of 2026-12-07 no owned profile
 * URL is on record (TW1.C.1 step 6 sends them here once steps 1-5 are done), so the
 * list is empty and `sameAs` is omitted rather than filled with a guess.
 */
export const OWNED_PROFILES: readonly string[] = [];
