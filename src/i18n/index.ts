import type { Locale } from "./config";
import { en } from "./en";
import { es, type Dict } from "./es";

export type { Dict } from "./es";
export * from "./config";

const DICTS: Record<Locale, Dict> = { es, en };

/** Diccionario de un idioma (sirve en componentes de servidor y de cliente). */
export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}
