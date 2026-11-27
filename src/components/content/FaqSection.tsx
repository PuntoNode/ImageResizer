"use client";

import { useId, useMemo, useState } from "react";
import { Eyebrow, LockIcon } from "@/components/ui";
import { FAQ_CATEGORIES, type FaqCategory, type FaqItem } from "./faq";

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const HIGHLIGHTS = [
  { title: "Gratis y sin registro", text: "Sin cuentas, sin marcas de agua, sin límites." },
  { title: "Privado", text: "Tus fotos se procesan en tu dispositivo." },
  { title: "En segundos", text: "Todas las medidas de una sola vez." },
];

/** Preguntas frecuentes con buscador, filtros por tema y acordeón animado. */
export function FaqSection({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<FaqCategory | "todas">("todas");
  const [open, setOpen] = useState<string | null>(items[0]?.q ?? null);
  const uid = useId();

  const shown = useMemo(() => {
    const q = normalize(query.trim());
    return items.filter((it) => (cat === "todas" || it.cat === cat) && (!q || normalize(it.q + " " + it.a).includes(q)));
  }, [items, query, cat]);

  const chip = (active: boolean) =>
    `min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-brand dark:focus-visible:outline-brand-light ${
      active ? "bg-ink text-cloud dark:bg-cloud dark:text-ink" : "bg-fog text-graphite hover:bg-line dark:bg-night-2 dark:text-silver dark:hover:bg-line-dark"
    }`;

  return (
    <section aria-labelledby="preguntas" className="grid scroll-mt-24 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
      {/* Columna lateral */}
      <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <div>
          <Eyebrow>Centro de ayuda</Eyebrow>
          <h2 id="preguntas" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-graphite dark:text-silver">
            Todo lo que necesitas saber sobre privacidad, medidas y cómo sacarle provecho.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-cloud ring-1 ring-white/10">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
          <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 bg-[radial-gradient(closest-side,rgb(59_63_184/0.5),transparent)]" />
          <ul className="relative flex flex-col gap-4">
            {HIGHLIGHTS.map((h, i) => (
              <li key={h.title} className="flex gap-3">
                <span aria-hidden className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-mint">
                  {i === 1 ? <LockIcon /> : <span className="text-sm font-bold">✓</span>}
                </span>
                <span>
                  <span className="block font-bold">{h.title}</span>
                  <span className="text-sm text-haze">{h.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#herramienta"
            className="relative mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-white text-sm font-bold text-ink hover:bg-cloud focus-visible:outline-3 focus-visible:outline-brand-light"
          >
            Probar ahora
          </a>
        </div>
      </div>

      {/* Buscador, filtros y acordeón */}
      <div className="flex min-w-0 flex-col gap-4">
        <label className="relative block">
          <span className="sr-only">Buscar en las preguntas frecuentes</span>
          <svg aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-steel dark:text-haze" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const v = e.target.value;
              setQuery(v);
              const q = normalize(v.trim());
              const first = q && items.find((it) => (cat === "todas" || it.cat === cat) && normalize(it.q + " " + it.a).includes(q));
              if (first) setOpen(first.q);
            }}
            placeholder="Busca tu duda: HEIC, calidad, celular…"
            className="min-h-13 w-full rounded-2xl border border-line bg-white pl-12 pr-4 text-base placeholder:text-steel focus:border-brand focus:outline-3 focus:outline-brand/20 dark:border-line-dark dark:bg-night dark:placeholder:text-haze dark:focus:border-brand-light"
          />
        </label>

        <div role="group" aria-label="Filtrar por tema" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <button type="button" aria-pressed={cat === "todas"} onClick={() => setCat("todas")} className={chip(cat === "todas")}>
            Todas <span className="font-mono text-xs opacity-70">{items.length}</span>
          </button>
          {FAQ_CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={chip(cat === c.id)}>
              {c.label} <span className="font-mono text-xs opacity-70">{items.filter((i) => i.cat === c.id).length}</span>
            </button>
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {shown.length} {shown.length === 1 ? "resultado" : "resultados"}
        </p>

        {shown.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-line p-10 text-center dark:border-line-dark">
            <p className="font-bold">No encontramos esa pregunta</p>
            <p className="mt-1 text-sm text-steel dark:text-haze">Prueba con otra palabra o mira todas las preguntas.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCat("todas");
              }}
              className="mt-4 text-sm font-semibold text-brand underline underline-offset-2 dark:text-brand-light"
            >
              Ver todas
            </button>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {shown.map((it) => {
              const isOpen = open === it.q;
              const n = items.indexOf(it) + 1;
              const panelId = `${uid}-p${n}`;
              const btnId = `${uid}-b${n}`;
              return (
                <li
                  key={it.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-brand/30 bg-white shadow-[0_12px_40px_-20px_rgb(59_63_184/0.45)] dark:border-brand-light/30 dark:bg-night"
                      : "border-line bg-white hover:border-line-strong dark:border-line-dark dark:bg-night dark:hover:border-line-dark-strong"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={btnId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : it.q)}
                      className="flex min-h-16 w-full items-center gap-4 rounded-2xl px-5 py-3 text-left focus-visible:outline-3 focus-visible:outline-brand dark:focus-visible:outline-brand-light"
                    >
                      <span aria-hidden className={`font-mono text-xs font-bold ${isOpen ? "text-brand dark:text-brand-light" : "text-steel dark:text-haze"}`}>
                        {String(n).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-bold">{it.q}</span>
                      <span
                        aria-hidden
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen ? "rotate-45 bg-brand text-white dark:bg-brand-light dark:text-ink" : "bg-fog dark:bg-night-2"
                        }`}
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pl-14 pr-6 leading-relaxed text-graphite dark:text-silver">{it.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
