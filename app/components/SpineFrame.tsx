'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';

/**
 * Wraps every page in the template its spine record names (GTM7.T3).
 *
 * The record map is passed in from the server layout (app/lib/spine.ts); this
 * component only looks up the current path in it. A path with no record renders in
 * the document template and says so in its data attributes, so a page that is not
 * on the spine is visible rather than silently themed like one that is.
 */
export type FrameRecord = {
  slug: string;
  version_no: number;
  asset_version_id: string;
  template_ref: string;
};

export default function SpineFrame({
  records,
  children,
}: {
  records: FrameRecord[];
  children: React.ReactNode;
}) {
  const path = usePathname() ?? '/';
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const rec = records.find((r) => r.slug === clean);
  return (
    <div
      className="spine-frame flex-1"
      data-template={rec?.template_ref ?? 'tiqsi.document'}
      data-asset-version={rec ? `${rec.slug}@v${rec.version_no}` : 'none'}
      data-asset-version-id={rec?.asset_version_id ?? ''}
    >
      {children}
    </div>
  );
}

/** Preview only: flip the theme with one click so a reviewer can compare. */
export function ThemeSwitch({ themes, active }: { themes: { name: string; label: string }[]; active: string }) {
  const [current, setCurrent] = useState(active);
  const next = themes[(themes.findIndex((t) => t.name === current) + 1) % themes.length];
  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.setAttribute('data-theme', next.name);
        setCurrent(next.name);
      }}
      className="fixed bottom-4 right-4 z-50 rounded-md border border-gray-300 bg-white px-3 py-2 text-xs text-gray-700 shadow"
      aria-label={`Preview only: switch theme to ${next.label}`}
    >
      Preview theme: {themes.find((t) => t.name === current)?.label} (switch)
    </button>
  );
}
