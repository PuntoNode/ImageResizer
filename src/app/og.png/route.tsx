import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const INK = "#0B1120";
const NIGHT = "#151D2E";
const BRAND_LIGHT = "#8D92F2";
const ACCENT = "#E8A33D";
const CLOUD = "#E6E8EF";
const HAZE = "#9AA3B5";

/** Símbolo de la marca a escala `s` (dibujo base de 48×48). */
function Mark({ s }: { s: number }) {
  const bar = (x: number, y: number, w: number, h: number) => (
    <div style={{ position: "absolute", left: x * s, top: y * s, width: w * s, height: h * s, borderRadius: 3.5 * s, background: BRAND_LIGHT }} />
  );
  return (
    <div style={{ position: "relative", width: 48 * s, height: 48 * s, display: "flex" }}>
      {bar(0, 0, 31, 14)}
      {bar(34, 0, 14, 31)}
      {bar(17, 34, 31, 14)}
      {bar(0, 17, 14, 31)}
      <div style={{ position: "absolute", left: 17 * s, top: 17 * s, width: 14 * s, height: 14 * s, borderRadius: 3 * s, background: ACCENT }} />
    </div>
  );
}

/** Imagen para compartir (Open Graph). Se genera una vez en el build como /og.png. */
export async function GET() {
  const font = (w: number) => readFile(join(process.cwd(), `src/assets/fonts/manrope-latin-${w}-normal.woff`));
  const [w500, w800] = await Promise.all([font(500), font(800)]);
  const chips = ["Instagram", "YouTube", "TikTok", "Facebook", "X", "LinkedIn", "WhatsApp"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: 80, background: INK, color: CLOUD, fontFamily: "Manrope", fontWeight: 500 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08, display: "flex", flexDirection: "column" }}>
            <span>Redimensionar</span>
            <span style={{ color: BRAND_LIGHT }}>imágenes para redes</span>
          </div>
          <div style={{ fontSize: 30, marginTop: 24, color: HAZE }}>Gratis · En un clic · Tus fotos no salen de tu dispositivo</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
            {chips.map((c) => (
              <div key={c} style={{ fontSize: 24, padding: "8px 20px", borderRadius: 999, background: NIGHT, border: "1px solid #263149" }}>
                {c}
              </div>
            ))}
          </div>
        </div>
        <Mark s={6} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: w500, weight: 500, style: "normal" },
        { name: "Manrope", data: w800, weight: 800, style: "normal" },
      ],
    },
  );
}
