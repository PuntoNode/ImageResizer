import type { ReactNode } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { Eyebrow, LockIcon, SectionHeading } from "@/components/ui";
import { FORMATS, PLATFORMS, getPlatform, type Platform } from "@/config/formats";
import { SITE } from "@/config/site";
import { buildFaq } from "./faq";
import { FaqSection } from "./FaqSection";
import { PlatformLinks } from "./PlatformLinks";
import { SizesExplorer } from "./SizesExplorer";

const STEPS = [
  {
    title: "Sube tu foto",
    text: "Arrástrala, elígela de tu galería o pégala. Acepta JPG, PNG, WebP y HEIC, el formato de las fotos de iPhone.",
  },
  {
    title: "Elige y encuadra",
    text: "Marca los formatos que necesitas. Cada recorte empieza centrado; toca «Ajustar» para moverlo o hacer zoom, o elige «Ajustar sin recortar» con fondo de color o desenfocado.",
  },
  {
    title: "Descarga",
    text: "Baja cada imagen por separado o todas juntas en un ZIP, en JPG, PNG o WebP y con la calidad que prefieras.",
  },
];

function Tile({ title, children, icon, className = "" }: { title: string; children: ReactNode; icon: ReactNode; className?: string }) {
  return (
    <li className={`flex flex-col gap-3 rounded-3xl border border-line bg-white p-6 dark:border-line-dark dark:bg-night ${className}`}>
      <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand dark:bg-brand-shade dark:text-brand-light">
        {icon}
      </span>
      <h3 className="text-lg font-extrabold">{title}</h3>
      <p className="leading-relaxed text-graphite dark:text-silver">{children}</p>
    </li>
  );
}

const icon = (d: string) => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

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
      {/* Cómo funciona */}
      <section aria-labelledby="como-funciona" className="scroll-mt-24">
        <SectionHeading
          id="como-funciona"
          eyebrow="Cómo funciona"
          title={`Tus fotos listas para ${target} en tres pasos`}
          intro="Sin instalar nada, sin crear cuentas y sin esperar a que nada se suba."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative overflow-hidden rounded-3xl border border-line bg-white p-6 dark:border-line-dark dark:bg-night">
              <span
                aria-hidden
                className="absolute -right-2 -top-6 font-mono text-[7rem] font-bold leading-none text-fog dark:text-night-2"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative">
                <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-ink px-2 font-mono text-sm font-bold text-cloud dark:bg-cloud dark:text-ink">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite dark:text-silver">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Ventajas */}
      <section aria-labelledby="ventajas">
        <h2 id="ventajas" className="sr-only">Ventajas</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          <li className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-ink p-8 text-cloud ring-1 ring-white/10 md:col-span-2">
            <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
            <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 bg-[radial-gradient(closest-side,rgb(59_63_184/0.45),transparent)]" />
            <div className="relative">
              <Eyebrow onDark>Privado por diseño</Eyebrow>
              <h3 className="mt-3 max-w-md text-3xl font-extrabold tracking-tight">Tus imágenes no salen de tu dispositivo</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-haze">
                El recorte y el cambio de tamaño ocurren dentro de tu navegador. No hay servidor que reciba tus fotos, así que nadie
                más puede verlas ni guardarlas.
              </p>
            </div>
            <div className="relative flex flex-wrap items-center gap-3 font-mono text-sm">
              <span className="inline-flex items-center gap-2 rounded-lg bg-pine-shade px-3 py-1.5 text-mint ring-1 ring-pine-shade-ring">
                <LockIcon /> 0 bytes enviados
              </span>
              <span className="rounded-lg bg-white/5 px-3 py-1.5 text-haze ring-1 ring-white/10">Sin cuentas ni registros</span>
            </div>
          </li>
          <Tile title="Rápido de verdad" icon={icon("M13 2 3 14h9l-1 8 10-12h-9l1-8z")}>
            Una foto de 12 MP se convierte en los {FORMATS.length} formatos en un par de segundos, sin congelar la página.
          </Tile>
          <Tile title="Fotos de iPhone" icon={icon("M12 18h.01M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z")}>
            Abre fotos HEIC directamente y las convierte en tu navegador.
          </Tile>
          <Tile title="Encuadre a tu gusto" icon={icon("M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2")}>
            Arrastra, pellizca o usa el teclado para elegir exactamente qué parte se ve en cada formato.
          </Tile>
          <Tile title="Todo en un ZIP" icon={icon("M21 8v13H3V8M1 3h22v5H1zM10 12h4")}>
            Descarga todas las versiones de una vez, con nombres claros como <span className="font-mono text-sm">foto-instagram-vertical-1080x1350.jpg</span>.
          </Tile>
        </ul>
      </section>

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
