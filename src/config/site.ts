/**
 * Configuración general del sitio. Los valores se pueden sobrescribir con variables de entorno en el build.
 * El nombre visible y los textos dependen del idioma: están en src/i18n (t.meta.siteName).
 */
export const SITE = {
  /** Dominio público, sin barra final. Usado en canonical, hreflang, Open Graph y sitemap. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://redimensionador.com").replace(/\/$/, ""),
  /** Responsable del sitio y correo de contacto (Acerca de, Términos, Privacidad y pie de página). */
  owner: { name: "PuntoNode", email: "puntonode@gmail.com" },
  /** ID de editor de AdSense, ej. "ca-pub-1234567890123456". Vacío = sin anuncios (solo espacios reservados). */
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  /** IDs de bloque de anuncio (data-ad-slot). */
  adSlots: {
    belowTool: process.env.NEXT_PUBLIC_AD_SLOT_BELOW_TOOL || "",
    inContent: process.env.NEXT_PUBLIC_AD_SLOT_IN_CONTENT || "",
  },
} as const;
