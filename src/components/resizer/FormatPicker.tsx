"use client";

import { useEffect, useRef } from "react";
import { FORMATS, PLATFORMS, type SocialFormat } from "@/config/formats";

interface Props {
  selected: Set<string>;
  onChange: (next: Set<string>) => void;
  /** Plataforma que se muestra primero (páginas por red social). */
  firstPlatform?: string;
}

function TriCheckbox({ checked, indeterminate, onChange, label }: { checked: boolean; indeterminate: boolean; onChange: (v: boolean) => void; label: string }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
      <input ref={ref} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-blue-700" />
      {label}
    </label>
  );
}

/** Selección de formatos agrupados por red social, con "Todos". */
export function FormatPicker({ selected, onChange, firstPlatform }: Props) {
  const platforms = firstPlatform
    ? [...PLATFORMS.filter((p) => p.id === firstPlatform), ...PLATFORMS.filter((p) => p.id !== firstPlatform)]
    : PLATFORMS;

  const setMany = (formats: SocialFormat[], on: boolean) => {
    const next = new Set(selected);
    for (const f of formats) {
      if (on) next.add(f.id);
      else next.delete(f.id);
    }
    onChange(next);
  };

  const all = selected.size === FORMATS.length;

  return (
    <fieldset className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <legend className="sr-only">Formatos a generar</legend>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2 dark:border-neutral-800">
        <TriCheckbox checked={all} indeterminate={!all && selected.size > 0} onChange={(v) => setMany(FORMATS, v)} label="Todos los formatos" />
        <span className="text-sm text-neutral-600 dark:text-neutral-400" aria-live="polite">
          {selected.size} seleccionados
        </span>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {platforms.map((p) => {
          const list = FORMATS.filter((f) => f.platform === p.id);
          const count = list.filter((f) => selected.has(f.id)).length;
          return (
            <div key={p.id} role="group" aria-label={p.name}>
              <div className="flex items-center gap-2">
                <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                <TriCheckbox
                  checked={count === list.length}
                  indeterminate={count > 0 && count < list.length}
                  onChange={(v) => setMany(list, v)}
                  label={p.name}
                />
              </div>
              <ul className="mt-1 flex flex-wrap gap-2">
                {list.map((f) => (
                  <li key={f.id}>
                    <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-neutral-300 px-3 py-1 text-sm has-checked:border-blue-700 has-checked:bg-blue-50 has-checked:text-blue-900 has-focus-visible:outline-3 has-focus-visible:outline-blue-600 dark:border-neutral-700 dark:has-checked:border-blue-400 dark:has-checked:bg-blue-950 dark:has-checked:text-blue-100">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={selected.has(f.id)}
                        onChange={(e) => setMany([f], e.target.checked)}
                      />
                      <span aria-hidden className="text-xs">{selected.has(f.id) ? "✓" : "+"}</span>
                      {f.name}
                      <span className="text-xs text-neutral-600 dark:text-neutral-400">
                        {f.width}×{f.height}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
