import { AdSlot } from "@/components/ads/AdSlot";
import { SectionHeading } from "@/components/ui";
import { FORMATS, PLATFORMS, getPlatform, type Platform } from "@/config/formats";
import { SITE } from "@/config/site";
import { buildFaq } from "./faq";
import { FaqSection } from "./FaqSection";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { PlatformLinks } from "./PlatformLinks";
import { SizesExplorer } from "./SizesExplorer";

/** Contenido bajo la herramienta: pasos, ventajas, medidas, preguntas frecuentes (FAQPage) y enlaces. */
export function ToolContent({ platform }: { platform?: Platform }) {
  const platforms = platform ? [platform] : PLATFORMS;
  const formats = platform ? FORMATS.filter((f) => f.platform === platform.id) : FORMATS;
  const faq = buildFaq(platform);
  const target = platform ? platform.name : "tus redes sociales";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((q) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: { "@type": "Answer", text: q.a },
    })),
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pt-24">
      <HowItWorks target={target} />

      <Features />

      <AdSlot slot={SITE.adSlots.inContent} height={280} />

      {/* Medidas */}
      <section aria-labelledby="medidas" className="scroll-mt-24">
        <SectionHeading
          id="medidas"
          eyebrow="Guía de medidas 2026"
          title={`Medidas de imágenes para ${platform ? platform.name : "redes sociales"}`}
          intro="Elige una red y un formato para ver cómo queda el recorte, con sus píxeles exactos. Son las medidas que genera la herramienta."
        />
        <SizesExplorer platforms={platforms} formats={formats} />

        <div className="mt-4 flex flex-col gap-1">
          <p className="flex items-center gap-2 text-sm text-steel dark:text-haze">
            <span aria-hidden className="h-2 w-2 rounded-full bg-mint" />
            Verificadas en noviembre de 2026
          </p>
          <details className="group w-full">
            <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-brand hover:underline dark:text-brand-light [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="transition-transform group-open:rotate-90">›</span>
              Ver todas las medidas en una tabla
            </summary>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-white dark:border-line-dark dark:bg-night">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Tamaño en píxeles y proporción de cada formato</caption>
                <thead className="bg-fog dark:bg-night-2">
                  <tr>
                    {!platform && <th scope="col" className="px-4 py-2.5 font-semibold">Red social</th>}
                    <th scope="col" className="px-4 py-2.5 font-semibold">Formato</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Tamaño (px)</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">Proporción</th>
                  </tr>
                </thead>
                <tbody>
                  {formats.map((f) => (
                    <tr key={f.id} className="border-t border-line dark:border-line-dark">
                      {!platform && <td className="px-4 py-2">{getPlatform(f.platform).name}</td>}
                      <td className="px-4 py-2">{f.name}</td>
                      <td className="whitespace-nowrap px-4 py-2 font-mono">{f.width} × {f.height}</td>
                      <td className="px-4 py-2 font-mono">{f.ratio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <FaqSection items={faq} />

      <PlatformLinks current={platform} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
