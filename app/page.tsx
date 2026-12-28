import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BRAND_NAME, ENGINE_LIST } from './lib/site';
import { CtaBand } from './components/PageIntro';
import { getPricing } from './lib/pricing-server';
import { TEASER_CREDIT_LINE } from './lib/pricing';
import Glass, { type Shot } from './looks/Glass';
import ReadDemo from './looks/ReadDemo';
import { APPLY, PEERS, READ } from './looks/copy';
import { AiAnswer, Btn, Head, Offers, PeerSample, Row, Steps } from './looks/parts';

export const metadata: Metadata = {
  title: { absolute: 'Website compliance review and AI visibility for investment advisers | Tiqsi' },
  description:
    'Tiqsi reads an investment adviser’s website beside its SEC filings, lists observations for compliance counsel, and measures whether AI assistants name the firm.',
  alternates: { canonical: '/' },
};

const PAPERS = 'Two printed sample pages side by side. The website of Sample Adviser LLC says “We are a fee-only firm.” Its Form ADV, Item 5.E, has Commissions checked. A magnifying glass rests on the website line.';
const WIDE: Shot = { file: 'hero', ratio: 1.92, className: 'k-wide', from: [25, 31], mid: [15.5, 57], rest: [16.6, 43.2], alt: PAPERS };
const TALL: Shot = { file: 'hero-tall', ratio: 0.84, className: 'k-tall', from: [72, 17], mid: [42, 35], rest: [40.5, 29], alt: PAPERS };

/**
 * The front door in the approved look (GTM9.D.1; 9b4e9a39): dark ground, Annual Review as the first
 * button. The stone picture and its story were taken off by Fernando (D-WEB3-1). The headline is the live one; the candidate in d4e01232 is not cleared. No corpus count (D-GTM8-36).
 */
export default async function HomePage() {
  const pricing = await getPricing();
  return (
    <div data-ground="dark" className="home">
      <section className="f-hero k-hero" data-found="false">
        <Glass shot={WIDE} ground="dark" />
        <div className="wrap k-in"><div className="f-hero-text">
          <Head as="h1" title="See your public presence the way an examiner does." body="Annual Review reads your website beside your filings and shows your compliance counsel where they differ." />
          <Row>
            <Btn href="/apply?offer=forge-ria-annual-review">Apply for Annual Review</Btn>
            <Btn quiet href="/apply?offer=forge-ria-simple-review">Start with a Simple Review</Btn>
          </Row>
          <p className="f-or">{TEASER_CREDIT_LINE}</p>
        </div></div>
        <Glass shot={TALL} ground="dark" />
        <div className="wrap k-cap"><p className="k-find">The page says fee-only. The filing lists commissions.</p><p>Sample, not a real firm. <span>Move the glass.</span></p></div>
      </section>
      <Offers look="fit" pricing={pricing} site />
      <section className="s-steps f-half k-half"><div className="wrap split"><div><Head title="How a review works" /><Steps /></div></div>
        <div className="f-half-pic"><Image src="/looks/review-dark.webp" alt="A printed Simple Review under a magnifying glass. It quotes three lines from a sample website, such as “Named a top adviser in 2023,” and asks a question about each." fill sizes="(min-width: 960px) 50vw, 100vw" /></div></section>
      <section className="sec s-read"><div className="wrap"><Head {...READ} /><ReadDemo start="quote" /></div></section>
      <section className="sec s-ai"><div className="wrap split"><div>
        <Head title="When someone asks an AI assistant for a firm like yours" body={`We ask ${ENGINE_LIST} the questions your prospects ask, and record who is named.`} />
        <p className="s-more"><Link href="/ai-visibility">What AI visibility is</Link></p>
      </div><AiAnswer /></div></section>
      <section className="sec s-peers"><div className="wrap split"><PeerSample /><Head {...PEERS} /></div></section>
      <section className="k-edge">
        <div className="wrap"><div className="k-edge-text"><Head title="See your new website before you buy it" body="Rebuilt from your own words and your existing brand, and read against the SEC Marketing Rule before you see it." /><Row><Btn href="/rias/edge-site">How the sneak peek works</Btn></Row></div></div>
        <div className="k-edge-pic"><Image src="/looks/edge-dark.webp" alt="The printed home page of a sample adviser, with one line marked, beside its approval record: read against the Marketing Rule, two lines changed, approved by the compliance officer. Not a real firm." fill sizes="100vw" /></div>
      </section>
      <section className="s-banks"><div className="wrap"><h2>Banks and credit unions</h2><p>Reviews for banks and credit unions are coming later. The bank pages describe what they will read.</p><Btn quiet href="/banks">See the bank pages</Btn></div></section>
      <CtaBand {...APPLY} />
    </div>
  );
}
