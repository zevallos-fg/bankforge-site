import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPricing } from '@/app/lib/pricing-server';
import type { PricingResult } from '@/app/lib/pricing';
import { AI, APPLY, CTA, EDGE, HERO, isGround, isLook, LOOK_NAME, PEERS, READ, type Ground } from '../copy';
import { AiAnswer, Apply, Btn, Head, Offers, PeerSample, Row, Steps } from '../parts';
import Glass, { type Shot } from '../Glass';
import ReadDemo from '../ReadDemo';

type P = { params: Promise<{ look: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { look } = await params;
  return isLook(look) ? { title: `${LOOK_NAME[look]} look`, description: HERO[look].body } : {};
}

const Actions = () => <Row><Btn href="#apply">{CTA.apply}</Btn><Btn quiet href="#prices">{CTA.prices}</Btn></Row>;
const edgeHref = (look: string) => `/looks/${look}?offer=edge-ria-site#apply`;

const PAPERS = 'Two printed sample pages side by side. The website of Sample Adviser LLC says “We are a fee-only firm.” Its Form ADV, Item 5.E, has Commissions checked. A magnifying glass rests on the website line.';
const WIDE: Shot = { file: 'hero', ratio: 1.92, className: 'k-wide', from: [25, 31], mid: [15.5, 57], rest: [16.6, 43.2], alt: PAPERS };
const TALL: Shot = { file: 'hero-tall', ratio: 0.84, className: 'k-tall', from: [72, 17], mid: [42, 35], rest: [40.5, 29], alt: PAPERS };

/** HQ5.LK.1: the same design, with documents as the picture. One set, one light, one paper: design/set/scene.py. */
function Fit({ pricing, ground }: { pricing: PricingResult; ground: Ground }) {
  return (
    <div data-ground={ground}>
      <section className="f-hero k-hero" data-found="false">
        <Glass shot={WIDE} ground={ground} />
        <div className="wrap k-in"><div className="f-hero-text"><Head as="h1" {...HERO.fit} /><Row><Btn href="/looks/fit?offer=forge-ria-annual-review#apply">Apply for Annual Review</Btn><Btn quiet href="/looks/fit?offer=forge-ria-simple-review#apply">Start with a Simple Review</Btn></Row><p className="f-or">Simple Review reads your website. It is free for the first 20 firms.</p></div></div>
        <Glass shot={TALL} ground={ground} />
        <div className="wrap k-cap"><p className="k-find">The page says fee-only. The filing lists commissions.</p><p>Sample, not a real firm. <span>Move the glass.</span></p></div>
      </section>
      <section className="f-idea"><div className="wrap split"><p>At Sacsayhuamán in Peru, each stone was cut to fit the one beside it, with no mortar. Your website and your filings should fit that way too.</p><div className="k-joint" role="img" aria-label="Close-up of stones cut to fit one another" /></div></section>
      <Offers look="fit" pricing={pricing} />
      <section className="s-steps f-half k-half"><div className="wrap split"><div><Head title="How a review works" /><Steps /></div></div>
        <div className="f-half-pic"><Image src={`/looks/review-${ground}.webp`} alt="A printed Simple Review under a magnifying glass. It quotes three lines from a sample website, such as “Named a top adviser in 2023,” and asks a question about each." fill sizes="(min-width: 960px) 50vw, 100vw" /></div></section>
      <section className="sec s-read"><div className="wrap"><Head {...READ} /><ReadDemo start="quote" /></div></section>
      <section className="sec s-ai"><div className="wrap split"><Head {...AI} /><AiAnswer /></div></section>
      <section className="sec s-peers"><div className="wrap split"><PeerSample /><Head {...PEERS} /></div></section>
      <section className="k-edge">
        <div className="wrap"><div className="k-edge-text"><Head {...EDGE} /><Row><Btn href={edgeHref('fit')}>Ask about Edge Site</Btn></Row></div></div>
        <div className="k-edge-pic"><Image src={`/looks/edge-${ground}.webp`} alt="The printed home page of a sample adviser, with one line marked, beside its approval record: read against the Marketing Rule, two lines changed, approved by the compliance officer. Not a real firm." fill sizes="100vw" /></div>
      </section>
      <Apply {...APPLY} />
    </div>
  );
}

function Cornerstone({ pricing }: { pricing: PricingResult }) {
  return (
    <>
      <section className="c-hero">
        <Image src="/looks/wall.webp" alt="A long wall of large fitted stones at Sacsayhuamán, Peru, under a clear blue sky" fill preload sizes="100vw" className="c-hero-img" />
        <div className="wrap c-hero-in"><div className="c-hero-text"><Head as="h1" {...HERO.cornerstone} /><Actions /></div></div>
      </section>
      <section className="sec s-read"><div className="wrap"><Head {...READ} /><ReadDemo /></div></section>
      <section className="c-peers">
        <Image src="/looks/gate.webp" alt="A stone gateway at Sacsayhuamán, its blocks cut to fit one another" fill sizes="100vw" className="c-peers-img" />
        <div className="wrap"><div className="c-peers-text"><Head {...PEERS} /><PeerSample /></div></div>
      </section>
      <Offers look="cornerstone" pricing={pricing} />
      <section className="sec s-ai"><div className="wrap split"><Head {...AI} /><AiAnswer /></div></section>
      <section className="sec s-steps"><div className="wrap"><Head title="How a review works" /><Steps /></div></section>
      <section className="c-edge">
        <Image src="/looks/terrace.webp" alt="Stone terraces and a stairway at Sacsayhuamán" fill sizes="100vw" className="c-edge-img" />
        <div className="wrap"><div className="c-edge-text"><Head {...EDGE} /><Row><Btn href={edgeHref('cornerstone')}>Ask about Edge Site</Btn></Row></div></div>
      </section>
      <Apply {...APPLY} />
    </>
  );
}

/** What the approval record of an Edge Site page looks like. */
const ApprovalLog = () => (
  <figure className="log"><ul>
          <li><b>Home page, version 3</b><span>Checked against the Marketing Rule</span></li>
          <li><b>Two lines changed</b><span>Marked for the adviser</span></li>
          <li><b>Approved</b><span>By the compliance officer, December 2</span></li>
        </ul><figcaption>Sample approval record.</figcaption></figure>
);

function Marker({ pricing }: { pricing: PricingResult }) {
  return (
    <>
      <section className="m-hero"><div className="wrap"><div className="m-top"><Head as="h1" {...HERO.marker} /><Actions /></div><ReadDemo /></div></section>
      <Offers look="marker" pricing={pricing} />
      <section className="m-photo"><Image src="/looks/marker.webp" alt="A yellow highlighter resting on two printed pages: a website that says fee-only, and a Form ADV that lists commissions" width={1800} height={1240} sizes="100vw" /></section>
      <section className="sec s-steps"><div className="wrap"><Head title="How a review works" /><Steps /></div></section>
      <section className="sec s-ai"><div className="wrap split"><AiAnswer /><Head {...AI} /></div></section>
      <section className="sec s-peers"><div className="wrap split"><Head {...PEERS} />
        <figure className="m-rank-f">
          <div className="m-rank" role="img" aria-label="An illustration of one firm marked among a row of unnamed peers">
            {[38, 46, 52, 57, 63, 68, 74, 81, 90].map((h, i) => <span key={h} className={i === 5 ? 'you' : undefined} style={{ height: `${h}%` }} />)}
          </div>
          <div className="m-axis"><span>Fewer questions raised</span><span>More</span></div>
          <figcaption className="demo-note">Illustration, not real data. The marked bar is your firm.</figcaption>
        </figure>
      </div></section>
      <section className="sec s-edge"><div className="wrap split"><div><Head {...EDGE} /><Row><Btn href={edgeHref('marker')}>Ask about Edge Site</Btn></Row></div>
        <ApprovalLog />
      </div></section>
      <Apply {...APPLY} />
    </>
  );
}

const Art = ({ src, alt, w = 1300, h }: { src: string; alt: string; w?: number; h: number }) => (
  <div className="l-art"><Image src={`/looks/${src}.webp`} alt={alt} width={w} height={h} sizes="(min-width: 900px) 60vw, 100vw" /></div>
);

function Lens({ pricing }: { pricing: PricingResult }) {
  return (
    <>
      <section className="l-hero"><div className="l-art">
        <Image src="/looks/lens.webp" alt="A magnifying glass over a web page that says fee-only, beside a Form ADV that lists commissions" width={2000} height={1250} preload sizes="100vw" className="l-wide" />
        <Image src="/looks/lens-tall.webp" alt="A magnifying glass over a web page that says fee-only, beside a Form ADV that lists commissions" width={1200} height={1080} preload sizes="100vw" className="l-tall" />
      </div><div className="wrap"><div className="l-hero-text"><Head as="h1" {...HERO.lens} /><Actions /></div></div></section>
      <section className="sec s-ai"><div className="wrap split"><Head {...AI} /><AiAnswer /></div></section>
      <section className="sec s-read"><div className="wrap"><Head {...READ} /><ReadDemo /></div></section>
      <section className="sec s-peers"><div className="wrap"><Head {...PEERS} /><Art w={1500} h={632} src="peers" alt="Five upright pages in a row, the middle one yellow" /></div></section>
      <Offers look="lens" pricing={pricing} />
      <section className="sec s-steps"><div className="wrap"><Head title="How a review works" /><Steps /></div></section>
      <section className="sec s-edge"><div className="wrap split"><div><Head {...EDGE} /><Row><Btn href={edgeHref('lens')}>Ask about Edge Site</Btn></Row></div><ApprovalLog /></div></section>
      <Apply {...APPLY} />
    </>
  );
}

export default async function LookPage({ params, searchParams }: P & { searchParams: Promise<{ ground?: string }> }) {
  const { look } = await params;
  if (!isLook(look)) notFound();
  const pricing = await getPricing();
  if (look === 'fit') { const { ground } = await searchParams; return <Fit pricing={pricing} ground={isGround(ground) ? ground : 'dark'} />; }
  if (look === 'cornerstone') return <Cornerstone pricing={pricing} />;
  if (look === 'marker') return <Marker pricing={pricing} />;
  return <Lens pricing={pricing} />;
}
