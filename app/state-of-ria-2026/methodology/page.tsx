import type { Metadata } from 'next';
import { previewMeta, previewOnly } from '@/app/lib/preview-only';
import Link from 'next/link';
import { DraftBanner, Table, H2, P, Ul } from '@/app/components/DraftReport';

/**
 * State of RIA 2026, v1: how we measured it — DRAFT (GTM5.WB.1). Copy from the
 * GTM5.P.1d handoff (web/methodology.md). noindex, disallowed, unlinked from the
 * site. The contact line is a placeholder in the handoff and stays one here.
 */
export const metadata: Metadata = previewMeta({
  title: 'State of RIA 2026: how we measured it (DRAFT)',
  description: 'DRAFT. Not published.',
  robots: { index: false, follow: false },
});

export default function StateOfRiaMethodologyDraft() {
  previewOnly();
  return (
    <>
      <DraftBanner />
      <article className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="text-4xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
          State of RIA 2026, v1: how we measured it
        </h1>
        {/* GTM8.B.1: byline names the firm; site-claims rule 4 refuses a named person. */}
        <p className="mt-2 text-sm text-gray-500">By Tiqsi.ai</p>

        <H2>The short version</H2>
        <P>We read three kinds of public record for 5,430 SEC-registered investment advisers: what they file on Form ADV Part 1, what their Part 2A brochure says, and what their homepage says, month after month. We report what we saw, over the firms we could measure, with the limits beside each number. Nothing in the report says any firm broke a rule.</P>

        <H2>Who is in it</H2>
        <Ul items={[
          'Study population: 5,430 SEC-registered investment advisers on our target list, almost all reporting $1 billion or more in assets.',
          'Filings: 12,120 Form ADV Part 1 filings for 5,260 of them, submitted 1 March to 31 October 2026. 4,778 firms filed in March, the annual update. 170 firms have no filing in the window.',
          'Change between filings can be seen only at the 3,057 firms with two or more filings (1,551 have three or more).',
          'Brochures: one Part 2A brochure per firm, text held for 5,205 firms, captured on 25 October 2026. Nothing can be said about brochures changing.',
          'Homepages: 4,780 to 4,864 firms a month, July to November 2026, header and footer included. 4,741 firms have a homepage in all five months.',
          'Other website pages: 41,762 pages in October and 50,978 in November. Only 23.7% of October page addresses appear again in November, so these pages are used one month at a time, never to measure change.',
          'No website on record: 428 firms. 251 list no website with the SEC, 44 list only social media, and 133 list a site we do not hold. They are outside every website percentage, which is stated over the 5,002 firms with a site on record or a named subset.',
        ]} />

        <H2>Windows</H2>
        <Table head={['Source', 'Window']} rows={[
          ['Form ADV Part 1', 'filings submitted 2026-03-01 to 2026-10-31'],
          ['Part 2A brochure', 'one capture, 2026-10-25'],
          ['Homepages', 'monthly, July to November 2026'],
          ['Other website pages', 'October and November 2026'],
          ['robots files and llms.txt', 'September to November 2026'],
          ['Page speed and sitemaps', 'October and November 2026'],
          ['Enforcement actions', 'dated 2023 to 2026'],
        ]} />

        <H2>How homepage change was measured</H2>
        <P>A simple fingerprint of a page&apos;s code says 93% to 96% of adviser homepages change every month. Almost all of that is code moving, not wording. So we measured change on the words a visitor sees.</P>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-gray-700">
          <li>Each stored homepage was read as visible text.</li>
          <li>We removed what is not wording: link addresses, dates, numbers, long codes, and lines that page widgets add (cookie banners, captcha prompts, accessibility menus, video controls).</li>
          <li>The remaining lines from two months were compared as a set.</li>
          <li>A firm is compared only when the address is the same in both months and both captures are complete and readable. The address is the same from October to November for 4,836 of 4,841 firms once the scheme, the &quot;www&quot; prefix and a trailing slash are ignored.</li>
          <li>Captures cut at a size cap (472 to 585 a month pair) are set aside. In each month pair from July to November 2026, 68% to 88% of them (out of 472 to 585) look changed; that reflects the cut, not the site, so they are never counted as changed or unchanged.</li>
        </ol>
        <P>We report &quot;any change&quot; beside &quot;more than a tenth of the text changed&quot;, because much small monthly change is a news or blog list rolling over.</P>
        <P>What this cannot see: text that a script adds after the page loads, text inside images, and layout.</P>

        <H2>How wording was counted</H2>
        <P>Written word rules, applied the same way every month. A rule firing means a word is on a page; it is not a practice and it is not a claim by the firm. The same words appear in news lists, policies and disclaimers.</P>
        <P>Three cells were read by one reader, not blind: testimonial wording at firms filing &quot;no&quot; (Chapter 4), &quot;fee-only&quot; at fee-based firms (all 14), and AI mentions on homepages (a read of 40). Performance and ranking wording have not been read.</P>

        <H2>How business model was set</H2>
        <P>Business model is read from each firm&apos;s newest Form ADV Part 1 filing. A firm is fee-based when it takes commissions, is itself a broker-dealer, or its people also represent a broker-dealer. This is our rule; another rule gives other numbers.</P>

        <H2>How labels were made and checked</H2>
        <P>Two calls in the report needed a reading, not a word rule.</P>
        <P><strong>Statements that a firm uses AI.</strong> Rules picked every sentence with a first-person subject, a verb of use and an AI word, up to six per page: 1,620 sentences across October and November. Each was read with its page path and the sentences around it and given one label: a claim of use in investing or advice, a claim of other use, not a claim, or cannot tell. A firm takes its strongest label in the month.</P>
        <P><strong>Testimonials.</strong> For each of the 87 homepages where a word rule found testimonial wording beside a filed &quot;no&quot;, the matching lines and the lines around them were read and given one label per firm.</P>
        <P><strong>The blind check.</strong> A second labeller, who did not see the first labels, re-labeled a stratified sample: 366 of the 1,620 AI sentences (22.6%) and 30 of the 87 testimonial homepages.</P>
        <Table head={['Call', 'Sample', 'Agreement', 'Kappa']} rows={[
          ['AI: claim or not', '366', '99.7%', '0.995'],
          ['AI: investing or advice / other use / not a claim', '366', '99.2%', '0.987'],
          ['Testimonial: client statement or not', '30', '93.3%', '0.866'],
          ['Testimonial: five labels', '30', '93.3%', '0.90'],
        ]} />
        <P>By stratum for the AI claim call: 100% on 192 sentences first labeled not a claim, 99.4% on 172 first labeled a claim. Because the sample is stratified, the overall rate is not the rate for the whole set; the per-stratum rates are the honest read. Finer sub-categories agree less often (72.7% for AI, 90% for testimonials), so the report uses only the coarse categories.</P>
        <P><strong>The caveat.</strong> Both labellers worked from the same written guide, and the first labeller wrote it, edge-case decisions included. High agreement shows the labels are reproducible. It does not show they are true. An independent reviewer reading a sample without the guide is the stronger check, and it has not been done.</P>
        <P><strong>Claim counts are a floor.</strong> The rules that pick sentences miss claims written in the third person under the firm&apos;s name. Wording in a privacy or legal notice is not counted as a claim even where it says the firm uses AI; that leaves out 30 firms in October and 27 in November.</P>
        <P><strong>October and November are not a trend.</strong> November holds about 9,200 more pages than October, and only about a quarter of page addresses repeat. A firm found only in November may have said the same thing in October on a page we did not hold.</P>
        <P><strong>A mention of AI on a homepage is not a claim of use.</strong> In a read of 40 homepage mentions, 35 were market commentary or news.</P>

        <H2>Enforcement actions (Chapter 6)</H2>
        <P>207 SEC and FINRA actions dated 2023 to 2026, held in our store and mapped from the text of each action to one or more of 40 kinds of issue. It is a count of stored actions, not of every action the regulators took. 34 entries are marked unadjudicated and are allegations, not findings. A second reader re-read a sample of 40 and gave the same set of kinds for 34. No money figure is carried anywhere. Nothing in Chapter 6 is connected to any firm counted in Chapters 1 to 5.</P>

        <H2>Standing limits</H2>
        <Ul items={[
          'Nothing here says any firm broke a rule. Every number is a filed answer, a difference between two filed answers, or words on a stored page.',
          '"Not seen" is never "absent". References are stated over complete captures only.',
          'Rates are over firms we could measure: 3,057 for filing changes, 3,602 for homepage change.',
          'Homepage findings are about the homepage. A firm may say or link elsewhere on its site.',
          'Advertising is more than a website. A filed "yes" on Item 5.L can be true of material we do not hold.',
          'No firm is named, and none can be identified from the report.',
          'No regulator has reviewed or endorsed this report.',
        ]} />

        <H2>What the report does not cover</H2>
        <Ul items={[
          "How visible advisers are in AI assistants' answers. We hold a pilot of 27 firms; that is not an industry measure.",
          'Which firms owe a Form CRS and whether they post it. We do not hold the record of who filed one.',
          'Disclosures that left inner website pages. Two months held, and too few page addresses repeat.',
          'SEC risk alerts and examination priorities. We do not hold the documents, so nothing in the report quotes or characterises them.',
          'Search presence, and any trend in secure-connection redirects. Not re-read, or measured differently between months.',
          'Enforcement money figures. Left out by design.',
        ]} />

        <P>Questions about the method: [contact placeholder].</P>
        <p className="mt-6 text-sm">
          <Link href="/state-of-ria-2026" className="text-bf-navy underline">Back to the report</Link>
        </p>
      </article>
    </>
  );
}
