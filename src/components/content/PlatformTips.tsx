import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { SectionHeading } from "@/components/ui";
import type { Platform } from "@/config/formats";
import { PLATFORM_SEO } from "@/config/seo";
import { getDict, type Locale } from "@/i18n";

/** Consejos propios de cada red (contenido único de cada página por plataforma). */
export function PlatformTips({ locale, platform }: { locale: Locale; platform: Platform }) {
  const { tips } = PLATFORM_SEO[locale][platform.id];
  const t = getDict(locale).tips;
  return (
    <section aria-labelledby="consejos" className="cv-auto">
      <SectionHeading
        id="consejos"
        eyebrow={t.eyebrow(platform.name)}
        title={t.title(platform.name)}
      />
      <ol className="grid gap-4 md:grid-cols-3">
        {tips.map((tip, i) => (
          <li key={tip.title} className="relative overflow-hidden rounded-3xl border border-line bg-white p-6 dark:border-line-dark dark:bg-night">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-fog dark:bg-night-2">
                <PlatformIcon id={platform.id} colored className="h-5 w-5" />
              </span>
              <span aria-hidden className="font-mono text-sm font-bold text-steel dark:text-haze">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-extrabold">{tip.title}</h3>
            <p className="mt-1.5 leading-relaxed text-graphite dark:text-silver">{tip.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
