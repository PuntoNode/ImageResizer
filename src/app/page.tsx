import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";
import { OG_IMAGE, SITE } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    images: [OG_IMAGE],
    title: "Redimensionar imágenes para redes sociales gratis",
    description: "Todas las medidas de Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp en un clic. Sin subir tus fotos.",
  },
};

export default function Home() {
  return (
    <ToolPage
      title="Redimensionar imágenes para"
      highlight="redes sociales"
      intro="Sube una foto y obtén al instante todas las versiones para Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp. Gratis y sin registro."
    />
  );
}
