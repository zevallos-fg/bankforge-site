'use client';

import { useState } from 'react';
import { MARKS } from './copy';

/** The product, working: a sample adviser page with four marked lines, and the question each one raises. */
export default function ReadDemo({ start = MARKS[0].id }: { start?: string }) {
  const [on, setOn] = useState(start);
  const m = MARKS.find((x) => x.id === on) ?? MARKS[0];
  return (
    <div className="demo">
      <div className="demo-page">
        <p className="demo-firm">Sample Adviser LLC</p>
        <p className="demo-lead">Planning for families, one plan at a time.</p>
        <div className="demo-lines">
          {MARKS.map((x) => (
            <button key={x.id} type="button" className="mark" aria-pressed={x.id === on} onClick={() => setOn(x.id)}>
              <span>{x.line}</span>
            </button>
          ))}
        </div>
        <p className="demo-note">Sample page. Not a real firm.</p>
      </div>
      <div className="demo-ask" aria-live="polite">
        <p className="demo-src">{m.source}</p>
        <p className="demo-said">{m.line}</p>
        <p className="demo-q">{m.ask}</p>
        <p className="demo-note">For counsel to decide.</p>
      </div>
    </div>
  );
}
