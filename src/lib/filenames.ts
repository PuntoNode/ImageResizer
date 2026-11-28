/**
 * Nombres de los archivos descargados. Patrón:
 *
 *   {foto}_{red}-{formato}_{ancho}x{alto}[_sin-recortar].{ext}
 *   atardecer_instagram-historia-reel_1080x1920.jpg
 *   atardecer_youtube-miniatura_1280x720_sin-recortar.png
 *
 * - "_" separa las partes y "-" une las palabras: se lee bien y se ordena por foto y red.
 * - Solo minúsculas, números, "-" y "_": funciona en Windows, macOS, Android, iPhone y al subirlo a cualquier web.
 * - Las palabras van en el idioma de la página (es/en).
 * - En el ZIP, cada red va en su carpeta (instagram/, youtube/…) cuando hay más de una.
 */
import type { Platform, SocialFormat } from "@/config/formats";
import type { FitMode } from "@/lib/crop";
import type { Locale } from "@/i18n/config";

const WORDS = {
  fallback: { es: "imagen", en: "image" },
  zip: { es: "redes-sociales", en: "social-media" },
  uncropped: { es: "sin-recortar", en: "uncropped" },
} as const;

/** Nombre que reciben las imágenes pegadas desde el portapapeles. */
export const PASTED_FILE_STEM = "pasted-image";

/** Nombres reservados en Windows: un archivo no puede llamarse así. */
const RESERVED = /^(con|prn|aux|nul|com\d|lpt\d)$/i;
/** Nombres sin información que no conviene repetir tal cual (portapapeles, capturas genéricas). */
const MEANINGLESS = /^(pasted-image|imagen-pegada|image|imagen|blob|untitled|sin-titulo)$/;

const pad = (n: number) => String(n).padStart(2, "0");

/** "Mi Foto (Ñandú) #1" → "mi-foto-nandu-1" */
export function slugify(text: string, max = 40): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/, "");
}

/** Fecha local "2026-11-27". */
export function isoDate(d = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Primera parte del nombre, a partir del archivo original. Si no aporta nada (imagen pegada,
 * "image.png"…), se usa "imagen-2026-11-27-1530" para que no se pisen descargas distintas.
 */
export function baseName(original: string, locale: Locale, now = new Date()): string {
  const stem = slugify(original.replace(/\.[a-z0-9]{1,5}$/i, ""));
  if (!stem || MEANINGLESS.test(stem)) {
    return `${WORDS.fallback[locale]}-${isoDate(now)}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  }
  return RESERVED.test(stem) ? `${stem}-foto` : stem;
}

export interface FileNameParts {
  base: string;
  platform: Platform;
  format: SocialFormat;
  mode: FitMode;
  ext: string;
  locale: Locale;
}

/** Nombre de una imagen descargada. */
export function imageFileName({ base, platform, format, mode, ext, locale }: FileNameParts): string {
  const suffix = mode === "contain" ? `_${WORDS.uncropped[locale]}` : "";
  return `${base}_${platform.slug}-${format.file[locale]}_${format.width}x${format.height}${suffix}.${ext}`;
}

/** Ruta dentro del ZIP: en una carpeta por red si se descargan varias redes. */
export function zipEntryName(parts: FileNameParts, useFolders: boolean): string {
  const name = imageFileName(parts);
  return useFolders ? `${parts.platform.slug}/${name}` : name;
}

/** "atardecer_redes-sociales_2026-11-27.zip" (sin repetir la fecha si la base ya la lleva). */
export function zipFileName(base: string, locale: Locale, now = new Date()): string {
  const date = isoDate(now);
  return base.includes(date) ? `${base}_${WORDS.zip[locale]}.zip` : `${base}_${WORDS.zip[locale]}_${date}.zip`;
}
