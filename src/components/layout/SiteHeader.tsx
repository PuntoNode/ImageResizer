"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/Logo";
import { LockIcon } from "@/components/ui";
import { LOCALE_STORAGE_KEY, parsePath, pathFor, paths, type Locale } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { ToolLink } from "./ToolLink";

/** Enlace a la misma página en el otro idioma; recuerda la elección para próximas visitas. */
function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale } = useI18n();
  const pathname = usePathname() || paths.home(locale);
  const other: Locale = locale === "es" ? "en" : "es";
  const href = pathFor(other, parsePath(pathname).page);
  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      onClick={() => {
        try {
          localStorage.setItem(LOCALE_STORAGE_KEY, other);
        } catch {
          /* almacenamiento bloqueado: el cambio funciona igual, solo no se recuerda */
        }
      }}
      className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-bold text-cloud ring-1 ring-white/15 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-light ${className}`}
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
      <span className="sr-only">{other === "en" ? "English version: " : "Versión en español: "}</span>
      {other.toUpperCase()}
    </a>
  );
}

/** Tema actual: lo lee de <html data-theme> y se actualiza si cambia (botón o preferencia del sistema). */
function subscribeTheme(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Botón de modo claro/oscuro; la elección se recuerda para próximas visitas. */
function ThemeToggle() {
  const { t } = useI18n();
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light" as Theme);
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* almacenamiento bloqueado: el cambio funciona igual, solo no se recuerda */
    }
  };
  return (
    <button
      type="button"
      aria-label={t.nav.darkMode}
      aria-pressed={theme === "dark"}
      onClick={toggle}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-cloud ring-1 ring-white/15 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-brand-light"
    >
      {/* Luna en modo claro, sol en modo oscuro (por CSS, para que se vea bien antes de cargar React). */}
      <svg className="h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

/** Encabezado fijo: logo, secciones, idioma y botón para subir. En celular, las secciones van en un menú. */
export function SiteHeader() {
  const { locale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const home = paths.home(locale);
  const sections = [
    { href: `${home}#como-funciona`, label: t.nav.howItWorks },
    { href: `${home}#medidas`, label: t.nav.sizes },
    { href: `${home}#preguntas`, label: t.nav.faq },
  ];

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
        <a
          href={home}
          aria-label={`${t.meta.siteName}: ${t.nav.home}`}
          className="mr-2 shrink-0 rounded-md sm:mr-4 focus-visible:outline-2 focus-visible:outline-brand-light"
        >
          <Logo name={t.meta.siteName} inverted textClassName="hidden min-[440px]:inline" />
        </a>

        <nav aria-label={t.nav.main} className="hidden items-center gap-1 whitespace-nowrap text-sm font-medium text-haze md:flex">
          {sections.map((s) => (
            <a key={s.href} href={s.href} className="inline-flex min-h-10 items-center rounded-lg px-3 hover:bg-white/5 hover:text-cloud focus-visible:outline-2 focus-visible:outline-brand-light">
              {s.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-mint ring-1 ring-pine-shade-ring xl:inline-flex">
            <LockIcon className="h-3.5 w-3.5" /> {t.nav.privacyPill}
          </span>
          <ThemeToggle />
          <LanguageSwitch />
          <ToolLink
            aria-label={t.nav.upload}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-3 text-sm font-bold text-ink hover:bg-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light sm:px-4"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 16V4m0 0-4 4m4-4 4 4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
            </svg>
            <span className="sm:hidden">{t.nav.uploadShort}</span>
            <span className="hidden sm:inline">{t.nav.upload}</span>
          </ToolLink>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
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
        <nav id="menu-movil" aria-label={t.nav.menu} className="anim-fade-up border-t border-white/10 bg-ink px-4 pb-4 pt-2 md:hidden">
          {sections.map((s) => (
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
