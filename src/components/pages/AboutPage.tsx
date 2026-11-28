import type { Metadata } from "next";
import { FORMATS, PLATFORMS } from "@/config/formats";
import { SITE } from "@/config/site";
import { getDict, paths, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const COPY = {
  es: {
    title: (name: string) => `Acerca de ${name}`,
    description: (name: string, owner: string) =>
      `Qué es ${name}, por qué lo creamos y quién está detrás. Un redimensionador de imágenes gratis para redes sociales, hecho por ${owner}.`,
    whatH: "Qué es",
    what: (name: string, formats: number, networks: number) =>
      `${name} es un redimensionador de imágenes gratis para redes sociales. Subes una foto y obtienes, en un clic, ${formats} versiones listas para ${networks} redes: Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp. Puedes elegir el encuadre de cada una, ajustar la foto sin recortarla y descargarlas sueltas o todas juntas en un ZIP.`,
    whyH: "Por qué lo creamos",
    why: "Cada red pide medidas distintas y las cambia con frecuencia. Recortar la misma foto a mano en cada aplicación toma tiempo y muchas veces termina con imágenes estiradas, cortadas o con menos calidad. Quisimos una herramienta simple, rápida y que funcione bien en el celular.",
    privacyH: "Privacidad primero",
    privacy:
      "Todo el procesamiento ocurre dentro de tu navegador: tus fotos no se suben a ningún servidor, no las vemos y no las guardamos. No hace falta crear una cuenta ni instalar nada.",
    privacyLink: "Lee la política de privacidad",
    sizesH: "Medidas actualizadas",
    sizes:
      "Revisamos periódicamente las guías de cada red social y actualizamos las medidas cuando cambian. En la guía de medidas de la página principal verás cuándo se verificaron por última vez.",
    sizesLink: "Ver la guía de medidas",
    freeH: "Gratis gracias a la publicidad",
    free: (name: string) =>
      `${name} es gratis y sin límites. Para cubrir sus costos mostramos anuncios de Google AdSense, ubicados lejos de los botones para que no interfieran con la herramienta.`,
    whoH: "Quién está detrás",
    who: (name: string, owner: string) => `${name} es un proyecto de ${owner}, que diseña y mantiene la herramienta.`,
    contactH: "Contacto",
    contact:
      "¿Encontraste un error, una medida desactualizada o tienes una sugerencia? Escríbenos y te responderemos lo antes posible:",
  },
  en: {
    title: (name: string) => `About ${name}`,
    description: (name: string, owner: string) =>
      `What ${name} is, why we built it and who's behind it. A free social media image resizer made by ${owner}.`,
    whatH: "What it is",
    what: (name: string, formats: number, networks: number) =>
      `${name} is a free social media image resizer. Upload a photo and get, in one click, ${formats} versions ready for ${networks} networks: Instagram, YouTube, TikTok, Facebook, X, LinkedIn and WhatsApp. You can choose the framing of each one, fit the photo without cropping and download them one by one or all together in a ZIP.`,
    whyH: "Why we built it",
    why: "Every network asks for different sizes and changes them often. Cropping the same photo by hand in each app takes time and often ends with stretched, cut-off or lower-quality images. We wanted a simple, fast tool that works well on phones.",
    privacyH: "Privacy first",
    privacy:
      "All processing happens inside your browser: your photos are never uploaded to any server; we don't see them and we don't keep them. There's no account to create and nothing to install.",
    privacyLink: "Read the privacy policy",
    sizesH: "Up-to-date sizes",
    sizes:
      "We regularly review each social network's guidelines and update the sizes when they change. The size guide on the home page shows when they were last verified.",
    sizesLink: "See the size guide",
    freeH: "Free thanks to advertising",
    free: (name: string) =>
      `${name} is free with no limits. To cover its costs we show Google AdSense ads, placed away from the buttons so they don't get in the way of the tool.`,
    whoH: "Who's behind it",
    who: (name: string, owner: string) => `${name} is a project by ${owner}, which designs and maintains the tool.`,
    contactH: "Contact",
    contact: "Found a bug, an outdated size or have a suggestion? Write to us and we'll get back to you as soon as possible:",
  },
} as const;

export function aboutMetadata(locale: Locale): Metadata {
  const c = COPY[locale];
  const name = getDict(locale).meta.siteName;
  return pageMetadata({ locale, page: { kind: "about" }, title: `${c.title(name)} | ${SITE.owner.name}`, description: c.description(name, SITE.owner.name) });
}

export function AboutPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const name = getDict(locale).meta.siteName;
  const owner = SITE.owner;
  return (
    <article className="prose-content mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-extrabold">{c.title(name)}</h1>

      <h2>{c.whatH}</h2>
      <p>{c.what(name, FORMATS.length, PLATFORMS.length)}</p>

      <h2>{c.whyH}</h2>
      <p>{c.why}</p>

      <h2>{c.privacyH}</h2>
      <p>
        {c.privacy} <a href={paths.privacy(locale)}>{c.privacyLink}</a>.
      </p>

      <h2>{c.sizesH}</h2>
      <p>
        {c.sizes} <a href={`${paths.home(locale)}#medidas`}>{c.sizesLink}</a>.
      </p>

      <h2>{c.freeH}</h2>
      <p>{c.free(name)}</p>

      <h2>{c.whoH}</h2>
      <p>{c.who(name, owner.name)}</p>

      <h2 id="contacto">{c.contactH}</h2>
      <p>
        {c.contact} <a href={`mailto:${owner.email}`}>{owner.email}</a>
      </p>
    </article>
  );
}
