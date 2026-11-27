import type { MetadataRoute } from "next";
import { PLATFORMS } from "@/config/formats";
import { SITE } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...PLATFORMS.map((p) => ({
      url: `${SITE.url}/redimensionar/${p.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/privacidad/`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
