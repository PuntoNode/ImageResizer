import { AdSlot } from "@/components/ads/AdSlot";
import { ToolContent } from "@/components/content/ToolContent";
import { ResizerTool } from "@/components/resizer/ResizerTool";
import { FORMATS, type Platform } from "@/config/formats";
import { SITE } from "@/config/site";

interface Props {
  title: string;
  intro: string;
  platform?: Platform;
}

/** Plantilla común: página principal y páginas por red social. */
export function ToolPage({ title, intro, platform }: Props) {
  const initial = platform
    ? FORMATS.filter((f) => f.platform === platform.id).map((f) => f.id)
    : FORMATS.filter((f) => f.popular).map((f) => f.id);

  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: platform ? `${SITE.url}/redimensionar/${platform.slug}/` : `${SITE.url}/`,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Cualquiera (navegador web)",
    inLanguage: "es",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:pt-10">
        <div className="mx-auto mb-5 max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-neutral-700 dark:text-neutral-300">{intro}</p>
        </div>
        <ResizerTool initialSelection={initial} firstPlatform={platform?.id} />
      </section>

      {/* Separación amplia entre los botones de la herramienta y el anuncio (políticas de AdSense). */}
      <div className="mx-auto mt-16 max-w-6xl px-4">
        <AdSlot slot={SITE.adSlots.belowTool} height={280} />
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-4">
        <ToolContent platform={platform} />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
    </>
  );
}
