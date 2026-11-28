import { PLATFORMS, formatsFor, getPlatformBySlug } from "@/config/formats";
import { renderOg } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Una imagen para compartir por red e idioma: /og/instagram.png (es), /og/en-instagram.png (en)… */
export function generateStaticParams() {
  return PLATFORMS.flatMap((p) => [{ file: `${p.slug}.png` }, { file: `en-${p.slug}.png` }]);
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const file = (await params).file.replace(/\.png$/, "");
  const en = file.startsWith("en-");
  const platform = getPlatformBySlug(en ? file.slice(3) : file)!;
  return renderOg({
    line1: en ? "Resize images" : "Redimensionar imágenes",
    line2: en ? `for ${platform.name}` : `para ${platform.name}`,
    subtitle: en ? "2026 sizes · Free · Your photos never leave your device" : "Medidas 2026 · Gratis · Tus fotos no salen de tu dispositivo",
    chips: formatsFor(platform.id).map((f) => `${f.width}×${f.height}`),
  });
}
