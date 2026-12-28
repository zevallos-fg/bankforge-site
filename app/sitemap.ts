import { MetadataRoute } from 'next';
import { ROUTES, absoluteUrl } from './lib/site';
import dates from './lib/page-dates.json';

/**
 * Generated from ROUTES and SITE_URL. No hostname is written here — repointing
 * the site to another domain is one environment variable, not a sitemap edit.
 * `lastModified` is the day the page's own words last changed, from design/set/page-dates.mjs, never the build time.
 * /terms and /privacy are deliberately absent: they are noindex until counsel
 * publishes them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: (dates as Record<string, string>)[r.path],
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
