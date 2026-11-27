import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

/** Imagen para compartir (Open Graph). Se genera una vez en el build como /og.png. */
export function GET() {
  const chips = ["Instagram", "YouTube", "TikTok", "Facebook", "X", "LinkedIn", "WhatsApp"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 60%, #2563eb 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>Redimensionar imágenes</div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>para redes sociales</div>
        <div style={{ fontSize: 34, marginTop: 24, opacity: 0.9 }}>Gratis · En un clic · Tus fotos no salen de tu dispositivo</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 40 }}>
          {chips.map((c) => (
            <div key={c} style={{ fontSize: 28, padding: "8px 22px", borderRadius: 999, background: "rgba(255,255,255,0.18)" }}>
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
