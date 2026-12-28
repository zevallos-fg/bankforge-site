import type { ReactNode } from 'react';
import { previewOnly } from '@/app/lib/preview-only';

export default function TrialLooksLayout({ children }: { children: ReactNode }) {
  previewOnly();
  return children;
}
