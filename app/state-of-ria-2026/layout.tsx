import type { ReactNode } from 'react';
import { previewOnly } from '@/app/lib/preview-only';

export default function DraftReportLayout({ children }: { children: ReactNode }) {
  previewOnly();
  return children;
}
