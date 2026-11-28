import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { Logo, LogoMark } from "@/components/Logo";
import { LockIcon } from "@/components/ui";
import { FORMATS, PLATFORMS } from "@/config/formats";
import { SITE } from "@/config/site";
import { getDict, paths, type Locale } from "@/i18n";
import { ToolLink } from "./ToolLink";

const heading = "mb-4 text-xs font-bold uppercase tracking-[0.14em] text-cloud";
const link = "inline-flex min-h-7 items-center rounded hover:text-cloud focus-visible:outline-2 focus-visible:outline-brand-light";

/** Pie de página: llamada final a la acción, columnas de navegación, idiomas y barra legal. */
export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const f = t.footer;
  const home = paths.home(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink text-sm text-haze">
      {/* Llamada final */}
      <div className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
        <div aria-hidden className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(59_63_184/0.45),transparent)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center">
          <LogoMark inverted className="h-12 w-12" />
          <p className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-cloud sm:text-4xl">{f.ctaTitle}</p>
          <p className="max-w-xl text-base text-haze">{f.ctaText(FORMATS.length, PLATFORMS.length)}</p>
          <ToolLink className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-bold text-ink hover:bg-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light">
            {f.ctaButton}
          </ToolLink>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {f.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden className="text-mint">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Columnas */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-[1.6fr_1fr_0.8fr] lg:grid-cols-[1.3fr_1.4fr_1fr_0.8fr]">
        <div className="flex flex-col gap-4 sm:col-span-3 lg:col-span-1">
          <a href={home} aria-label={`${t.meta.siteName}: ${t.nav.home}`} className="self-start rounded-md focus-visible:outline-2 focus-visible:outline-brand-light">
            <Logo name={t.meta.siteName} inverted />
          </a>
          <p className="max-w-xs leading-relaxed">{f.description}</p>
          <p className="inline-flex items-center gap-2 self-start rounded-full px-3 py-1 text-xs font-semibold text-mint ring-1 ring-pine-shade-ring">
            <LockIcon className="h-3.5 w-3.5" /> {t.privacyBadge}
          </p>
        </div>

        <nav aria-labelledby="footer-redes">
          <p id="footer-redes" className={heading}>{f.networks}</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            {PLATFORMS.map((p) => (
              <li key={p.id}>
                <a href={paths.platform(locale, p.slug)} className={`gap-2 whitespace-nowrap ${link}`}>
                  <PlatformIcon id={p.id} className="h-4 w-4" />
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-recursos">
          <p id="footer-recursos" className={heading}>{f.resources}</p>
          <ul className="grid gap-1">
            <li><a href={`${home}#como-funciona`} className={link}>{t.nav.howItWorks}</a></li>
            <li><a href={`${home}#medidas`} className={link}>{f.sizesGuide}</a></li>
            <li><a href={`${home}#preguntas`} className={link}>{f.faq}</a></li>
            <li><a href={paths.about(locale)} className={link}>{f.about}</a></li>
          </ul>
        </nav>

        <div className="flex flex-col gap-8">
          <nav aria-labelledby="footer-legal">
            <p id="footer-legal" className={heading}>{f.legal}</p>
            <ul className="grid gap-1">
              <li><a href={paths.privacy(locale)} className={link}>{f.privacy}</a></li>
              <li><a href={paths.terms(locale)} className={link}>{f.terms}</a></li>
              <li><a href={`mailto:${SITE.owner.email}`} className={link}>{f.contact}</a></li>
            </ul>
          </nav>
          <nav aria-labelledby="footer-idioma">
            <p id="footer-idioma" className={heading}>{t.nav.language}</p>
            <ul className="grid gap-1">
              <li><a href={paths.home("es")} hrefLang="es" lang="es" aria-current={locale === "es" ? "page" : undefined} className={`${link} ${locale === "es" ? "text-cloud" : ""}`}>Español</a></li>
              <li><a href={paths.home("en")} hrefLang="en" lang="en" aria-current={locale === "en" ? "page" : undefined} className={`${link} ${locale === "en" ? "text-cloud" : ""}`}>English</a></li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            {f.rights(year, t.meta.siteName)} {f.madeBy} <span className="font-semibold text-cloud">{SITE.owner.name}</span>.
          </p>
          <a href="#contenido" className={`gap-1.5 self-start ${link}`}>
            {f.backToTop}
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <path d="m18 15-6-6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
