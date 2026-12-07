import type { MetadataRoute } from "next";
import { TRAVEL_SERVICES, TRAVEL_SITE } from "@/lib/travel-data";

const BASE = TRAVEL_SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const serviceUrls = TRAVEL_SERVICES.map((s) => ({
    url: `${BASE}/travel/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: `${BASE}/travel`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 1.0,
    },
    ...serviceUrls,
  ];
}
