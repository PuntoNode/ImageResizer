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
  "relative flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-lg px-2 py-1 text-center text-sm has-checked:bg-white has-checked:shadow has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-3 has-focus-visible:outline-blue-600 dark:has-checked:bg-neutral-950";

export function OutputOptions({ value, onChange, webpSupported, onModeAll, currentMode }: Props) {
  const set = (patch: Partial<OutputSettings>) => onChange({ ...value, ...patch });

  return (
    <div className="grid gap-5 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:grid-cols-2">
      <fieldset>
        <legend className="mb-2 font-semibold">Recorte</legend>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800">
          {(["cover", "contain"] as const).map((m) => (
            <label key={m} className={segment}>
              <input type="radio" name="fit-mode" className="sr-only" checked={currentMode === m} onChange={() => onModeAll(m)} />
              <span className="font-medium">{m === "cover" ? "Recortar" : "Ajustar sin recortar"}</span>
              <span className="text-xs text-neutral-600 dark:text-neutral-400">{m === "cover" ? "Llena todo el marco" : "Imagen completa con fondo"}</span>
            </label>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3" role="group" aria-label="Fondo para «Ajustar sin recortar»">
          <span className="text-sm text-neutral-700 dark:text-neutral-300">Fondo:</span>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name="bg-kind" className="h-4 w-4 accent-blue-700" checked={value.background.kind === "blur"} onChange={() => set({ background: { ...value.background, kind: "blur" } })} />
            Desenfocado
          </label>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="radio" name="bg-kind" className="h-4 w-4 accent-blue-700" checked={value.background.kind === "color"} onChange={() => set({ background: { ...value.background, kind: "color" } })} />
            Color
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <span className="sr-only">Color de fondo</span>
            <input
              type="color"
              value={value.background.color}
              onChange={(e) => set({ background: { kind: "color", color: e.target.value } })}
              className="h-10 w-12 cursor-pointer rounded border border-neutral-300 bg-transparent dark:border-neutral-600"
            />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold">Formato de archivo</legend>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800">
          {MIMES.map((m) => {
            const disabled = m.mime === "image/webp" && !webpSupported;
            return (
              <label key={m.mime} className={segment}>
                <input type="radio" name="mime" className="sr-only" disabled={disabled} checked={value.mime === m.mime} onChange={() => set({ mime: m.mime })} />
                <span className="font-semibold">{m.label}</span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400">{m.hint}</span>
              </label>
            );
          })}
        </div>
        {!webpSupported && (
          <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">Tu navegador no puede crear WebP; usa JPG o PNG.</p>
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
            className="mt-1 w-full accent-blue-700 disabled:opacity-50"
          />
        </label>
      </fieldset>
    </div>
  );
}
