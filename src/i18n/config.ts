/**
 * Idiomas del sitio. El español vive en la raíz (/) porque es el público principal;
 * el inglés bajo /en/. Cada página tiene su equivalente en el otro idioma.
 */
export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** Texto en ambos idiomas. */
export type L10n = Record<Locale, string>;

/** Clave en localStorage donde se recuerda el idioma elegido (también la usa el script de detección). */
export const LOCALE_STORAGE_KEY = "lang";

const PREFIX: Record<Locale, string> = { es: "", en: "/en" };
const SEGMENTS = {
  platform: { es: "redimensionar", en: "resize" },
  privacy: { es: "privacidad", en: "privacy" },
  about: { es: "acerca-de", en: "about" },
  terms: { es: "terminos", en: "terms" },
} as const;

export const paths = {
  home: (l: Locale) => `${PREFIX[l]}/`,
  platform: (l: Locale, slug: string) => `${PREFIX[l]}/${SEGMENTS.platform[l]}/${slug}/`,
  privacy: (l: Locale) => `${PREFIX[l]}/${SEGMENTS.privacy[l]}/`,
  about: (l: Locale) => `${PREFIX[l]}/${SEGMENTS.about[l]}/`,
  terms: (l: Locale) => `${PREFIX[l]}/${SEGMENTS.terms[l]}/`,
};

/** Páginas de texto con una sola ruta por idioma. */
type InfoPage = "privacy" | "about" | "terms";
const INFO_PAGES: InfoPage[] = ["privacy", "about", "terms"];

/** Tipo de página, para calcular su equivalente en el otro idioma. */
export type PageRef = { kind: "home" } | { kind: "platform"; slug: string } | { kind: InfoPage };

export function pathFor(l: Locale, page: PageRef): string {
  if (page.kind === "platform") return paths.platform(l, page.slug);
  return page.kind === "home" ? paths.home(l) : paths[page.kind](l);
}

/** Reconoce una ruta del sitio (con barra final o sin ella). */
export function parsePath(pathname: string): { locale: Locale; page: PageRef } {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const locale: Locale = p === "/en/" || p.startsWith("/en/") ? "en" : "es";
  const rest = locale === "en" ? p.slice(3) : p;
  const parts = rest.split("/").filter(Boolean);
  if (parts[0] === SEGMENTS.platform[locale] && parts[1]) return { locale, page: { kind: "platform", slug: parts[1] } };
  const info = INFO_PAGES.find((k) => parts[0] === SEGMENTS[k][locale]);
  if (info) return { locale, page: { kind: info } };
  return { locale, page: { kind: "home" } };
}

/** `alternates` de Next (canonical + hreflang) para una página. */
export function alternatesFor(locale: Locale, page: PageRef) {
  return {
    canonical: pathFor(locale, page),
    languages: {
      es: pathFor("es", page),
      en: pathFor("en", page),
      "x-default": pathFor(DEFAULT_LOCALE, page),
    },
  };
}
