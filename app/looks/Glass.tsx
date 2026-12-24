'use client';

import { useCallback, useEffect, useRef } from 'react';
import { MARKS } from './copy';

/**
 * GTM8.D.5: the product, working, in the first view. A sample web page, a sample filing, and a glass that reads down the
 * page and stops on the line the filing does not match. The glass shows a real enlarged copy of the page under it, so the
 * words are page text: sharp at any size, with no picture edge. A visitor can move it. With reduced motion it is already
 * in place. The enlarged copy is hidden from screen readers; the caption says what the scene shows.
 */
const Page = () => (
  <>
    <p className="g-firm">Sample Adviser LLC</p>
    <p className="g-sub">Planning for families, one plan at a time.</p>
    <ul>{MARKS.map((m) => <li key={m.id} data-line={m.id}><span>{m.id === 'fee' ? <>We are a <em>fee-only firm.</em></> : m.line}</span></li>)}</ul>
    <p className="g-more">Meet the team. Our approach. Contact.</p>
  </>
);
const FILED: [string, boolean][] = [['A percentage of assets', true], ['Hourly charges', false], ['Fixed fees', false], ['Commissions', true], ['Performance-based fees', false]];

export default function Glass() {
  const scene = useRef<HTMLDivElement>(null); const page = useRef<HTMLDivElement>(null); const raf = useRef(0);

  const put = useCallback((x: number, y: number) => {
    const s = scene.current; const p = page.current; if (!s || !p) return;
    s.style.setProperty('--x', `${x}px`); s.style.setProperty('--y', `${y}px`); s.style.setProperty('--w', `${p.offsetWidth}px`); s.style.setProperty('--h', `${p.offsetHeight}px`);
    const line = p.querySelector<HTMLElement>('[data-line="fee"]'); if (!line) return;
    s.dataset.found = String(Math.abs(y - (line.offsetTop + line.offsetHeight / 2)) < line.offsetHeight * 0.9);
  }, []);
  const rest = useCallback(() => {
    const l = page.current?.querySelector<HTMLElement>('[data-line="fee"] em'); return l ? { x: l.offsetLeft + l.offsetWidth / 2, y: l.offsetTop + l.offsetHeight / 2 } : { x: 0, y: 0 };
  }, []);

  useEffect(() => {
    const p = page.current; if (!p) return;
    const settle = () => { const r = rest(); put(r.x, r.y); };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) settle();
    else {
      const t0 = performance.now(); const from = { x: p.offsetWidth * 0.72, y: p.offsetHeight * 0.92 };
      const step = (t: number) => { const r = rest(); const k = Math.min(1, Math.max(0, (t - t0 - 500) / 2100)); const e = 1 - (1 - k) ** 3; put(from.x + (r.x - from.x) * e + Math.sin(k * Math.PI) * 46, from.y + (r.y - from.y) * e); if (k < 1) raf.current = requestAnimationFrame(step); };
      raf.current = requestAnimationFrame(step);
    }
    let first = true;
    const ro = new ResizeObserver(() => { if (first) { first = false; return; } settle(); }); ro.observe(p);
    return () => { cancelAnimationFrame(raf.current); ro.disconnect(); };
  }, [put, rest]);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !page.current) return; cancelAnimationFrame(raf.current);
    const b = page.current.getBoundingClientRect(); put(((e.clientX - b.left) / b.width) * page.current.offsetWidth, ((e.clientY - b.top) / b.height) * page.current.offsetHeight);
  };
  return (
    <figure className="g" ref={scene} data-found="false">
      <div className="g-web" onPointerMove={move} onPointerLeave={(e) => { if (e.pointerType === 'mouse') { const r = rest(); put(r.x, r.y); } }}>
        <p className="g-tab">Your website</p>
        <div className="g-page" ref={page}><Page /></div>
        <div className="g-glass" aria-hidden="true"><div className="g-in"><div className="g-page g-copy"><Page /></div></div><i /></div>
      </div>
      <div className="g-adv">
        <p className="g-tab">Your Form ADV</p>
        <p className="g-item">Part 1A, Item 5.E</p>
        <p className="g-q">How is the firm compensated?</p>
        <ul>{FILED.map(([t, on]) => <li key={t} className={`${on ? 'on' : ''}${t === 'Commissions' ? ' hit' : ''}`}><b aria-hidden="true" />{t}{on && <span className="sr"> (checked)</span>}</li>)}</ul>
      </div>
      <figcaption>The page says fee-only. The filing lists commissions. Sample, not a real firm.</figcaption>
    </figure>
  );
}
