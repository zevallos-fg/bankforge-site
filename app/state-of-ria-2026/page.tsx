import type { Metadata } from 'next';
import { previewMeta, previewOnly } from '@/app/lib/preview-only';
import Link from 'next/link';
import { DraftBanner, Figure, Table, H2, P, Ul } from '@/app/components/DraftReport';
import WalkthroughForm from '@/app/components/WalkthroughForm';

/**
 * State of RIA 2026, v1 — DRAFT (GTM5.WB.1). Copy from the GTM5.P.1d handoff
 * (web/state-of-ria-2026-v1-page.md); every number is the P.1c draft's. noindex,
 * disallowed in robots, absent from the sitemap. The
 * download form is design-only per the handoff, so there is no form here.
 *
 * GTM8.B.1 (GO 8e1b2eb8, D-GTM8-5): brought into the page system. Now linked from
 * /insights and carries step 1 of the one form (the report request). The PDF does not
 * exist yet, so the form promises to send it when it is published; publishing is
 * Fernando's click. The byline names the firm, not a person: site-claims rule 4 refuses
 * a named individual in public copy (flagged for Fernando in the leg report).
 */
export const metadata: Metadata = previewMeta({
  title: 'State of RIA 2026 (DRAFT)',
  description: 'DRAFT. Not published.',
  robots: { index: false, follow: false },
});

const sixThings: [string, string][] = [
  ['Compliance leadership is turning over.', '270 firms named a new chief compliance officer in eight months: 8.9% of the 3,037 firms where we could compare two filings.'],
  ['The compliance seat is often shared.', '1,990 of 5,226 chief compliance officers (38.1%) hold another officer title, and 679 (13.0%) are also an owner.'],
  ['When firms change what they say their advertising includes, they change it to yes.', '92 firms changed an Item 5.L answer; 116 answers turned to yes and 16 to no.'],
  ['Adviser homepages split into two camps.', 'Of 3,602 homepages compared in every month from July to November, 1,146 (31.8%) did not change a word and 864 (24.0%) changed every month.'],
  ['Many homepages mention AI; few firms say they use it; the brochure follows about half the time.', 'AI appears on 772 homepages (17.2%); 65 of 4,993 firms (1.3%) said in November that they use it; of 48 firms whose site says they use AI in investing or advice, the brochure describes that use at 21 and does not at 24.'],
  ['Ownership moved at one comparable firm in fourteen.', '221 firms (7.2% of 3,057) added or removed an owner of 5% or more; at 147 of them the owner held a quarter or more.'],
];

export default function StateOfRia2026Draft() {
  previewOnly();
  return (
    <>
      <DraftBanner />
      <article className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="text-4xl text-bf-navy-deep" style={{ fontFamily: 'var(--font-display)' }}>
          State of RIA 2026
        </h1>
        <p className="mt-4 text-lg font-medium text-gray-700">
          What 5,430 SEC-registered advisers filed, and what their homepages said, March to November 2026.
        </p>
        <p className="mt-2 text-sm text-gray-500">By Tiqsi.ai</p>
        <p className="mt-4 text-sm">
          <Link href="/state-of-ria-2026/methodology" className="text-bf-navy underline">How we measured this</Link>
          <span className="text-gray-500"> · </span>
          <a href="#download" className="text-bf-navy underline">Get the report by email</a>
        </p>
        <p className="mt-4 text-xs text-gray-500">
          No firm is named in this report. Every number is an observation about public filings and public web pages. Nothing here says any firm broke a rule.
        </p>

        <H2>Six things we found</H2>
        <ol className="mt-4 grid gap-4 md:grid-cols-2">
          {sixThings.map(([h, b], i) => (
            <li key={i} className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-medium text-bf-navy-deep">{i + 1}. {h}</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{b}</p>
            </li>
          ))}
        </ol>
        <P>Each rate is over the firms we could measure, never over all 5,430. A mention of AI on a homepage is not a claim of use.</P>

        <H2>Who we studied</H2>
        <P>The study population is 5,430 SEC-registered investment advisers, almost all reporting $1 billion or more in assets. We read their Form ADV Part 1 filings from March to October 2026, one Part 2A brochure per firm, and their homepages every month from July to November 2026.</P>
        <Ul items={['5,430 advisers', '12,120 filings (March to October 2026)', '5 months of homepages (July to November 2026)', '5,002 firms with a website on record']} />

        <H2>Chapter 1. Who the study population is now</H2>
        <P><strong>Four chief compliance officers in ten wear a second hat.</strong> Of 5,226 firms that list a chief compliance officer on Schedule A, 1,990 (38.1%) show that person with another officer title. 679 (13.0%) are also an owner of 5% or more.</P>
        <Figure file="cco-other-hats.json" caption="Firms whose chief compliance officer holds another officer title, by title, of 5,226 firms listing one. Newest Form ADV Part 1 filing per firm, March to October 2026. Read from titles as typed; a person can hold more than one. One point in time, not a trend." />
        <P>Why it matters to a principal: the person who reviews the firm&apos;s marketing and filings is, at a large share of firms, also running operations, finance or the firm itself. This is a staffing fact, not a judgment on any firm.</P>
        <details className="mt-4 rounded-xl border border-gray-200 p-4">
          <summary className="cursor-pointer text-sm font-medium text-bf-navy-deep">Context</summary>
          <Ul items={[
            'Size. Of 5,260 firms with a filing: 3,884 report $1 billion to $10 billion, 928 report $10 billion to $50 billion, 430 report $50 billion and above, and 17 report under $1 billion.',
            'Business model. 2,264 firms (43.0%) take performance fees, 1,613 (30.7%) are fee-based and 1,341 (25.5%) are fee-only, by our stated rule (see methodology).',
            'Broker-dealer ties. 2,034 firms (38.7%) report a tie, rising from 31% at $1 billion to $10 billion to 78% at $50 billion and above.',
          ]} />
          <Figure file="business-model-mix.json" caption="Business model, 5,260 firms, newest filing March to October 2026. Our rule; another rule gives other numbers." />
          <Figure file="broker-dealer-ties-by-size.json" caption="Share of firms reporting any broker-dealer tie, by reported assets. 5,260 firms, newest filing March to October 2026. Rebuildable from public filings; context, not a finding." />
        </details>

        <H2>Chapter 2. Eight months of change</H2>
        <P>Population: 3,057 firms with two or more filings, March to October 2026. A change cannot be seen at a firm with one filing.</P>
        <P><strong>A new chief compliance officer at 270 firms.</strong> 8.9% of the 3,037 firms with a compliance officer listed in two or more filings. From April to October the count ran between 29 and 50 firms a month, with 50 in October.</P>
        <Figure file="new-cco-by-month.json" caption="Firms naming a new chief compliance officer, by month of the later filing. 3,037 firms with a compliance officer in two or more filings, March to October 2026. Firms with one filing cannot show a change, so the true number is higher." />
        <P><strong>Ownership changed at 221 firms.</strong> 7.2% of comparable firms added or removed an owner of 5% or more. At 147 the owner held a quarter or more. 19 firms reported a succession.</P>
        <Figure file="ownership-changes-by-month.json" caption="Firms adding or removing an owner of five percent or more on Schedule A. 3,057 firms, March to October 2026. A row appearing or leaving; not a count of sales." />
        <P><strong>Advertising answers move one way.</strong> Item 5.L of Form ADV asks whether a firm&apos;s advertisements include performance results, specific investment advice, testimonials, endorsements or third-party ratings. 92 firms changed an answer. 116 answers turned to yes and 16 to no.</P>
        <Figure file="marketing-answers-turning-yes.json" caption="Item 5.L answers that changed between two filings, by direction. 3,057 firms, March to October 2026. The firm's own answer about all its advertising, not only its website. A turn to yes can be a new practice or a corrected answer." />
        <Table head={['Item 5.L answer', 'Turned to yes', 'Turned to no', 'Says yes now (of 5,260)']} rows={[
          ['Performance results', '19', '5', '70.8%'],
          ['Specific investment advice', '13', '3', '43.7%'],
          ['Testimonials', '29', '2', '15.7%'],
          ['Endorsements', '37', '5', '32.8%'],
          ['Third-party ratings', '18', '1', '38.3%'],
        ]} />
        <Figure file="what-changed-in-eight-months.json" caption="What changed between filings: 1,285 of 3,057 firms (42.0%) show at least one change from March to October 2026. Firms that amend more often are over-represented." />

        <H2>Chapter 3. The front door, five months running</H2>
        <P>Population: 3,602 firms with the same homepage address and a complete, readable capture in every month, July to November 2026. Visible text only.</P>
        <P><strong>A third of adviser homepages did not change a word in five months; a quarter changed every month.</strong> Of 3,602 firms: 1,146 (31.8%) never changed, 864 (24.0%) changed in every month pair, and 1,354 (37.6%) changed more than a tenth of their text at least once.</P>
        <Figure file="homepage-change-frequency.json" caption="Homepage change measured on normalised visible text, July to November 2026. 3,602 firms compared cleanly in every month pair. Captures cut at a size cap are set aside. Text added by scripts after load, images and layout are not seen." />
        <blockquote className="mt-6 border-l-4 border-bf-navy pl-4 text-lg text-bf-navy-deep">A simple page fingerprint says nearly every homepage changes every month. That is page code moving, not wording. Read as visible text, more than half do not change from one month to the next.</blockquote>
        <P><strong>AI is the wording that is rising.</strong> 660 readable homepages mentioned AI in July (14.8%) and 772 in November (17.2%). Among the same 3,745 firms in both months, 205 gained a mention and 97 lost one.</P>
        <Figure file="ai-on-the-homepage.json" caption="Readable homepages mentioning AI, July and November 2026. A mention of AI on a homepage is not a claim of use: in a read of 40, 35 were market commentary or news." />
        <Figure file="homepage-words-by-month.json" caption="Share of readable homepages carrying each kind of wording, by month, July to November 2026. A word on a page, not a claim by the firm. Performance and ranking wording are loose word rules and have not been read." />

        <H2>Chapter 4. Saying vs filing</H2>
        <P>Each finding sets two public documents side by side. A difference is a question for the firm, not a conclusion.</P>
        <P><strong>Where a website says the firm uses AI in investing or advice, the brochure describes that use about half the time.</strong> 48 firms said in October or November that they use AI in investing or advice. The brochure describes the use at 21, says the firm &quot;may&quot; at 3, and does not describe it at 24.</P>
        <Table head={['', 'October 2026', 'November 2026']} rows={[
          ['Firms with stored pages', '4,887', '4,993'],
          ['Firms saying they use AI, any purpose', '29 (0.59%)', '65 (1.3%)'],
          ['of which: in investing or advice', '12 (0.25%)', '40 (0.8%)'],
        ]} />
        <p className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900"><strong>October and November are not a trend.</strong> November holds about 9,200 more pages, and only about a quarter of page addresses repeat between the two months. A firm found only in November may have said the same thing in October on a page we did not hold.</p>
        <Table head={['What the brochure says', 'Firms']} rows={[
          ['Describes the use of AI in investing, research or advice', '11'],
          ['Describes it, and states that AI does not make investment decisions', '10'],
          ['Says the firm may use AI in investing', '3'],
          ['Names only an algorithm or a quantitative model', '6'],
          ['Names AI only as a risk factor or cost', '4'],
          ['Describes AI use for operations or in general terms only', '3'],
          ['Says AI is not used for investment decisions', '1'],
          ['Names neither AI nor an algorithm', '10'],
        ]} />
        <p className="text-sm italic text-gray-600">Firms whose own website pages say they use AI, October and November 2026; one Part 2A brochure per firm, captured 2026-10-25. Every claim count is a floor. A brochure that does not describe the use is an observation about two documents; it does not say either is untrue.</p>
        <P>Why it matters to a chief compliance officer: this is a check any firm can run on itself in an hour. Put the website&apos;s AI statements beside the brochure and see whether they say the same thing.</P>
        <P><strong>Testimonial wording beside a filed &quot;no&quot; is rare, and on reading it is rarer still.</strong> 3,632 firms answer no to the testimonials question and have a usable November homepage. A word rule found testimonial wording on 87 (2.4%). All 87 were read; a client statement is on the homepage at 21.</P>
        <Figure file="testimonial-words-against-item-5l.json" caption="Firms answering no to Item 5.L testimonials, November 2026 homepages. Word rule: 87 of 3,632. On reading: 21 client statements, 38 a link or heading only, 15 a non-client statement, 9 a word match only, 4 cannot tell. Homepage only." />
        <P><strong>Who says &quot;fiduciary&quot;: one fee-only firm in three, one fee-based firm in six.</strong></P>
        <Figure file="fiduciary-and-fee-only-words-by-business-model.json" caption={'"Fiduciary" on the November 2026 homepage, by filed business model: 35.2% of fee-only (399 of 1,133), 16.5% of fee-based (218 of 1,319), 5.8% of performance-fee (107 of 1,857). A word on the homepage beside a filed business model.'} />
        <Figure file="brokercheck-by-broker-dealer-tie.json" caption="A BrokerCheck reference on the November 2026 homepage, by the broker-dealer tie the firm files. Complete captures only. Not seen is not absent; nothing here says a reference is expected of any firm." />
        <Figure file="form-crs-reference-on-homepage.json (TABLE)" caption="A Form CRS reference on the homepage among firms reporting individual clients: 66.2% to 66.9% each month, July to November 2026 (1,169 of 1,766 in November). A table, not a finding: we do not know which firms owe a Form CRS." />

        <H2>Chapter 5. Digital readiness</H2>
        <P><strong>One adviser site in nine now publishes a file written for AI assistants, and one in twenty tells AI agents to stay out.</strong> 493 of 4,481 sites read in November (11.0%) serve an llms.txt file. 199 of 4,033 robots files read in November (4.9%) tell AI agents to stay out; 325 (8.1%) name AI agents as allowed.</P>
        <Figure file="ai-agent-readiness.json" caption="Sites that answered in November 2026, of 5,002 with a website on record. Many llms.txt files are written by the website platform, not by a decision of the firm. No month-to-month trend is claimed for robots files." />
        <Figure file="phone-page-speed.json" caption={'Homepage speed on a phone, November 2026: 536 of 4,621 (11.6%) "good", 791 (17.1%) "poor", median 65 of 100. One run per firm on a public test; context, not a finding.'} />

        <H2>Chapter 6. Where enforcement has landed</H2>
        <P><strong>Stored actions cluster in a few kinds of issue, and half are dated 2024.</strong> 207 SEC and FINRA actions from 2023 to 2026, held in our store and mapped by kind of issue, fall across 23 of the 40 kinds we track. The largest group, 72 entries, turned on business messages kept off approved channels, not on a public page. Three stored SEC actions dated 2024 concerned what a firm said about its own use of AI.</P>
        <Figure file="precedent-by-kind.json" caption="Stored SEC and FINRA actions, 2023 to 2026, by kind of issue as the regulator stated it. 207 entries; one action can map to more than one kind. 34 entries are allegations, not findings. A count of stored actions, not of all actions. No money figure is shown. Nothing in this chapter is connected to any firm counted in Chapters 1 to 5." />

        <H2>What this report does not cover</H2>
        <Ul items={[
          "How visible advisers are in AI assistants' answers. We hold a pilot of 27 firms; that is not an industry measure.",
          'Which firms owe a Form CRS and whether they post it.',
          'Disclosures that left inner pages.',
          'SEC risk alerts and examination priorities. Nothing here quotes or characterises them.',
          'Search presence, and any trend in secure-connection redirects.',
          'Enforcement money figures. Left out by design.',
        ]} />
        <p className="mt-4 text-sm">
          <Link href="/state-of-ria-2026/methodology" className="text-bf-navy underline">Full method and limits</Link>
        </p>

        <p className="mt-12 border-t border-gray-200 pt-6 text-xs leading-relaxed text-gray-500">
          State of RIA 2026, v1. By Tiqsi.ai. No regulator has reviewed or endorsed this report. Observations are offered for review by a firm&apos;s own compliance staff and qualified securities counsel; they are not conclusions.
        </p>
      </article>

      <section className="bg-bf-slate px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <WalkthroughForm step="download" id="download" />
        </div>
      </section>
    </>
  );
}
