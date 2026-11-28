import type { MetadataRoute } from "next";
import { PLATFORMS } from "@/config/formats";
import { SITE } from "@/config/site";
import { LOCALES, pathFor, type PageRef } from "@/i18n";

export const dynamic = "force-static";

/**
 * Cada página aparece en los dos idiomas, y cada entrada declara su equivalente (hreflang),
 * como recomienda Google para sitios multilingües.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: { page: PageRef; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { page: { kind: "home" }, priority: 1, changeFrequency: "monthly" },
    ...PLATFORMS.map((p) => ({ page: { kind: "platform", slug: p.slug } as PageRef, priority: 0.8, changeFrequency: "monthly" as const })),
    { page: { kind: "about" }, priority: 0.4, changeFrequency: "yearly" },
    { page: { kind: "privacy" }, priority: 0.2, changeFrequency: "yearly" },
    { page: { kind: "terms" }, priority: 0.2, changeFrequency: "yearly" },
  ];

  return pages.flatMap(({ page, priority, changeFrequency }) =>
    LOCALES.map((locale) => ({
      url: `${SITE.url}${pathFor(locale, page)}`,
      lastModified,
      changeFrequency,
      priority: locale === "es" ? priority : Math.round(priority * 0.9 * 10) / 10,
      alternates: {
        languages: Object.fromEntries([...LOCALES.map((l) => [l, `${SITE.url}${pathFor(l, page)}`]), ["x-default", `${SITE.url}${pathFor("es", page)}`]]),
      },
    })),
  );
}
