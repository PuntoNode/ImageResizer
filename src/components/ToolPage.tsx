import { AdSlot } from "@/components/ads/AdSlot";
import { ToolContent } from "@/components/content/ToolContent";
import { FormatMorph } from "@/components/hero/FormatMorph";
import { ResizerTool } from "@/components/resizer/ResizerTool";
import { PrivacyBadge } from "@/components/ui";
import { FORMATS, PLATFORMS, type Platform } from "@/config/formats";
import { SITE } from "@/config/site";

interface Props {
  /** Título del H1; `highlight` se muestra resaltado al final. */
  title: string;
  highlight: string;
  intro: string;
  platform?: Platform;
}

/** Plantilla común: página principal y páginas por red social. */
export function ToolPage({ title, highlight, intro, platform }: Props) {
  const formats = platform ? FORMATS.filter((f) => f.platform === platform.id) : FORMATS;
  const initial = platform ? formats.map((f) => f.id) : FORMATS.filter((f) => f.popular && f.platform === "instagram").map((f) => f.id);

  const stats = [
    { value: formats.length, label: "formatos listos" },
    { value: platform ? "1 clic" : PLATFORMS.length, label: platform ? "para todos" : "redes sociales" },
    { value: "Gratis", label: "sin registro" },
  ];

  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${title} ${highlight}`,
    url: platform ? `${SITE.url}/redimensionar/${platform.slug}/` : `${SITE.url}/`,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Cualquiera (navegador web)",
    inLanguage: "es",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-cloud">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div aria-hidden className="absolute -top-64 right-[-20%] h-[760px] w-[760px] bg-[radial-gradient(closest-side,rgb(59_63_184/0.5),transparent)]" />
        <div aria-hidden className="absolute bottom-[-40%] left-[-15%] h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgb(232_163_61/0.12),transparent)]" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-28 pt-8 sm:pb-32 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-36 lg:pt-14">
          <div>
            <PrivacyBadge onDark />
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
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

          <FormatMorph className="hidden lg:block" />
        </div>
      </section>

      <div id="herramienta" className="relative z-10 mx-auto -mt-20 max-w-6xl scroll-mt-20 px-4 lg:-mt-28">
        <ResizerTool initialSelection={initial} firstPlatform={platform?.id} />
      </div>

      {/* Separación amplia entre los botones de la herramienta y el anuncio (políticas de AdSense). */}
      <div className="mx-auto mt-20 max-w-6xl px-4">
        <AdSlot slot={SITE.adSlots.belowTool} height={280} />
      </div>

      <ToolContent platform={platform} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
    </>
  );
}
