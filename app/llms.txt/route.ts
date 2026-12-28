import { SITE_URL, BRAND_NAME, LEGAL_ENTITY, CONTACT_EMAIL, ROUTES, absoluteUrl, ENGINE_LIST } from '@/app/lib/site';
import { headlinePrice, unitLabel, foundingLine, availabilityLabel } from '@/app/lib/pricing';
import { getPricing } from '@/app/lib/pricing-server';

/**
 * /llms.txt, generated.
 *
 * The previous file was hand-maintained and became the most commercially
 * detailed page on the site while carrying prices and statistics the rest of the
 * site had already superseded. Everything here is now derived: routes from
 * ROUTES and prices from v_sku_catalog_public. It prints no corpus count (D-GTM8-36). When the catalogue cannot be read, the pricing section
 * says so instead of printing a remembered number.
 */
const LANE_AUDIENCE: Record<string, string> = {
  ria: 'investment advisers',
  bd: 'broker-dealers',
  bank: 'banks and credit unions',
};

export const dynamic = 'force-static';
export const revalidate = 3600;

export async function GET() {
  const pricing = await getPricing();

  const priceLines = pricing.bound
    ? pricing.rows.map((r) => {
        const founding = foundingLine(r);
        // Several product names repeat across lanes (Edge Simple is an adviser product
        // and a bank product), so every line names its audience (WEB2.A.1).
        const tier =
          (r.tier_label ? ` (${r.tier_label})` : '') +
          (LANE_AUDIENCE[r.lane] ? `, for ${LANE_AUDIENCE[r.lane]}` : '');
        // Not for sale yet (WEB2.A.1): the label only -- no unit, no price.
        if (availabilityLabel(r)) return `- ${r.product_name}${tier}: ${headlinePrice(r)}`;
        return `- ${r.product_name}${tier}: ${headlinePrice(r)} ${unitLabel(
          r.billing_unit,
        )}${founding ? ` — ${founding}` : ''}${r.family === 'academy' ? ' (not open yet; Lesson 1 is free to read)' : ''}`;
      })
    : ['- Pricing is being updated. Contact us for current pricing.'];

  const body = `# ${BRAND_NAME}

${BRAND_NAME} is a US compliance company. It reviews the public websites of investment advisers
against the regulations that apply to them, and measures whether AI assistants name the
firm. Reviews for banks and credit unions are coming later. Findings are flagged for compliance counsel review. We do
not conclude that a violation has occurred, and nothing we publish is legal advice.

Legal entity: ${LEGAL_ENTITY}
Website: ${SITE_URL}
Contact: ${CONTACT_EMAIL}

## Who we work with

- SEC-registered investment advisers
- FDIC-insured banks (coming later)
- NCUA-supervised credit unions (coming later)

## AI visibility

We put the questions prospects ask to ${ENGINE_LIST} and record what
comes back: whether the institution is named, which are named instead, and what
those firms publish. We do not know how an assistant decides. Answers move between runs, so a reading
describes the dates it was taken on.

With peer comparison (the higher adviser price), results are peer benchmarked by market: advisers within their metro area, banks and credit
unions within their asset tier and state. Peers are described, never named.

## Regulatory frameworks

For investment advisers:

- SEC Marketing Rule (Rule 206(4)-1), Form ADV, Form CRS, Regulation S-P

For banks and credit unions (reviews coming later):

- Regulation DD, Truth in Savings, 12 CFR part 1030 (deposit rate advertising).
  Read from 12 CFR 1030.1 on 2026-09-26: part 1030 applies to depository
  institutions EXCEPT credit unions. Credit unions are covered by the NCUA's
  parallel Truth in Savings rule, 12 CFR part 707, advertising section 707.8.
- Regulation Z (lending disclosure and triggering terms)
- Equal Housing Lender legend in home-loan advertising, for FDIC-supervised banks: 12 CFR 338.3
- UDAAP: Dodd-Frank sections 1031 and 1036, codified at 12 U.S.C. 5531 and 5536
- FFIEC interagency guidance, including non-deposit product disclaimers
- NCUA examination criteria

## Pricing

${priceLines.join('\n')}

There is no user account and no payment on the website. Every engagement starts with a
conversation.

## Pages

${ROUTES.map((r) => `- ${r.title}: ${absoluteUrl(r.path)}`).join('\n')}
`;

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
