/** Configuración general del sitio. Los valores se pueden sobrescribir con variables de entorno en el build. */
export const SITE = {
  name: "Redimensionar Imágenes",
  /** Dominio público, sin barra final. Usado en canonical, Open Graph y sitemap. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, ""),
  locale: "es_419",
  /** ID de editor de AdSense, ej. "ca-pub-1234567890123456". Vacío = sin anuncios (solo espacios reservados). */
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  /** IDs de bloque de anuncio (data-ad-slot). */
  adSlots: {
    belowTool: process.env.NEXT_PUBLIC_AD_SLOT_BELOW_TOOL || "",
    inContent: process.env.NEXT_PUBLIC_AD_SLOT_IN_CONTENT || "",
  },
} as const;

/** Imagen para compartir; se repite en cada `openGraph` porque Next no fusiona ese objeto entre niveles. */
export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Redimensionar imágenes para redes sociales" };
