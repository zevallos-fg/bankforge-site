import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPricing } from '@/app/lib/pricing-server';
import type { PricingResult } from '@/app/lib/pricing';
import { AI, APPLY, CTA, EDGE, HERO, isLook, LOOK_NAME, PEERS, READ } from '../copy';
import { AiAnswer, Apply, Btn, Head, Offers, Row, Steps } from '../parts';
import ReadDemo from '../ReadDemo';

type P = { params: Promise<{ look: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { look } = await params;
  return isLook(look) ? { title: `${LOOK_NAME[look]} look`, description: HERO[look].body } : {};
}

const Actions = () => <Row><Btn href="#apply">{CTA.apply}</Btn><Btn quiet href="#prices">{CTA.prices}</Btn></Row>;
const edgeHref = (look: string) => `/looks/${look}?offer=edge-ria-site#apply`;

function Cornerstone({ pricing }: { pricing: PricingResult }) {
  return (
    <>
      <section className="c-hero">
        <Image src="/looks/wall.webp" alt="A long wall of large fitted stones at Sacsayhuamán, Peru, under a clear blue sky" fill preload sizes="100vw" className="c-hero-img" />
        <div className="wrap c-hero-in"><div className="c-hero-text"><Head as="h1" {...HERO.cornerstone} /><Actions /></div></div>
      </section>
      <section className="sec s-read"><div className="wrap"><Head {...READ} /><ReadDemo /></div></section>
      <section className="sec s-ai"><div className="wrap split"><Head {...AI} /><AiAnswer /></div></section>
      <section className="c-peers">
        <Image src="/looks/gate.webp" alt="A stone gateway at Sacsayhuamán, its blocks cut to fit one another" fill sizes="100vw" className="c-peers-img" />
        <div className="wrap"><div className="c-peers-text"><Head {...PEERS} /></div></div>
      </section>
      <Offers look="cornerstone" pricing={pricing} />
      <section className="sec s-steps"><div className="wrap"><Head title="How a review works" /><Steps /></div></section>
      <section className="sec s-edge"><div className="wrap"><Head {...EDGE} /><Row><Btn href={edgeHref('cornerstone')}>Ask about Edge Site</Btn></Row></div></section>
      <Apply {...APPLY} />
    </>
  );
}

function Marker({ pricing }: { pricing: PricingResult }) {
  return (
    <>
      <section className="m-hero"><div className="wrap"><div className="m-top"><Head as="h1" {...HERO.marker} /><Actions /></div><ReadDemo /></div></section>
      <section className="sec s-ai"><div className="wrap split"><AiAnswer /><Head {...AI} /></div></section>
      <section className="sec s-peers"><div className="wrap"><Head {...PEERS} />
        <div className="m-rank" role="img" aria-label="An illustration of one firm marked among a row of unnamed peers">
          {[38, 46, 52, 57, 63, 68, 74, 81, 90].map((h, i) => <span key={h} className={i === 5 ? 'you' : undefined} style={{ height: `${h}%` }} />)}
        </div>
        <p className="demo-note">Illustration, not real data. The marked bar is your firm.</p>
      </div></section>
      <Offers look="marker" pricing={pricing} />
      <section className="sec s-steps"><div className="wrap"><Head title="How a review works" /><Steps /></div></section>
      <section className="sec s-edge"><div className="wrap"><Head {...EDGE} /><Row><Btn href={edgeHref('marker')}>Ask about Edge Site</Btn></Row></div></section>
      <Apply {...APPLY} />
    </>
  );
}

const Art = ({ src, alt, h }: { src: string; alt: string; h: number }) => (
  <div className="l-art"><Image src={`/looks/${src}.webp`} alt={alt} width={1300} height={h} sizes="(min-width: 900px) 60vw, 100vw" /></div>
);

function Lens({ pricing }: { pricing: PricingResult }) {
  return (
    <>
      <section className="l-hero"><div className="l-art">
        <Image src="/looks/lens.webp" alt="A magnifying glass over a printed web page, with the Form ADV beside it" width={2000} height={1250} preload sizes="100vw" className="l-wide" />
        <Image src="/looks/lens-tall.webp" alt="A magnifying glass over a printed web page, with the Form ADV beside it" width={1200} height={1080} preload sizes="100vw" className="l-tall" />
      </div><div className="wrap"><div className="l-hero-text"><Head as="h1" {...HERO.lens} /><Actions /></div></div></section>
      <section className="sec s-read"><div className="wrap"><Head {...READ} /><ReadDemo /></div></section>
      <section className="sec s-ai"><div className="wrap split"><Head {...AI} /><Art h={923} src="bubbles" alt="Three glossy speech blocks, one of them clear glass" /></div></section>
      <section className="sec s-peers"><div className="wrap split"><Art h={1100} src="stack" alt="A stack of blocks with one glass layer glowing in the middle" /><Head {...PEERS} /></div></section>
      <Offers look="lens" pricing={pricing} />
      <section className="sec s-steps"><div className="wrap"><Head title="How a review works" /><Steps /></div></section>
      <section className="sec s-edge"><div className="wrap"><Head {...EDGE} /><Row><Btn href={edgeHref('lens')}>Ask about Edge Site</Btn></Row></div></section>
      <Apply {...APPLY} />
    </>
  );
}

export default async function LookPage({ params }: P) {
  const { look } = await params;
  if (!isLook(look)) notFound();
  const pricing = await getPricing();
  if (look === 'cornerstone') return <Cornerstone pricing={pricing} />;
  if (look === 'marker') return <Marker pricing={pricing} />;
  return <Lens pricing={pricing} />;
}
