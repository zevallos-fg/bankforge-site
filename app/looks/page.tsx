import type { Metadata } from 'next';
import { previewMeta, previewOnly } from '@/app/lib/preview-only';
import Link from 'next/link';
import { LOOK_IDEA, LOOK_NAME, LOOKS } from './copy';

export const metadata: Metadata = previewMeta({ title: 'Three looks', robots: { index: false, follow: false } });

export default function LooksIndex() {
  previewOnly();
  return (
    <main style={{ maxWidth: '44rem', margin: '0 auto', padding: '4rem 1.5rem' }}>
      <h1 style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1.1 }}>Three looks for Tiqsi</h1>
      <p style={{ marginTop: '1rem', fontSize: '1.125rem' }}>Same words and prices in each. Pick the one that feels like us.</p>
      <ul style={{ marginTop: '2rem' }}>
        {LOOKS.map((l) => (
          <li key={l} style={{ borderTop: '2px solid currentColor' }}>
            <Link href={`/looks/${l}`} style={{ display: 'block', padding: '1.25rem 0', fontSize: '1.5rem', fontWeight: 600 }}>
              {LOOK_NAME[l]}
              <span style={{ display: 'block', fontSize: '1.0625rem', fontWeight: 400 }}>{LOOK_IDEA[l]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
