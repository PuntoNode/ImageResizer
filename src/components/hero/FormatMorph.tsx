import { FORMATS } from "@/config/formats";
import { getDict, type Locale } from "@/i18n";
import { PhotoScene } from "./PhotoScene";

/**
 * Ilustración de la portada: una "foto" cuyo encuadre pasa por las proporciones típicas
 * de las redes sociales. Solo CSS (sin JavaScript ni imágenes), decorativa.
 */
const STATES = [
  { ratio: "1:1", size: "1080 × 1080" },
  { ratio: "4:5", size: "1080 × 1350" },
  { ratio: "9:16", size: "1080 × 1920" },
  { ratio: "16:9", size: "1280 × 720" },
];

/** Marcos de referencia (mismas medidas que la animación, en % del escenario). */
const GUIDES = [
  { w: 66, h: 66 },
  { w: 56, h: 70 },
  { w: 43, h: 76 },
  { w: 84, h: 47 },
];

const Scene = () => <PhotoScene id="hero" />;

export function FormatMorph({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = getDict(locale).morph;
  return (
    <div aria-hidden className={`select-none ${className}`}>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-night/80 shadow-2xl shadow-black/40">
        {/* Barra tipo ventana de editor */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-xs text-haze">{t.file}</span>
          <span className="ml-auto rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-haze">{t.formats(FORMATS.length)}</span>
        </div>

        {/* Escenario */}
        <div className="relative aspect-square">
          {GUIDES.map((g, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-dashed border-white/10"
              style={{ width: `${g.w}%`, height: `${g.h}%` }}
            />
          ))}
          <div className="morph-frame absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "66%", height: "66%" }}>
            <div className="absolute inset-0 overflow-hidden rounded-lg shadow-[0_20px_60px_-15px_rgb(0_0_0/0.6)] ring-1 ring-white/20">
              <Scene />
            </div>
            <div className="crop-corners absolute -inset-2.5 text-accent" />
          </div>
        </div>

        {/* Etiqueta que cambia con cada proporción */}
        <div className="relative h-14 border-t border-white/10">
          {STATES.map((s, i) => (
            <div
              key={s.ratio}
              className="morph-label absolute inset-0 flex items-center gap-3 px-4"
              style={{ animationDelay: `${i * 3}s` }}
            >
              <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-bold text-ink">{s.ratio}</span>
              <span className="text-sm font-semibold text-cloud">{t.states[i]}</span>
              <span className="ml-auto font-mono text-xs text-haze">{s.size} px</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
