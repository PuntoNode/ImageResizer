import { PLATFORMS } from "@/config/formats";
import { renderOg } from "@/lib/og";

export const dynamic = "force-static";

/** Imagen para compartir de la página principal. Se genera una vez en el build como /og.png. */
export function GET() {
  return renderOg({
    line1: "Redimensionador",
    line2: "de imágenes para redes",
    subtitle: "Gratis · En un clic · Tus fotos no salen de tu dispositivo",
    chips: PLATFORMS.map((p) => (p.id === "x" ? "X" : p.name)),
  });
}
