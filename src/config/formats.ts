/**
 * Medidas de imagen por red social (con textos en español e inglés).
 *
 * Verificado el 27/11/2026 contra la ayuda oficial cuando existe
 * (YouTube: support.google.com/youtube/answer/12950272 -> banner 2560×1440 con zona
 * segura 1546×423, foto de perfil 800×800, miniatura 1280×720) y, para las plataformas
 * que no publican medidas oficiales para publicaciones orgánicas (Instagram, TikTok,
 * Facebook, X, LinkedIn, WhatsApp), contra las guías actualizadas de 2026 de Buffer,
 * Sprout Social, Hootsuite y Metricool, que coinciden en estos valores.
 *
 * Para actualizar: cambia `width`/`height`, revisa `ratio` y actualiza la fecha de arriba.
 * `file` es el nombre corto que se usa en los archivos descargados (minúsculas y guiones).
 */
import type { L10n } from "@/i18n/config";

export type PlatformId = "instagram" | "youtube" | "tiktok" | "facebook" | "x" | "linkedin" | "whatsapp";

export interface Platform {
  id: PlatformId;
  /** Nombre visible (igual en ambos idiomas). */
  name: string;
  /** Segmento de URL: /redimensionar/[slug]/ y /en/resize/[slug]/. También se usa en los nombres de archivo. */
  slug: string;
  /** Color de marca aproximado (ícono y detalles de la interfaz). */
  color: string;
  /** Descripción corta de lo que se puede crear para esta red. */
  tagline: L10n;
}

export interface SocialFormat {
  id: string;
  platform: PlatformId;
  name: L10n;
  /** Nombre corto para el archivo descargado (sin la red ni las medidas). */
  file: L10n;
  width: number;
  height: number;
  /** Proporción legible (ej. "4:5"). */
  ratio: string;
  /** Se muestra con una guía circular (fotos de perfil). */
  circle?: boolean;
  /** Seleccionado por defecto en la página principal. */
  popular?: boolean;
  /** Consejo breve que se muestra en la guía de medidas. */
  note?: L10n;
}

export const PLATFORMS: Platform[] = [
  { id: "instagram", name: "Instagram", slug: "instagram", color: "#E1306C", tagline: { es: "Feed, historias, reels y perfil", en: "Feed, stories, reels and profile" } },
  { id: "youtube", name: "YouTube", slug: "youtube", color: "#FF0000", tagline: { es: "Miniaturas, portada y perfil", en: "Thumbnails, banner and profile" } },
  { id: "tiktok", name: "TikTok", slug: "tiktok", color: "#25F4EE", tagline: { es: "Videos verticales y perfil", en: "Vertical videos and profile" } },
  { id: "facebook", name: "Facebook", slug: "facebook", color: "#1877F2", tagline: { es: "Publicaciones, portada e historias", en: "Posts, cover and stories" } },
  { id: "x", name: "X (Twitter)", slug: "x-twitter", color: "#71767B", tagline: { es: "Publicaciones, cabecera y perfil", en: "Posts, header and profile" } },
  { id: "linkedin", name: "LinkedIn", slug: "linkedin", color: "#0A66C2", tagline: { es: "Publicaciones, portada y perfil", en: "Posts, cover and profile" } },
  { id: "whatsapp", name: "WhatsApp", slug: "whatsapp", color: "#25D366", tagline: { es: "Estados y foto de perfil", en: "Status and profile photo" } },
];

const PROFILE = { name: { es: "Foto de perfil", en: "Profile photo" }, file: { es: "perfil", en: "profile" } };
const SQUARE_POST = { name: { es: "Publicación cuadrada", en: "Square post" }, file: { es: "publicacion-cuadrada", en: "square-post" } };
const PORTRAIT_POST = { name: { es: "Publicación vertical", en: "Portrait post" }, file: { es: "publicacion-vertical", en: "portrait-post" } };
const POST_IMAGE = { name: { es: "Imagen de publicación", en: "Post image" }, file: { es: "publicacion", en: "post" } };
const STORY = { name: { es: "Historia", en: "Story" }, file: { es: "historia", en: "story" } };

export const FORMATS: SocialFormat[] = [
  // Instagram
  { id: "instagram-cuadrado", platform: "instagram", ...SQUARE_POST, width: 1080, height: 1080, ratio: "1:1", popular: true },
  {
    id: "instagram-vertical", platform: "instagram", ...PORTRAIT_POST, width: 1080, height: 1350, ratio: "4:5", popular: true,
    note: { es: "La que más espacio ocupa en el feed.", en: "Takes up the most space in the feed." },
  },
  {
    id: "instagram-vertical-3-4", platform: "instagram", name: { es: "Publicación vertical 3:4", en: "Portrait post 3:4" },
    file: { es: "publicacion-vertical-3x4", en: "portrait-post-3x4" }, width: 1080, height: 1440, ratio: "3:4",
    note: { es: "Coincide con la vista previa de la cuadrícula del perfil.", en: "Matches the profile grid preview." },
  },
  {
    id: "instagram-historia-reel", platform: "instagram", name: { es: "Historia / Reel", en: "Story / Reel" },
    file: { es: "historia-reel", en: "story-reel" }, width: 1080, height: 1920, ratio: "9:16", popular: true,
    note: { es: "Deja libres ~250 px arriba y abajo para la interfaz.", en: "Leave ~250 px free at the top and bottom for the app interface." },
  },
  { id: "instagram-perfil", platform: "instagram", ...PROFILE, width: 320, height: 320, ratio: "1:1", circle: true },

  // YouTube
  {
    id: "youtube-miniatura", platform: "youtube", name: { es: "Miniatura de video", en: "Video thumbnail" },
    file: { es: "miniatura", en: "thumbnail" }, width: 1280, height: 720, ratio: "16:9", popular: true,
    note: { es: "Máximo 2 MB.", en: "2 MB maximum." },
  },
  {
    id: "youtube-portada", platform: "youtube", name: { es: "Portada (banner) del canal", en: "Channel banner" },
    file: { es: "portada-canal", en: "channel-banner" }, width: 2560, height: 1440, ratio: "16:9",
    note: { es: "Pon textos y logo en el centro (zona segura de 1546×423).", en: "Keep text and logo in the center (1546×423 safe area)." },
  },
  { id: "youtube-perfil", platform: "youtube", ...PROFILE, width: 800, height: 800, ratio: "1:1", circle: true },

  // TikTok
  {
    id: "tiktok-video", platform: "tiktok", name: { es: "Video / foto vertical", en: "Vertical video / photo" },
    file: { es: "vertical", en: "vertical" }, width: 1080, height: 1920, ratio: "9:16", popular: true,
  },
  {
    id: "tiktok-perfil", platform: "tiktok", ...PROFILE, width: 200, height: 200, ratio: "1:1", circle: true,
    note: { es: "Mínimo recomendado.", en: "Recommended minimum." },
  },

  // Facebook
  { id: "facebook-cuadrado", platform: "facebook", ...SQUARE_POST, width: 1080, height: 1080, ratio: "1:1" },
  { id: "facebook-vertical", platform: "facebook", ...PORTRAIT_POST, width: 1080, height: 1350, ratio: "4:5", popular: true },
  {
    id: "facebook-enlace", platform: "facebook", name: { es: "Imagen de enlace", en: "Link image" },
    file: { es: "enlace", en: "link" }, width: 1200, height: 630, ratio: "1.91:1",
  },
  {
    id: "facebook-portada", platform: "facebook", name: { es: "Foto de portada", en: "Cover photo" },
    file: { es: "portada", en: "cover" }, width: 851, height: 315, ratio: "2.7:1",
    note: { es: "En celular se recorta a 640×360: centra lo importante.", en: "On phones it's cropped to 640×360: keep key content centered." },
  },
  { id: "facebook-historia", platform: "facebook", ...STORY, width: 1080, height: 1920, ratio: "9:16" },
  { id: "facebook-perfil", platform: "facebook", ...PROFILE, width: 320, height: 320, ratio: "1:1", circle: true },

  // X (Twitter)
  { id: "x-publicacion", platform: "x", ...POST_IMAGE, width: 1600, height: 900, ratio: "16:9", popular: true },
  {
    id: "x-cabecera", platform: "x", name: { es: "Cabecera (header)", en: "Header" },
    file: { es: "cabecera", en: "header" }, width: 1500, height: 500, ratio: "3:1",
  },
  { id: "x-perfil", platform: "x", ...PROFILE, width: 400, height: 400, ratio: "1:1", circle: true },

  // LinkedIn
  { id: "linkedin-publicacion", platform: "linkedin", ...POST_IMAGE, width: 1200, height: 627, ratio: "1.91:1", popular: true },
  { id: "linkedin-cuadrado", platform: "linkedin", ...SQUARE_POST, width: 1080, height: 1080, ratio: "1:1" },
  {
    id: "linkedin-portada", platform: "linkedin", name: { es: "Portada de perfil", en: "Profile cover" },
    file: { es: "portada", en: "cover" }, width: 1584, height: 396, ratio: "4:1",
  },
  { id: "linkedin-perfil", platform: "linkedin", ...PROFILE, width: 400, height: 400, ratio: "1:1", circle: true },

  // WhatsApp
  { id: "whatsapp-perfil", platform: "whatsapp", ...PROFILE, width: 500, height: 500, ratio: "1:1", circle: true, popular: true },
  { id: "whatsapp-estado", platform: "whatsapp", name: { es: "Estado", en: "Status" }, file: { es: "estado", en: "status" }, width: 1080, height: 1920, ratio: "9:16" },
];

export function getPlatform(id: PlatformId): Platform {
  return PLATFORMS.find((p) => p.id === id)!;
}

export function getPlatformBySlug(slug: string): Platform | undefined {
  return PLATFORMS.find((p) => p.slug === slug);
}

export function formatsFor(platform: PlatformId): SocialFormat[] {
  return FORMATS.filter((f) => f.platform === platform);
}
