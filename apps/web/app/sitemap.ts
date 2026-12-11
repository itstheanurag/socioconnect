import type { MetadataRoute } from "next";
import { PLATFORM_SLUGS } from "@/lib/marketing/platforms-data";
import { ALTERNATIVE_SLUGS, COMPARE_SLUGS } from "@/lib/marketing/competitors-data";
import { ALL_TOOLS } from "@/component/tools/tools-cross-links";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://socioconnect.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: APP_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${APP_URL}/demo`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${APP_URL}/docs/mcp`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${APP_URL}/alternatives`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${APP_URL}/changelog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${APP_URL}/security`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${APP_URL}/press`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${APP_URL}/support`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${APP_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${APP_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const platformRoutes: MetadataRoute.Sitemap = PLATFORM_SLUGS.map((slug) => ({
    url: `${APP_URL}/platforms/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS.map((tool) => ({
    url: `${APP_URL}/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const compareRoutes: MetadataRoute.Sitemap = COMPARE_SLUGS.map((slug) => ({
    url: `${APP_URL}/compare/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const alternativeRoutes: MetadataRoute.Sitemap = ALTERNATIVE_SLUGS.map((slug) => ({
    url: `${APP_URL}/alternatives/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...platformRoutes,
    ...toolRoutes,
    ...compareRoutes,
    ...alternativeRoutes,
  ];
}
