import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { getDict, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const COPY = {
  es: {
    title: "Política de privacidad",
    description: "Cómo tratamos tus datos: tus imágenes nunca salen de tu dispositivo. Información sobre cookies, idioma y publicidad.",
    imagesH: "Tus imágenes",
    images: (name: string) =>
      `${name} procesa las imágenes por completo dentro de tu navegador. Las fotos que eliges, arrastras o pegas no se envían a ningún servidor, no las vemos y no las guardamos. Al cerrar o recargar la página desaparecen.`,
    languageH: "Preferencias de idioma y tema",
    language:
      "Recordamos el idioma que prefieres (español o inglés) y el modo claro u oscuro, guardándolos en el almacenamiento local de tu navegador. Esos datos se quedan en tu dispositivo y no se envían a ningún servidor; puedes borrarlos limpiando los datos del sitio.",
    adsH: "Publicidad y cookies",
    ads1: "Este sitio muestra anuncios de Google AdSense. Google y sus socios pueden usar cookies para mostrar anuncios según tus visitas a este y otros sitios web. Puedes desactivar la publicidad personalizada en la",
    adsLink1: "configuración de anuncios de Google",
    ads2: "y obtener más información en",
    adsLink2: "cómo usa Google las cookies en publicidad",
    adsHl: "es",
    usageH: "Datos de uso",
    usage:
      "El proveedor de alojamiento puede registrar datos técnicos básicos (como la dirección IP y el navegador) para mantener el servicio seguro. No usamos esos datos para identificarte.",
    contactH: "Responsable y contacto",
    contact: (name: string, owner: string) => `${name} es un sitio operado por ${owner}. Si tienes preguntas sobre esta política o sobre tus datos, escríbenos a`,
  },
  en: {
    title: "Privacy policy",
    description: "How we handle your data: your images never leave your device. Information about cookies, language and advertising.",
    imagesH: "Your images",
    images: (name: string) =>
      `${name} processes images entirely inside your browser. The photos you choose, drag or paste are never sent to any server; we don't see them and we don't keep them. They disappear when you close or reload the page.`,
    languageH: "Language and theme preferences",
    language:
      "We remember your preferred language (Spanish or English) and light or dark mode by saving them in your browser's local storage. These values stay on your device and are never sent to any server; you can delete them by clearing the site's data.",
    adsH: "Advertising and cookies",
    ads1: "This site shows Google AdSense ads. Google and its partners may use cookies to show ads based on your visits to this and other websites. You can turn off personalized advertising in",
    adsLink1: "Google's ad settings",
    ads2: "and learn more about",
    adsLink2: "how Google uses cookies in advertising",
    adsHl: "en",
    usageH: "Usage data",
    usage:
      "The hosting provider may log basic technical data (such as IP address and browser) to keep the service secure. We don't use that data to identify you.",
    contactH: "Who runs this site and contact",
    contact: (name: string, owner: string) => `${name} is run by ${owner}. If you have questions about this policy or your data, write to us at`,
  },
} as const;

export function privacyMetadata(locale: Locale): Metadata {
  const c = COPY[locale];
  return pageMetadata({ locale, page: { kind: "privacy" }, title: `${c.title} | ${getDict(locale).meta.siteName}`, description: c.description });
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const name = getDict(locale).meta.siteName;
  return (
    <article className="prose-content mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-extrabold">{c.title}</h1>

      <h2>{c.imagesH}</h2>
      <p>{c.images(name)}</p>

      <h2>{c.languageH}</h2>
      <p>{c.language}</p>

      <h2>{c.adsH}</h2>
      <p>
        {c.ads1}{" "}
        <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">
          {c.adsLink1}
        </a>{" "}
        {c.ads2}{" "}
        <a href={`https://policies.google.com/technologies/ads?hl=${c.adsHl}`} rel="noopener noreferrer" target="_blank">
          {c.adsLink2}
        </a>
        .
      </p>

      <h2>{c.usageH}</h2>
      <p>{c.usage}</p>

      <h2>{c.contactH}</h2>
      <p>
        {c.contact(name, SITE.owner.name)} <a href={`mailto:${SITE.owner.email}`}>{SITE.owner.email}</a>.
      </p>
    </article>
  );
}
