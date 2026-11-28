import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { alternatesFor, getDict, type Locale, type PageRef } from "@/i18n";

/** Imagen para compartir de una página (una por idioma y por red). */
export function ogImage(locale: Locale, platformSlug?: string) {
  const prefix = locale === "es" ? "" : "en-";
  const url = platformSlug ? `/og/${prefix}${platformSlug}.png` : locale === "es" ? "/og.png" : "/og-en.png";
  return { url, width: 1200, height: 630, alt: getDict(locale).meta.siteName };
}

/** Metadatos completos de una página: título, descripción, canonical + hreflang, Open Graph y Twitter. */
export function pageMetadata({
  locale,
  page,
  title,
  description,
  platformSlug,
}: {
  locale: Locale;
  page: PageRef;
  title: string;
  description: string;
  platformSlug?: string;
}): Metadata {
  const t = getDict(locale);
  const alternates = alternatesFor(locale, page);
  const image = ogImage(locale, platformSlug);
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type: "website",
      url: alternates.canonical,
      title,
      description,
      siteName: t.meta.siteName,
      locale: t.meta.ogLocale,
      alternateLocale: locale === "es" ? getDict("en").meta.ogLocale : getDict("es").meta.ogLocale,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Metadatos base del layout de cada idioma. */
export function layoutMetadata(locale: Locale): Metadata {
  const t = getDict(locale);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.siteName, template: `%s | ${t.meta.siteName}` },
    applicationName: t.meta.siteName,
    icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
    formatDetection: { telephone: false },
  };
}
