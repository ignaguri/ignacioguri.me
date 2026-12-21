import type { MetadataRoute } from "next";

import { playgroundApps } from "@lib/data/playground";
import { SITE_URL } from "@lib/data/profile";
import { getRoutableSlugs } from "@lib/playground";

/**
 * Bump this when page content meaningfully changes. Deliberately a constant:
 * `new Date()` would report "just modified" on every crawl, which trains
 * crawlers to ignore the field.
 */
const LAST_CONTENT_UPDATE = "2026-12-21";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_CONTENT_UPDATE);

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/playground`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...getRoutableSlugs(playgroundApps).map((slug) => ({
      url: `${SITE_URL}/playground/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
