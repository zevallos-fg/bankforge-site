import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

/**
 * Pages Fernando has not cleared answer on a preview and give "not found" in production (WEB3.S.1): the draft State of RIA
 * report and the three trial looks. noindex alone would still leave them readable at a public address.
 * Call it FIRST IN EACH PAGE, not only in a layout: Next.js still renders a page under a layout that says not found, and sends
 * the page's text in the source of the 404 (found by the pre-publish check, WEB3.L.1).
 */
export function previewOnly(vercelEnv: string | undefined = process.env.VERCEL_ENV): void {
  if (vercelEnv === 'production') notFound();
}

/** The page's own title on a preview; a plain "Not found" in production, so the 404 does not name the draft. */
export const previewMeta = (m: Metadata, vercelEnv: string | undefined = process.env.VERCEL_ENV): Metadata =>
  vercelEnv === 'production' ? { title: 'Not found', robots: { index: false, follow: false } } : m;
