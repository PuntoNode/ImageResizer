/**
 * Imágenes generadas en el build (Open Graph, ícono de iPhone y logo PNG) con next/og.
 * Solo se usa desde route handlers estáticos; nunca llega al navegador.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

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

async function fonts() {
  const font = (w: number) => readFile(join(process.cwd(), `src/assets/fonts/manrope-latin-${w}-normal.woff`));
  const [w500, w800] = await Promise.all([font(500), font(800)]);
  return [
    { name: "Manrope", data: w500, weight: 500 as const, style: "normal" as const },
    { name: "Manrope", data: w800, weight: 800 as const, style: "normal" as const },
  ];
}

/** Imagen para compartir de 1200×630. */
export async function renderOg({ line1, line2, subtitle, chips }: { line1: string; line2: string; subtitle: string; chips: string[] }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: 80, background: INK, color: CLOUD, fontFamily: "Manrope", fontWeight: 500 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.08, display: "flex", flexDirection: "column" }}>
            <span>{line1}</span>
            <span style={{ color: BRAND_LIGHT }}>{line2}</span>
          </div>
          <div style={{ fontSize: 30, marginTop: 24, color: HAZE }}>{subtitle}</div>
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
    { width: 1200, height: 630, fonts: await fonts() },
  );
}

/** Ícono cuadrado opaco (ícono de iPhone, logo para buscadores). */
export function renderIcon(size: number) {
  const s = (size * 0.62) / 48;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: INK }}>
        <Mark s={s} />
      </div>
    ),
    { width: size, height: size },
  );
}
