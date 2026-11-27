import Link from "next/link";
import { AdSlot } from "@/components/ads/AdSlot";
import { FORMATS, PLATFORMS, getPlatform, type Platform } from "@/config/formats";
import { SITE } from "@/config/site";
import { buildFaq } from "./faq";

/** Texto útil bajo la herramienta: guía, tabla de medidas y preguntas frecuentes (con FAQPage). */
export function ToolContent({ platform }: { platform?: Platform }) {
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
    <div className="prose-content mx-auto flex max-w-3xl flex-col gap-10">
      <section aria-labelledby="como-usar">
        <h2 id="como-usar">Cómo redimensionar una imagen para {target}</h2>
        <ol>
          <li><strong>Sube tu foto:</strong> arrástrala, elígela desde tu galería o pégala. Acepta JPG, PNG, WebP y HEIC (fotos de iPhone).</li>
          <li><strong>Marca los formatos</strong> que necesitas, o elige «Todos los formatos».</li>
          <li><strong>Revisa cada recorte.</strong> Por defecto se centra la imagen; toca «Ajustar» para moverla o hacer zoom.</li>
          <li><strong>¿No quieres recortar?</strong> Elige «Ajustar sin recortar» y un fondo de color o desenfocado.</li>
          <li><strong>Descarga</strong> cada imagen por separado o todas juntas en un ZIP, en JPG, PNG o WebP.</li>
        </ol>
        <p>
          Todo el proceso ocurre en tu navegador: tus fotos no se suben a ningún servidor, por eso es rápido y privado,
          incluso con imágenes de 12 megapíxeles o más.
        </p>
      </section>

      <AdSlot slot={SITE.adSlots.inContent} height={280} />

      <section aria-labelledby="medidas">
        <h2 id="medidas">Medidas de imágenes para {platform ? platform.name : "redes sociales"} (2026)</h2>
        <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Tamaño recomendado en píxeles por formato</caption>
            <thead className="bg-neutral-100 dark:bg-neutral-900">
              <tr>
                {!platform && <th scope="col" className="px-3 py-2">Red social</th>}
                <th scope="col" className="px-3 py-2">Formato</th>
                <th scope="col" className="px-3 py-2">Tamaño (px)</th>
                <th scope="col" className="px-3 py-2">Proporción</th>
              </tr>
            </thead>
            <tbody>
              {formats.map((f) => (
                <tr key={f.id} className="border-t border-neutral-200 dark:border-neutral-800">
                  {!platform && <td className="px-3 py-2">{getPlatform(f.platform).name}</td>}
                  <td className="px-3 py-2">
                    {f.name}
                    {f.note && <span className="block text-xs text-neutral-600 dark:text-neutral-400">{f.note}</span>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 tabular-nums">{f.width} × {f.height}</td>
                  <td className="px-3 py-2">{f.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Medidas verificadas en noviembre de 2026. Las redes sociales cambian sus formatos de vez en cuando; actualizamos esta tabla
          periódicamente.
        </p>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq">Preguntas frecuentes</h2>
        <div className="flex flex-col gap-2">
          {faq.map((q) => (
            <details key={q.q} className="rounded-xl border border-neutral-200 px-4 py-3 dark:border-neutral-800">
              <summary className="cursor-pointer font-semibold">{q.q}</summary>
              <p className="mt-2">{q.a}</p>
            </details>
          ))}
        </div>
      </section>

      <nav aria-labelledby="otras">
        <h2 id="otras">Redimensionar por red social</h2>
        <ul className="flex flex-wrap gap-2 !pl-0">
          {platform && (
            <li className="list-none">
              <Link href="/" className="inline-block rounded-full border border-neutral-300 px-3 py-1.5 text-sm no-underline dark:border-neutral-700">
                Todas las redes
              </Link>
            </li>
          )}
          {PLATFORMS.filter((p) => p.id !== platform?.id).map((p) => (
            <li key={p.id} className="list-none">
              <Link
                href={`/redimensionar/${p.slug}/`}
                className="inline-block rounded-full border border-neutral-300 px-3 py-1.5 text-sm no-underline dark:border-neutral-700"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
