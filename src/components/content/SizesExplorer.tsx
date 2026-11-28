"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PhotoScene } from "@/components/hero/PhotoScene";
import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { ArrowIcon } from "@/components/ui";
import type { Platform, SocialFormat } from "@/config/formats";
import { useI18n } from "@/i18n/I18nProvider";

interface Props {
  platforms: Platform[];
  formats: SocialFormat[];
}

/** Tamaño (en % del escenario cuadrado) de un formato dibujado a escala. */
function fit(f: SocialFormat, max = 70) {
  const r = f.width / f.height;
  return r >= 1 ? { w: max, h: max / r } : { w: max * r, h: max };
}

/** Mini figura proporcional para la lista. */
function MiniShape({ f, active }: { f: SocialFormat; active: boolean }) {
  const { w, h } = fit(f, 100);
  return (
    <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-fog dark:bg-night-2">
      <span
        className={`block border-[1.5px] ${f.circle ? "rounded-full" : "rounded-[3px]"} ${
          active ? "border-brand bg-brand/15 dark:border-brand-light dark:bg-brand-light/20" : "border-steel/60 dark:border-haze/60"
        }`}
        style={{ width: `${w * 0.22}px`, height: `${h * 0.22}px` }}
      />
    </span>
  );
}

/**
 * Visor de medidas: lista de formatos por red y un escenario que muestra el recorte a escala,
 * con reglas de píxeles y los demás formatos como contornos para comparar.
 */
export function SizesExplorer({ platforms, formats }: Props) {
  const { locale, t: dict } = useI18n();
  const t = dict.sizes;
  const [platformId, setPlatformId] = useState(platforms[0].id);
  const list = formats.filter((f) => f.platform === platformId);
  const [formatId, setFormatId] = useState(list[0].id);
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const single = platforms.length === 1;

  const platform = platforms.find((p) => p.id === platformId)!;
  const current = list.find((f) => f.id === formatId) ?? list[0];
  const box = fit(current);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const choosePlatform = (id: Platform["id"]) => {
    setPlatformId(id);
    setFormatId(formats.find((f) => f.platform === id)!.id);
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + platforms.length) % platforms.length;
    choosePlatform(platforms[next].id);
    tabs.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${current.width} × ${current.height} px`);
      setCopied(true);
    } catch {
      /* sin permiso de portapapeles: no hacemos nada */
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_80px_-40px_rgb(11_17_32/0.35)] dark:border-line-dark dark:bg-night">
      {!single && (
        <div role="tablist" aria-label={t.network} className="flex gap-1.5 overflow-x-auto border-b border-line p-2 dark:border-line-dark">
          {platforms.map((p, i) => {
            const selected = p.id === platformId;
            const count = formats.filter((f) => f.platform === p.id).length;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls="medidas-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => choosePlatform(p.id)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-brand dark:focus-visible:outline-brand-light ${
                  selected ? "bg-ink text-cloud dark:bg-cloud dark:text-ink" : "text-graphite hover:bg-fog dark:text-silver dark:hover:bg-night-2"
                }`}
              >
                <PlatformIcon id={p.id} colored={!selected} className="h-4 w-4 shrink-0" />
                {p.name}
                <span className={`font-mono text-[11px] ${selected ? "opacity-70" : "text-steel dark:text-haze"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div
        id="medidas-panel"
        role={single ? undefined : "tabpanel"}
        aria-labelledby={single ? undefined : `tab-${platformId}`}
        className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
      >
        {/* Lista de formatos */}
        <div className="order-2 p-3 sm:p-4 lg:order-1">
          <p className="mb-2 px-2 text-xs font-bold uppercase tracking-[0.14em] text-steel dark:text-haze">
            {t.formatsOf(list.length, platform.name)}
          </p>
          <ul className="flex flex-col gap-1.5">
            {list.map((f) => {
              const active = f.id === current.id;
              return (
                <li key={f.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFormatId(f.id)}
                    className={`relative flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-3 focus-visible:outline-brand dark:focus-visible:outline-brand-light ${
                      active
                        ? "border-brand/40 bg-brand-tint dark:border-brand-light/40 dark:bg-brand-shade"
                        : "border-transparent hover:bg-fog dark:hover:bg-night-2"
                    }`}
                  >
                    <MiniShape f={f} active={active} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-tight">{f.name[locale]}</span>
                      <span className="font-mono text-xs text-steel dark:text-haze">
                        {f.width} × {f.height} px
                      </span>
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                        active ? "bg-brand text-white dark:bg-brand-light dark:text-ink" : "bg-fog text-graphite dark:bg-night-2 dark:text-silver"
                      }`}
                    >
                      {f.ratio}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Escenario */}
        <div className="relative order-1 flex flex-col bg-ink text-cloud lg:order-2">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-80" />
          <div className="relative flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs">
            <PlatformIcon id={platform.id} colored className="h-4 w-4 shrink-0" />
            <span className="font-semibold">{platform.name}</span>
            <span className="text-haze">/</span>
            <span className="truncate text-haze">{current.name[locale]}</span>
          </div>

          <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[440px]">
            {list
              .filter((f) => f.id !== current.id)
              .map((f) => {
                const g = fit(f);
                return (
                  <div
                    key={f.id}
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-dashed border-white/15 ${f.circle ? "rounded-full" : "rounded-md"}`}
                    style={{ width: `${g.w}%`, height: `${g.h}%` }}
                  />
                );
              })}

            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ width: `${box.w}%`, height: `${box.h}%` }}
            >
              <div
                className={`absolute inset-0 overflow-hidden shadow-[0_20px_60px_-15px_rgb(0_0_0/0.7)] ring-1 ring-white/25 transition-[border-radius] duration-500 ${
                  current.circle ? "rounded-[50%]" : "rounded-lg"
                }`}
              >
                <PhotoScene id="sizes" />
              </div>
              <div className="crop-corners absolute -inset-2 text-accent [--l:12px]" />

              {/* Regla horizontal */}
              <div className="absolute inset-x-0 -top-7 flex items-center">
                <span className="h-2.5 w-px bg-haze" />
                <span className="h-px flex-1 bg-haze/50" />
                <span className="mx-1.5 rounded bg-ink px-1 font-mono text-[11px] text-cloud">{current.width} px</span>
                <span className="h-px flex-1 bg-haze/50" />
                <span className="h-2.5 w-px bg-haze" />
              </div>
              {/* Regla vertical */}
              <div className="absolute inset-y-0 -left-7 flex flex-col items-center">
                <span className="h-px w-2.5 bg-haze" />
                <span className="w-px flex-1 bg-haze/50" />
                <span className="my-1.5 rotate-180 rounded bg-ink py-1 font-mono text-[11px] text-cloud [writing-mode:vertical-rl]">
                  {current.height} px
                </span>
                <span className="w-px flex-1 bg-haze/50" />
                <span className="h-px w-2.5 bg-haze" />
              </div>
            </div>
          </div>

          <div className="relative mt-auto flex flex-wrap items-center gap-3 border-t border-white/10 p-4">
            <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-bold text-ink">{current.ratio}</span>
            <p className="min-w-0 flex-1 text-sm text-haze">{current.note?.[locale] ?? t.defaultNote(current.name[locale], platform.name)}</p>
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg px-3 text-sm font-semibold ring-1 ring-white/20 hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-brand-light sm:flex-none"
              >
                <span aria-live="polite">{copied ? t.copied : t.copy}</span>
              </button>
              <a
                href="#herramienta"
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-sm font-bold text-ink hover:bg-cloud focus-visible:outline-3 focus-visible:outline-brand-light sm:flex-none"
              >
                {t.create} <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
