import { notFound } from 'next/navigation';

/**
 * Pages Fernando has not cleared answer on a preview and give "not found" in production (WEB3.S.1): the draft State of RIA
 * report and the three trial looks. noindex alone would still leave them readable at a public address.
 */
export function previewOnly(vercelEnv: string | undefined = process.env.VERCEL_ENV): void {
  if (vercelEnv === 'production') notFound();
}
