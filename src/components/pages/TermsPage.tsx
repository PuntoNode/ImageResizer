import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { getDict, paths, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

const COPY = {
  es: {
    title: "Términos de uso",
    description: "Condiciones para usar el redimensionador de imágenes: uso gratuito, tus imágenes y derechos, uso permitido y limitación de responsabilidad.",
    updated: "Última actualización: 28 de noviembre de 2026",
    sections: (name: string, owner: string) => [
      {
        h: "1. Aceptación",
        p: `Al usar ${name} aceptas estos términos. Si no estás de acuerdo con ellos, no uses el sitio.`,
      },
      {
        h: "2. El servicio",
        p: `${name} es una herramienta gratuita, operada por ${owner}, para redimensionar y recortar imágenes a las medidas de las redes sociales. Se ofrece tal cual y según su disponibilidad: podemos mejorarla, cambiarla o interrumpirla en cualquier momento, sin previo aviso.`,
      },
      {
        h: "3. Tus imágenes",
        p: "Las imágenes se procesan dentro de tu navegador y no las recibimos. Conservas todos los derechos sobre ellas. Eres responsable de tener permiso para usar y modificar las imágenes que editas, y del uso que hagas de los archivos descargados.",
      },
      {
        h: "4. Uso permitido",
        p: "Puedes usar la herramienta para fines personales y comerciales. No está permitido usar el sitio para actividades ilegales, intentar dañarlo o sobrecargarlo, acceder a él de forma automatizada para extraer su contenido, ni hacer clic en los anuncios de forma artificial.",
      },
      {
        h: "5. Propiedad intelectual",
        p: `El nombre, el logo, el diseño y los textos de ${name} pertenecen a ${owner}. Los nombres y logos de Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp pertenecen a sus respectivos dueños; se usan solo para identificar cada red. ${name} no está afiliado ni patrocinado por ninguna de ellas.`,
      },
      {
        h: "6. Medidas de las redes sociales",
        p: "Las medidas son una referencia basada en las guías públicas de cada red, que pueden cambiar sin aviso. Revisamos y actualizamos las medidas periódicamente, pero no garantizamos que coincidan en todo momento con los requisitos de cada plataforma.",
      },
      {
        h: "7. Publicidad y enlaces externos",
        p: "El sitio muestra anuncios de Google AdSense y puede incluir enlaces a otros sitios. No controlamos el contenido de los anuncios ni de los sitios externos, y no somos responsables de ellos.",
      },
      {
        h: "8. Limitación de responsabilidad",
        p: `En la medida en que lo permita la ley, ${owner} no será responsable de daños directos o indirectos derivados del uso o la imposibilidad de usar ${name}, incluida la pérdida de datos o de imágenes. Conserva siempre una copia de tus fotos originales.`,
      },
      {
        h: "9. Cambios en estos términos",
        p: "Podemos actualizar estos términos. Publicaremos la nueva versión en esta página con su fecha de actualización; si sigues usando el sitio después de un cambio, aceptas la nueva versión.",
      },
    ],
    contactH: "10. Contacto",
    contact: "Si tienes preguntas sobre estos términos, escríbenos a",
    privacyNote: "Cómo tratamos tus datos se explica en la",
    privacyLink: "política de privacidad",
  },
  en: {
    title: "Terms of use",
    description: "Conditions for using the image resizer: free use, your images and rights, permitted use and limitation of liability.",
    updated: "Last updated: November 28, 2026",
    sections: (name: string, owner: string) => [
      {
        h: "1. Acceptance",
        p: `By using ${name} you accept these terms. If you don't agree with them, don't use the site.`,
      },
      {
        h: "2. The service",
        p: `${name} is a free tool, operated by ${owner}, for resizing and cropping images to social media sizes. It is provided as is and as available: we may improve it, change it or discontinue it at any time, without notice.`,
      },
      {
        h: "3. Your images",
        p: "Images are processed inside your browser and we never receive them. You keep all rights to them. You are responsible for having permission to use and modify the images you edit, and for how you use the downloaded files.",
      },
      {
        h: "4. Permitted use",
        p: "You may use the tool for personal and commercial purposes. You may not use the site for illegal activities, try to damage or overload it, access it in an automated way to scrape its content, or click on ads artificially.",
      },
      {
        h: "5. Intellectual property",
        p: `The name, logo, design and texts of ${name} belong to ${owner}. The names and logos of Instagram, YouTube, TikTok, Facebook, X, LinkedIn and WhatsApp belong to their respective owners and are used only to identify each network. ${name} is not affiliated with or sponsored by any of them.`,
      },
      {
        h: "6. Social media sizes",
        p: "Sizes are a reference based on each network's public guidelines, which may change without notice. We review and update them regularly, but we don't guarantee that they match each platform's requirements at all times.",
      },
      {
        h: "7. Advertising and external links",
        p: "The site shows Google AdSense ads and may include links to other sites. We don't control the content of ads or external sites and are not responsible for them.",
      },
      {
        h: "8. Limitation of liability",
        p: `To the extent permitted by law, ${owner} is not liable for direct or indirect damages arising from the use of, or inability to use, ${name}, including loss of data or images. Always keep a copy of your original photos.`,
      },
      {
        h: "9. Changes to these terms",
        p: "We may update these terms. We'll publish the new version on this page with its update date; if you keep using the site after a change, you accept the new version.",
      },
    ],
    contactH: "10. Contact",
    contact: "If you have questions about these terms, write to us at",
    privacyNote: "How we handle your data is explained in the",
    privacyLink: "privacy policy",
  },
} as const;

export function termsMetadata(locale: Locale): Metadata {
  const c = COPY[locale];
  return pageMetadata({ locale, page: { kind: "terms" }, title: `${c.title} | ${getDict(locale).meta.siteName}`, description: c.description });
}

export function TermsPage({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const name = getDict(locale).meta.siteName;
  const owner = SITE.owner;
  return (
    <article className="prose-content mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-extrabold">{c.title}</h1>
      <p className="text-sm text-steel dark:text-haze">{c.updated}</p>

      {c.sections(name, owner.name).map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}

      <h2>{c.contactH}</h2>
      <p>
        {c.contact} <a href={`mailto:${owner.email}`}>{owner.email}</a>. {c.privacyNote}{" "}
        <a href={paths.privacy(locale)}>{c.privacyLink}</a>.
      </p>
    </article>
  );
}
