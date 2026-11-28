import { Suspense } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { SectionHeading } from "@/components/ui";
import { FORMATS, PLATFORMS, getPlatform, type Platform } from "@/config/formats";
import { SITE } from "@/config/site";
import { getDict, type Locale } from "@/i18n";
import { buildFaq } from "./faq";
import { FaqSection } from "./FaqSection";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { PlatformLinks } from "./PlatformLinks";
import { PlatformTips } from "./PlatformTips";
import { SizesExplorer } from "./SizesExplorer";

/** Contenido bajo la herramienta: pasos, ventajas, medidas, preguntas frecuentes (FAQPage) y enlaces. */
export function ToolContent({ locale, platform }: { locale: Locale; platform?: Platform }) {
  const t = getDict(locale);
  const s = t.sizes;
  const platforms = platform ? [platform] : PLATFORMS;
  const formats = platform ? FORMATS.filter((f) => f.platform === platform.id) : FORMATS;
  const faq = buildFaq(locale, platform);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faq.map((q) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: { "@type": "Answer", text: q.a },
    })),
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pt-24">
      {/* Cada <Suspense> permite a React activar la página por partes (sin congelar el celular al cargar). */}
      <Suspense>
        <HowItWorks target={platform ? platform.name : t.howItWorks.allTarget} />
      </Suspense>

      {platform && <PlatformTips locale={locale} platform={platform} />}

      <Suspense>
        <Features locale={locale} />
      </Suspense>

      <AdSlot slot={SITE.adSlots.inContent} height={280} label={t.ad.label} />

      {/* Medidas */}
      <Suspense>
        <section aria-labelledby="medidas" className="cv-auto scroll-mt-24">
          <SectionHeading id="medidas" eyebrow={s.eyebrow} title={s.title(platform ? platform.name : s.allTarget)} intro={s.intro} />
          <SizesExplorer platforms={platforms} formats={formats} />

          <div className="mt-4 flex flex-col gap-1">
            <p className="flex items-center gap-2 text-sm text-steel dark:text-haze">
              <span aria-hidden className="h-2 w-2 rounded-full bg-mint" />
              {s.verified}
            </p>
            <details className="group w-full">
              <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-brand hover:underline dark:text-brand-light [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="transition-transform group-open:rotate-90">›</span>
                {s.tableToggle}
              </summary>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-white dark:border-line-dark dark:bg-night">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">{s.tableCaption}</caption>
                  <thead className="bg-fog dark:bg-night-2">
                    <tr>
                      {!platform && <th scope="col" className="px-4 py-2.5 font-semibold">{s.colNetwork}</th>}
                      <th scope="col" className="px-4 py-2.5 font-semibold">{s.colFormat}</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">{s.colSize}</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">{s.colRatio}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formats.map((f) => (
                      <tr key={f.id} className="border-t border-line dark:border-line-dark">
                        {!platform && <td className="px-4 py-2">{getPlatform(f.platform).name}</td>}
                        <td className="px-4 py-2">{f.name[locale]}</td>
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
      </Suspense>

      <Suspense>
        <FaqSection items={faq} />
      </Suspense>

      <Suspense>
        <PlatformLinks locale={locale} current={platform} />
      </Suspense>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
