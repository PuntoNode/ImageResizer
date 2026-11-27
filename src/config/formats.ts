/**
 * Medidas de imagen por red social.
 *
 * Verificado el 27/11/2026 contra la ayuda oficial cuando existe
 * (YouTube: support.google.com/youtube/answer/12950272 -> banner 2560×1440 con zona
 * segura 1546×423, foto de perfil 800×800, miniatura 1280×720) y, para las plataformas
 * que no publican medidas oficiales para publicaciones orgánicas (Instagram, TikTok,
 * Facebook, X, LinkedIn, WhatsApp), contra las guías actualizadas de 2026 de Buffer,
 * Sprout Social, Hootsuite y Metricool, que coinciden en estos valores.
 *
 * Para actualizar: cambia `width`/`height`, revisa `ratio` y actualiza la fecha de arriba.
 * Los `id` se usan en los nombres de archivo descargados; evita cambiarlos.
 */

export type PlatformId =
  | "instagram"
  | "youtube"
  | "tiktok"
  | "facebook"
  | "x"
  | "linkedin"
  | "whatsapp";

export interface Platform {
  id: PlatformId;
  /** Nombre visible. */
  name: string;
  /** Segmento de URL para /redimensionar/[slug]/ */
  slug: string;
  /** Color de marca aproximado (ícono y detalles de la interfaz). */
  color: string;
  /** Descripción corta de lo que se puede crear para esta red. */
  tagline: string;
}

export interface SocialFormat {
  id: string;
  platform: PlatformId;
  /** Nombre corto en español. */
  name: string;
  width: number;
  height: number;
  /** Proporción legible (ej. "4:5"). */
  ratio: string;
  /** Se muestra con una guía circular (fotos de perfil). */
  circle?: boolean;
  /** Seleccionado por defecto en la página principal. */
  popular?: boolean;
  /** Consejo breve que se muestra en la tabla de medidas. */
  note?: string;
}

export const PLATFORMS: Platform[] = [
  { id: "instagram", name: "Instagram", slug: "instagram", color: "#E1306C", tagline: "Feed, historias, reels y perfil" },
  { id: "youtube", name: "YouTube", slug: "youtube", color: "#FF0000", tagline: "Miniaturas, portada y perfil" },
  { id: "tiktok", name: "TikTok", slug: "tiktok", color: "#25F4EE", tagline: "Videos verticales y perfil" },
  { id: "facebook", name: "Facebook", slug: "facebook", color: "#1877F2", tagline: "Publicaciones, portada e historias" },
  { id: "x", name: "X (Twitter)", slug: "x-twitter", color: "#71767B", tagline: "Publicaciones, cabecera y perfil" },
  { id: "linkedin", name: "LinkedIn", slug: "linkedin", color: "#0A66C2", tagline: "Publicaciones, portada y perfil" },
  { id: "whatsapp", name: "WhatsApp", slug: "whatsapp", color: "#25D366", tagline: "Estados y foto de perfil" },
];

export const FORMATS: SocialFormat[] = [
  // Instagram
  { id: "instagram-cuadrado", platform: "instagram", name: "Publicación cuadrada", width: 1080, height: 1080, ratio: "1:1", popular: true },
  { id: "instagram-vertical", platform: "instagram", name: "Publicación vertical", width: 1080, height: 1350, ratio: "4:5", popular: true, note: "La que más espacio ocupa en el feed." },
  { id: "instagram-vertical-3-4", platform: "instagram", name: "Publicación vertical 3:4", width: 1080, height: 1440, ratio: "3:4", note: "Coincide con la vista previa de la cuadrícula del perfil." },
  { id: "instagram-historia-reel", platform: "instagram", name: "Historia / Reel", width: 1080, height: 1920, ratio: "9:16", popular: true, note: "Deja libres ~250 px arriba y abajo para la interfaz." },
  { id: "instagram-perfil", platform: "instagram", name: "Foto de perfil", width: 320, height: 320, ratio: "1:1", circle: true },

  // YouTube
  { id: "youtube-miniatura", platform: "youtube", name: "Miniatura de video", width: 1280, height: 720, ratio: "16:9", popular: true, note: "Máximo 2 MB." },
  { id: "youtube-portada", platform: "youtube", name: "Portada (banner) del canal", width: 2560, height: 1440, ratio: "16:9", note: "Pon textos y logo en el centro (zona segura de 1546×423)." },
  { id: "youtube-perfil", platform: "youtube", name: "Foto de perfil", width: 800, height: 800, ratio: "1:1", circle: true },

  // TikTok
  { id: "tiktok-video", platform: "tiktok", name: "Video / foto vertical", width: 1080, height: 1920, ratio: "9:16", popular: true },
  { id: "tiktok-perfil", platform: "tiktok", name: "Foto de perfil", width: 200, height: 200, ratio: "1:1", circle: true, note: "Mínimo recomendado." },

  // Facebook
  { id: "facebook-cuadrado", platform: "facebook", name: "Publicación cuadrada", width: 1080, height: 1080, ratio: "1:1" },
  { id: "facebook-vertical", platform: "facebook", name: "Publicación vertical", width: 1080, height: 1350, ratio: "4:5", popular: true },
  { id: "facebook-enlace", platform: "facebook", name: "Imagen de enlace", width: 1200, height: 630, ratio: "1.91:1" },
  { id: "facebook-portada", platform: "facebook", name: "Foto de portada", width: 851, height: 315, ratio: "2.7:1", note: "En celular se recorta a 640×360: centra lo importante." },
  { id: "facebook-historia", platform: "facebook", name: "Historia", width: 1080, height: 1920, ratio: "9:16" },
  { id: "facebook-perfil", platform: "facebook", name: "Foto de perfil", width: 320, height: 320, ratio: "1:1", circle: true },

  // X (Twitter)
  { id: "x-publicacion", platform: "x", name: "Imagen de publicación", width: 1600, height: 900, ratio: "16:9", popular: true },
  { id: "x-cabecera", platform: "x", name: "Cabecera (header)", width: 1500, height: 500, ratio: "3:1" },
  { id: "x-perfil", platform: "x", name: "Foto de perfil", width: 400, height: 400, ratio: "1:1", circle: true },

  // LinkedIn
  { id: "linkedin-publicacion", platform: "linkedin", name: "Imagen de publicación", width: 1200, height: 627, ratio: "1.91:1", popular: true },
  { id: "linkedin-cuadrado", platform: "linkedin", name: "Publicación cuadrada", width: 1080, height: 1080, ratio: "1:1" },
  { id: "linkedin-portada", platform: "linkedin", name: "Portada de perfil", width: 1584, height: 396, ratio: "4:1" },
  { id: "linkedin-perfil", platform: "linkedin", name: "Foto de perfil", width: 400, height: 400, ratio: "1:1", circle: true },

  // WhatsApp
  { id: "whatsapp-perfil", platform: "whatsapp", name: "Foto de perfil", width: 500, height: 500, ratio: "1:1", circle: true, popular: true },
  { id: "whatsapp-estado", platform: "whatsapp", name: "Estado", width: 1080, height: 1920, ratio: "9:16" },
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
