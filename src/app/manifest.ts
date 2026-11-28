import type { MetadataRoute } from "next";
import { HOME_SEO } from "@/config/seo";
import { getDict } from "@/i18n";

export const dynamic = "force-static";

/** Manifest para "Añadir a la pantalla de inicio". Usa el idioma principal; el inicio elige el idioma solo. */
export default function manifest(): MetadataRoute.Manifest {
  const name = getDict("es").meta.siteName;
  return {
    name,
    short_name: name.split(" ")[0],
    description: HOME_SEO.es.description,
    lang: "es",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b1120",
    theme_color: "#0b1120",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
