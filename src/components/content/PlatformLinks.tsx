import Link from "next/link";
import type { CSSProperties } from "react";
import { MONO_PLATFORMS, PlatformIcon } from "@/components/icons/PlatformIcon";
import { LogoMark } from "@/components/Logo";
import { ArrowIcon, Eyebrow } from "@/components/ui";
import { FORMATS, PLATFORMS, type Platform, type SocialFormat } from "@/config/formats";

/** Figuras a escala de los formatos de una red (decorativas). */
function Shapes({ formats }: { formats: SocialFormat[] }) {
  const H = 22;
  return (
    <span aria-hidden className="flex min-w-0 items-end gap-1 overflow-hidden">
      {formats.map((f) => {
        const r = f.width / f.height;
        const h = r >= 1 ? H / Math.min(r, 2.2) : H;
        return (
          <span
            key={f.id}
            className={`pc-shape block border-[1.5px] ${f.circle ? "rounded-full" : "rounded-[3px]"}`}
            style={{ height: h, width: f.circle ? h : Math.max(8, h * r) }}
          />
        );
      })}
    </span>
  );
}

/** Enlaces a las páginas de cada red, con su ícono, descripción y formatos. */
export function PlatformLinks({ current }: { current?: Platform }) {
  const others = PLATFORMS.filter((p) => p.id !== current?.id);

  return (
    <nav aria-labelledby="otras">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <Eyebrow>Herramientas por red social</Eyebrow>
          <h2 id="otras" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {current ? "Redimensiona también para otras redes" : "Ve directo a tu red social"}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-graphite dark:text-silver">
            Cada página ya trae marcados los formatos de esa red, listos para tu foto.
          </p>
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((p) => {
          const formats = FORMATS.filter((f) => f.platform === p.id);
          return (
            <li key={p.id} className="flex">
              <Link
                href={`/redimensionar/${p.slug}/`}
                data-mono={MONO_PLATFORMS.includes(p.id) ? "" : undefined}
                style={{ "--pc": p.color } as CSSProperties}
                className="platform-card group relative flex w-full flex-col gap-5 overflow-hidden rounded-3xl border border-line bg-white p-5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line-dark dark:bg-night dark:focus-visible:outline-brand-light"
              >
                <span aria-hidden className="pc-glow pointer-events-none absolute -right-16 -top-16 h-48 w-48" />

                <span className="relative flex items-start justify-between">
                  <span className="pc-tile flex h-12 w-12 items-center justify-center rounded-2xl">
                    <PlatformIcon id={p.id} className="h-6 w-6" />
                  </span>
                  <span
                    aria-hidden
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-graphite transition-all duration-300 -rotate-45 group-hover:rotate-0 group-hover:border-transparent group-hover:bg-ink group-hover:text-cloud dark:border-line-dark dark:text-silver dark:group-hover:bg-cloud dark:group-hover:text-ink"
                  >
                    <ArrowIcon />
                  </span>
                </span>

                <span className="relative">
                  <span className="block text-lg font-extrabold">{p.name}</span>
                  <span className="mt-0.5 block text-sm text-steel dark:text-haze">{p.tagline}</span>
                </span>

                <span className="relative mt-auto flex items-end justify-between gap-3 border-t border-line pt-4 dark:border-line-dark">
                  <Shapes formats={formats} />
                  <span className="shrink-0 whitespace-nowrap font-mono text-xs text-steel dark:text-haze">
                    {formats.length} {formats.length === 1 ? "formato" : "formatos"}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}

        {/* Tarjeta de cierre: completa la cuadrícula */}
        <li className={`flex ${current ? "sm:col-span-2" : ""}`}>
          <Link
            href={current ? "/" : "#medidas"}
            className="group relative flex w-full flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-ink p-5 text-cloud ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-brand-light"
          >
            <span aria-hidden className="bg-grid absolute inset-0 opacity-70" />
            <span aria-hidden className="absolute -bottom-20 -right-20 h-56 w-56 bg-[radial-gradient(closest-side,rgb(59_63_184/0.55),transparent)]" />
            <LogoMark inverted className="relative h-10 w-10 transition-transform duration-500 group-hover:rotate-90" />
            <span className="relative">
              <span className="block text-lg font-extrabold">{current ? "Todas las redes a la vez" : "¿Dudas con una medida?"}</span>
              <span className="mt-0.5 block text-sm text-haze">
                {current
                  ? `Crea las ${FORMATS.length} versiones de tu foto en un solo paso.`
                  : "Consulta la guía con todas las medidas a escala."}
              </span>
            </span>
            <span className="relative inline-flex items-center gap-2 text-sm font-bold text-brand-light">
              {current ? "Ir al redimensionador" : "Ver la guía de medidas"}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
