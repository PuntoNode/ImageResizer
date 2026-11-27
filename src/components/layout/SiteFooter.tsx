import Link from "next/link";
import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { Logo, LogoMark } from "@/components/Logo";
import { LockIcon } from "@/components/ui";
import { FORMATS, PLATFORMS } from "@/config/formats";
import { SITE } from "@/config/site";

const TRUST = ["Gratis y sin registro", "Sin marcas de agua", "Fotos 100 % privadas"];

const heading = "mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cloud";
const link = "rounded hover:text-cloud focus-visible:outline-2 focus-visible:outline-brand-light";

/** Pie de página: llamada final a la acción, columnas de navegación y barra legal. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-sm text-haze">
      {/* Llamada final */}
      <div className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
        <div aria-hidden className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(59_63_184/0.45),transparent)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center">
          <LogoMark inverted className="h-12 w-12" />
          <p className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-cloud sm:text-4xl">
            Tus fotos, a la medida de cada red, en segundos.
          </p>
          <p className="max-w-xl text-base text-haze">
            {FORMATS.length} formatos para {PLATFORMS.length} redes sociales. Sin subir nada a internet.
          </p>
          <a
            href="#herramienta"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-bold text-ink hover:bg-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
          >
            Subir mi foto
          </a>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden className="text-mint">✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Columnas */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1.4fr_1fr_0.8fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label={`${SITE.name}: inicio`} className="self-start rounded-md focus-visible:outline-2 focus-visible:outline-brand-light">
            <Logo name={SITE.name} inverted />
          </Link>
          <p className="max-w-xs leading-relaxed">
            Herramienta gratuita para recortar y adaptar fotos a cada red social. Todo ocurre en tu navegador.
          </p>
          <p className="inline-flex items-center gap-2 self-start rounded-full px-3 py-1 text-xs font-semibold text-mint ring-1 ring-pine-shade-ring">
            <LockIcon className="h-3.5 w-3.5" /> Tus imágenes no salen de tu dispositivo
          </p>
        </div>

        <nav aria-labelledby="footer-redes">
          <p id="footer-redes" className={heading}>Redes sociales</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {PLATFORMS.map((p) => (
              <li key={p.id}>
                <Link href={`/redimensionar/${p.slug}/`} className={`inline-flex items-center gap-2 ${link}`}>
                  <PlatformIcon id={p.id} className="h-4 w-4" />
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-recursos">
          <p id="footer-recursos" className={heading}>Recursos</p>
          <ul className="grid gap-2.5">
            <li><a href="/#como-funciona" className={link}>Cómo funciona</a></li>
            <li><a href="/#medidas" className={link}>Guía de medidas 2026</a></li>
            <li><a href="/#preguntas" className={link}>Preguntas frecuentes</a></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-legal">
          <p id="footer-legal" className={heading}>Legal</p>
          <ul className="grid gap-2.5">
            <li><Link href="/privacidad/" className={link}>Privacidad</Link></li>
          </ul>
        </nav>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.name}. Todos los derechos reservados.</p>
          <a href="#contenido" className={`inline-flex items-center gap-1.5 self-start ${link}`}>
            Volver arriba
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <path d="m18 15-6-6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
