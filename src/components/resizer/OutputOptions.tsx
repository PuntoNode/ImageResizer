"use client";

import type { FitMode } from "@/lib/crop";
import type { Background, OutputMime } from "@/lib/image/types";

export interface OutputSettings {
  mime: OutputMime;
  quality: number;
  background: Background;
}

interface Props {
  value: OutputSettings;
  onChange: (next: OutputSettings) => void;
  webpSupported: boolean;
  /** Aplica un modo a todos los formatos seleccionados. */
  onModeAll: (mode: FitMode) => void;
  /** Modo común de los formatos seleccionados, o null si están mezclados. */
  currentMode: FitMode | null;
}

const MIMES: { mime: OutputMime; label: string; hint: string }[] = [
  { mime: "image/jpeg", label: "JPG", hint: "Fotos, menor peso" },
  { mime: "image/png", label: "PNG", hint: "Sin pérdida, más pesado" },
  { mime: "image/webp", label: "WebP", hint: "Moderno, muy ligero" },
];

const segment =
  "relative flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-lg px-2 py-1 text-center text-sm has-checked:bg-white has-checked:shadow has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-3 has-focus-visible:outline-brand dark:has-focus-visible:outline-brand-light dark:has-checked:bg-ink";

export function OutputOptions({ value, onChange, webpSupported, onModeAll, currentMode }: Props) {
  const set = (patch: Partial<OutputSettings>) => onChange({ ...value, ...patch });

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-steel dark:text-haze">Recorte</legend>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-fog p-1 dark:bg-night-2">
          {(["cover", "contain"] as const).map((m) => (
            <label key={m} className={segment}>
              <input type="radio" name="fit-mode" className="sr-only" checked={currentMode === m} onChange={() => onModeAll(m)} />
              <span className="font-medium">{m === "cover" ? "Recortar" : "Ajustar sin recortar"}</span>
              <span className="text-xs text-steel dark:text-haze">{m === "cover" ? "Llena todo el marco" : "Imagen completa con fondo"}</span>
            </label>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3" role="group" aria-label="Fondo para «Ajustar sin recortar»">
          <span className="text-sm text-graphite dark:text-silver">Fondo:</span>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name="bg-kind" className="h-4 w-4 accent-brand dark:accent-brand-light" checked={value.background.kind === "blur"} onChange={() => set({ background: { ...value.background, kind: "blur" } })} />
            Desenfocado
          </label>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name="bg-kind" className="h-4 w-4 accent-brand dark:accent-brand-light" checked={value.background.kind === "color"} onChange={() => set({ background: { ...value.background, kind: "color" } })} />
            Color
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <span className="sr-only">Color de fondo</span>
            <input
              type="color"
              value={value.background.color}
              onChange={(e) => set({ background: { kind: "color", color: e.target.value } })}
              className="h-10 w-12 cursor-pointer rounded border border-line-strong bg-transparent dark:border-line-dark-strong"
            />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-steel dark:text-haze">Formato de archivo</legend>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-fog p-1 dark:bg-night-2">
          {MIMES.map((m) => {
            const disabled = m.mime === "image/webp" && !webpSupported;
            return (
              <label key={m.mime} className={segment}>
                <input type="radio" name="mime" className="sr-only" disabled={disabled} checked={value.mime === m.mime} onChange={() => set({ mime: m.mime })} />
                <span className="font-semibold">{m.label}</span>
                <span className="text-xs text-steel dark:text-haze">{m.hint}</span>
              </label>
            );
          })}
        </div>
        {!webpSupported && (
          <p className="mt-1 text-xs text-steel dark:text-haze">Tu navegador no puede crear WebP; usa JPG o PNG.</p>
        )}

        <label className="mt-3 block text-sm">
          <span className="flex justify-between">
            <span>Calidad</span>
            <span className="font-medium tabular-nums">{value.mime === "image/png" ? "Máxima (PNG)" : `${Math.round(value.quality * 100)} %`}</span>
          </span>
          <input
            type="range"
            min={0.5}
            max={1}
            step={0.01}
            value={value.quality}
            disabled={value.mime === "image/png"}
            onChange={(e) => set({ quality: Number(e.target.value) })}
            className="mt-1 w-full accent-brand dark:accent-brand-light disabled:opacity-50"
          />
        </label>
      </fieldset>
    </div>
  );
}
