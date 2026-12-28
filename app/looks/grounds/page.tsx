import type { Metadata } from 'next';
import { previewMeta, previewOnly } from '@/app/lib/preview-only';
import { GROUNDS } from '../copy';

export const metadata: Metadata = previewMeta({ title: 'Dark or warm', robots: { index: false, follow: false } });

/** HQ5.LK.1: the two grounds side by side, live, on a computer and on a phone, so one can be picked. */
export default function Grounds() {
  previewOnly();
  return (
    <main className="gr">
      <style>{`.gr{padding:1.5rem;font-family:system-ui,sans-serif;color:#1d1c1a;background:#fff}.gr h1{font-size:1.75rem;font-weight:700}.gr-row{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-top:1.25rem}.gr h2{font-size:1.25rem;font-weight:700;margin-bottom:.5rem}.gr a{text-decoration:underline}.gr-d{position:relative;overflow:hidden;border:1px solid #d8d5cd;container-type:inline-size;aspect-ratio:1440/860}.gr-d iframe{border:0;width:1440px;height:860px;transform-origin:0 0;transform:scale(calc(100cqw / 1440px))}.gr-p{border:1px solid #d8d5cd;width:375px;max-width:100%;height:780px;margin-top:1.5rem}@media(max-width:60rem){.gr{padding:1rem}.gr-row{gap:.75rem}.gr-d{display:none}.gr-p{margin-top:0;height:34rem}}`}</style>
      <h1>Dark or warm?</h1>
      <div className="gr-row">
        {GROUNDS.map((g) => (
          <section key={g}>
            <h2><a href={`/looks/fit?ground=${g}`}>{g === 'dark' ? 'Dark ground' : 'Warm ground'}, full page</a></h2>
            <div className="gr-d"><iframe src={`/looks/fit?ground=${g}`} title={`${g} ground on a computer`} /></div>
            <iframe className="gr-p" src={`/looks/fit?ground=${g}`} title={`${g} ground on a phone`} />
          </section>
        ))}
      </div>
    </main>
  );
}
