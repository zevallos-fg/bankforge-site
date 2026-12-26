'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { Ground } from './copy';

/**
 * HQ5.LK.1: the glass, live, over a picture of two sheets of paper: a sample web page beside a sample Form ADV.
 * The picture comes from design/set/scene.py. The glass is a second render from the same camera, with its own shadow; what
 * it enlarges is the same picture, larger, cut to the ring. It reads down the page, then stops on the line the filing does
 * not match. A mouse or a finger can move it. With reduced motion it is already in place.
 * Every position is a percentage of the picture, so nothing drifts when the picture is resized.
 */
export type Shot = { file: string; ratio: number; from: [number, number]; mid: [number, number]; rest: [number, number]; alt: string; className: string };
const ease = (v: number) => { const c = Math.min(1, Math.max(0, v)); return c * c * (3 - 2 * c); };

export default function Glass({ shot, ground }: { shot: Shot; ground: Ground }) {
  const box = useRef<HTMLDivElement>(null); const raf = useRef(0); const drag = useRef(false);
  const { from, mid, rest } = shot;
  const put = useCallback((x: number, y: number) => {
    const b = box.current; if (!b) return;
    b.style.setProperty('--x', String(x)); b.style.setProperty('--y', String(y));
    (b.closest('.f-hero') as HTMLElement | null)?.setAttribute('data-found', String(Math.abs(y - rest[1]) < 3 && Math.abs(x - rest[0]) < 14));
  }, [rest]);

  useEffect(() => {
    const b = box.current; if (!b || !b.offsetWidth) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { put(...rest); return; }
    let t0 = 0; put(...from);
    // Two passes: down to the last line, a short stop to read it, then back up to the line that does not match.
    const step = (t: number) => {
      const a = ease((t - t0 - 250) / 1300); const c = ease((t - t0 - 2050) / 1100);
      put(from[0] + (mid[0] - from[0]) * a + (rest[0] - mid[0]) * c, from[1] + (mid[1] - from[1]) * a + (rest[1] - mid[1]) * c);
      if (c < 1) raf.current = requestAnimationFrame(step);
    };
    // It waits until the papers are in view: on a phone they sit under the headline.
    const io = new IntersectionObserver((e) => { if (!e.some((x) => x.isIntersecting)) return; io.disconnect(); t0 = performance.now(); raf.current = requestAnimationFrame(step); }, { threshold: 0.6 });
    io.observe(b.querySelector('.k-papers') ?? b);
    return () => { cancelAnimationFrame(raf.current); io.disconnect(); };
  }, [put, from, mid, rest]);

  const move = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect(); if (!r) return; cancelAnimationFrame(raf.current);
    // Under a finger the glass sits a little higher, so the finger does not cover what it enlarges.
    put(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100 - (e.pointerType === 'mouse' ? 0 : 11));
  };
  const src = `/looks/${shot.file}-${ground}.webp`;
  return (
    <div className={`k-shot ${shot.className}`} ref={box} style={{ aspectRatio: shot.ratio, ['--pic' as string]: `url(${src})`, ['--ratio' as string]: shot.ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- the glass enlarges this same file, so it is fetched once */}
      <img src={src} alt={shot.alt} width={3000} height={Math.round(3000 / shot.ratio)} />
      <div className="k-papers" onPointerMove={(e) => { if (e.pointerType === 'mouse') move(e); }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') put(...rest); }} />
      <div className="k-glass" aria-hidden="true"><i onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (drag.current) move(e); }} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }} /><b /></div>
    </div>
  );
}
