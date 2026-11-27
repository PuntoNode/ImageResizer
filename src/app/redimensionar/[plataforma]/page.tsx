import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolPage } from "@/components/ToolPage";
import { PLATFORMS, formatsFor, getPlatformBySlug } from "@/config/formats";
import { OG_IMAGE, SITE } from "@/config/site";

type Params = { plataforma: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PLATFORMS.map((p) => ({ plataforma: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const platform = getPlatformBySlug((await params).plataforma);
  if (!platform) return {};
  const names = formatsFor(platform.id).map((f) => f.name.toLowerCase());
  const title = `Redimensionar imágenes para ${platform.name}: medidas 2026`;
  const description = `Recorta y ajusta tus fotos al tamaño exacto de ${platform.name} (${names.slice(0, 3).join(", ")} y más). Gratis, sin registro y sin subir tus imágenes.`;
  const url = `/redimensionar/${platform.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title, description, type: "website", locale: SITE.locale, siteName: SITE.name, images: [OG_IMAGE] },
  };
}

export default async function PlatformPage({ params }: { params: Promise<Params> }) {
  const platform = getPlatformBySlug((await params).plataforma);
  if (!platform) notFound();
  return (
    <ToolPage
      platform={platform}
      title="Redimensionar imágenes para"
      highlight={platform.name}
      intro={`Sube una foto y descárgala en todas las medidas de ${platform.name}, con el encuadre que tú elijas. Gratis y sin subir tus imágenes.`}
    />
  );
}
