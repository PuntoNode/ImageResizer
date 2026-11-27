"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { LockIcon } from "@/components/ui";
import { SITE } from "@/config/site";

const SECTIONS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#medidas", label: "Medidas" },
  { href: "/#preguntas", label: "Preguntas" },
];

/** Encabezado fijo: logo, secciones y botón para subir. En celular, las secciones van en un menú. */
export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Esc cierra el menú del celular.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Link href="/" aria-label={`${SITE.name}: inicio`} className="mr-4 rounded-md focus-visible:outline-2 focus-visible:outline-brand-light">
          <Logo name={SITE.name} inverted />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 whitespace-nowrap text-sm font-medium text-haze md:flex">
          {SECTIONS.map((s) => (
            <a key={s.href} href={s.href} className="inline-flex min-h-10 items-center rounded-lg px-3 hover:bg-white/5 hover:text-cloud focus-visible:outline-2 focus-visible:outline-brand-light">
              {s.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-mint ring-1 ring-pine-shade-ring lg:inline-flex">
            <LockIcon className="h-3.5 w-3.5" /> 100 % en tu navegador
          </span>
          <a
            href="#herramienta"
            aria-label="Subir imagen"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 text-sm font-bold text-ink hover:bg-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 16V4m0 0-4 4m4-4 4 4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
            </svg>
            Subir<span className="hidden sm:inline">&nbsp;imagen</span>
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-cloud ring-1 ring-white/15 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-light md:hidden"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="menu-movil" aria-label="Menú" className="anim-fade-up border-t border-white/10 bg-ink px-4 pb-4 pt-2 md:hidden">
          {SECTIONS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-2 py-3 font-semibold text-cloud hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-light"
            >
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
