import { AdSlot } from "@/components/ads/AdSlot";
import { ToolContent } from "@/components/content/ToolContent";
import { FormatMorph } from "@/components/hero/FormatMorph";
import { ResizerTool } from "@/components/resizer/ResizerTool";
import { PrivacyBadge } from "@/components/ui";
import { FORMATS, PLATFORMS, type Platform } from "@/config/formats";
import { PLATFORM_SEO } from "@/config/seo";
import { SITE } from "@/config/site";
import { getDict, paths, type Locale } from "@/i18n";

interface Props {
  locale: Locale;
  platform?: Platform;
}

/** Plantilla común: página principal y páginas por red social, en cualquier idioma. */
export function ToolPage({ locale, platform }: Props) {
  const t = getDict(locale);
  const title = t.hero.title;
  const highlight = platform ? platform.name : t.hero.homeHighlight;
  const intro = platform ? PLATFORM_SEO[locale][platform.id].intro : t.hero.homeIntro;

  const formats = platform ? FORMATS.filter((f) => f.platform === platform.id) : FORMATS;
  const initial = platform ? formats.map((f) => f.id) : FORMATS.filter((f) => f.popular && f.platform === "instagram").map((f) => f.id);

  const stats = [
    { value: formats.length, label: t.hero.statFormats },
    { value: platform ? t.hero.statOneClick : PLATFORMS.length, label: platform ? t.hero.statForAll : t.hero.statNetworks },
    { value: t.hero.statFree, label: t.hero.statNoSignup },
  ];

  // Datos estructurados: organización y sitio (con logo), la aplicación y, en las páginas por red, la ruta de navegación.
  const homeUrl = `${SITE.url}${paths.home(locale)}`;
  const pageUrl = platform ? `${SITE.url}${paths.platform(locale, platform.slug)}` : homeUrl;
  // Responsable del sitio (PuntoNode), con correo de contacto: Google y AdSense valoran saber quién está detrás.
  const org = {
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.owner.name,
    email: SITE.owner.email,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/logo.png`,
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE.owner.email, availableLanguage: ["es", "en"] },
  };
  const graph: Record<string, unknown>[] = [
    org,
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: t.meta.siteName,
      // Nombres con los que la gente puede buscarnos (Google los usa para el nombre del sitio en los resultados).
      alternateName: locale === "es" ? ["Redimensionador de imágenes", "redimensionador.com"] : ["Redimensionador image resizer", "redimensionador.com"],
      url: homeUrl,
      inLanguage: locale,
      publisher: { "@id": org["@id"] },
    },
    {
      "@type": "WebApplication",
      name: `${title} ${highlight}`,
      url: pageUrl,
      description: intro,
      applicationCategory: "MultimediaApplication",
      operatingSystem: locale === "es" ? "Cualquiera (navegador web)" : "Any (web browser)",
      browserRequirements: locale === "es" ? "Requiere un navegador moderno con JavaScript" : "Requires a modern browser with JavaScript",
      inLanguage: locale,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": org["@id"] },
    },
  ];
  if (platform) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "es" ? "Inicio" : "Home", item: homeUrl },
        { "@type": "ListItem", position: 2, name: `${title} ${platform.name}`, item: pageUrl },
      ],
    });
  }
  const appLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cloud">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div aria-hidden className="absolute -top-64 right-[-20%] h-[760px] w-[760px] bg-[radial-gradient(closest-side,rgb(59_63_184/0.5),transparent)]" />
        <div aria-hidden className="absolute bottom-[-40%] left-[-15%] h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgb(232_163_61/0.12),transparent)]" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-28 pt-8 sm:pb-32 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-36 lg:pt-14">
          <div>
            <PrivacyBadge onDark text={t.privacyBadge} />
            <h1 className="mt-6 text-[2rem] font-extrabold min-[360px]:text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {title} <span className="text-brand-light">{highlight}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-haze sm:text-lg">{intro}</p>

            <dl className="mt-10 hidden max-w-md grid-cols-3 divide-x divide-white/10 border-y border-white/10 sm:grid">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1 px-4 py-4 first:pl-0">
                  <dt className="order-2 text-xs leading-snug text-haze">{s.label}</dt>
                  <dd className="order-1 text-2xl font-extrabold tabular-nums text-cloud">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <FormatMorph locale={locale} className="hidden lg:block" />
        </div>
      </section>

      <div id="herramienta" className="relative z-10 mx-auto -mt-20 max-w-6xl scroll-mt-20 px-4 lg:-mt-28">
        <ResizerTool initialSelection={initial} firstPlatform={platform?.id} />
      </div>

      {/* Separación amplia entre los botones de la herramienta y el anuncio (políticas de AdSense). */}
      <div className="mx-auto mt-20 max-w-6xl px-4">
        <AdSlot slot={SITE.adSlots.belowTool} height={280} label={t.ad.label} />
      </div>

      <ToolContent locale={locale} platform={platform} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
    </>
  );
}
