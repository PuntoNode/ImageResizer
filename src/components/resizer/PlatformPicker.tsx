"use client";

import type { Dispatch, SetStateAction } from "react";
import { FORMATS, PLATFORMS, type PlatformId } from "@/config/formats";
import { useI18n } from "@/i18n/I18nProvider";
import { PlatformIcon } from "@/components/icons/PlatformIcon";

interface Props {
  selected: Set<string>;
  onChange: Dispatch<SetStateAction<Set<string>>>;
  firstPlatform?: PlatformId;
}

/**
 * Paso 1: elegir redes sociales con botones grandes. Al activar una red se añaden sus formatos
 * principales; los formatos exactos se ajustan en "Personalizar formatos".
 */
export function PlatformPicker({ selected, onChange, firstPlatform }: Props) {
  const { locale, t: dict } = useI18n();
  const t = dict.picker;
  const platforms = firstPlatform
    ? [...PLATFORMS.filter((p) => p.id === firstPlatform), ...PLATFORMS.filter((p) => p.id !== firstPlatform)]
    : PLATFORMS;

  const toggle = (id: PlatformId) =>
    onChange((prev) => {
      const list = FORMATS.filter((f) => f.platform === id);
      const next = new Set(prev);
      if (list.some((f) => prev.has(f.id))) {
        list.forEach((f) => next.delete(f.id));
      } else {
        const main = list.filter((f) => f.popular);
        (main.length ? main : list.slice(0, 1)).forEach((f) => next.add(f.id));
      }
      return next;
    });

  const setFormat = (id: string, on: boolean) =>
    onChange((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  const active = platforms.filter((p) => FORMATS.some((f) => f.platform === p.id && selected.has(f.id)));

  return (
    <div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {platforms.map((p) => {
          const list = FORMATS.filter((f) => f.platform === p.id);
          const count = list.filter((f) => selected.has(f.id)).length;
          const on = count > 0;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(p.id)}
                className={`relative flex h-full min-h-16 w-full flex-col items-start justify-center gap-0.5 rounded-2xl border-2 px-3 py-2.5 text-left transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-brand-light ${
                  on
                    ? "border-brand bg-brand-tint dark:border-brand-light dark:bg-brand-shade"
                    : "border-line bg-white hover:border-line-strong dark:border-line-dark dark:bg-night dark:hover:border-line-dark-strong"
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-bold">
                  <PlatformIcon id={p.id} colored className="h-4 w-4 shrink-0" />
                  {p.name}
                </span>
                <span className="text-xs text-steel dark:text-haze">
                  {on ? t.count(count, list.length) : t.tapToAdd}
                </span>
                {on && (
                  <span
                    aria-hidden
                    className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white dark:bg-brand-light dark:text-ink"
                  >
                    ✓
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {active.length > 0 && (
        <details className="group mt-3">
          <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-lg text-sm font-semibold text-brand hover:underline dark:text-brand-light [&::-webkit-details-marker]:hidden">
            <span aria-hidden className="transition-transform group-open:rotate-90">›</span>
            {t.customize}
          </summary>
          <div className="mt-2 grid gap-4 rounded-2xl bg-fog p-4 sm:grid-cols-2 lg:grid-cols-3 dark:bg-night-2">
            {active.map((p) => (
              <fieldset key={p.id}>
                <legend className="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-steel dark:text-haze">{p.name}</legend>
                {FORMATS.filter((f) => f.platform === p.id).map((f) => (
                  <label key={f.id} className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={selected.has(f.id)}
                      onChange={(e) => setFormat(f.id, e.target.checked)}
                      className="h-4 w-4 accent-brand dark:accent-brand-light"
                    />
                    <span className="flex-1">{f.name[locale]}</span>
                    <span className="font-mono text-xs text-steel dark:text-haze">
                      {f.width}×{f.height}
                    </span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
