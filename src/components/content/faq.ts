import { FORMATS, type Platform } from "@/config/formats";
import { PLATFORM_SEO } from "@/config/seo";
import type { Locale } from "@/i18n/config";

export type FaqCategory = "privacidad" | "medidas" | "uso";
export const FAQ_CATEGORY_IDS: FaqCategory[] = ["privacidad", "medidas", "uso"];

export interface FaqItem {
  q: string;
  a: string;
  cat: FaqCategory;
}

type Base = { key: string; cat: FaqCategory; es: [string, string]; en: [string, string] };

/** Preguntas generales: [pregunta, respuesta] por idioma. */
const GENERAL: Base[] = [
  {
    key: "what", cat: "uso",
    es: [
      "¿Qué es Redimensionador?",
      "Redimensionador es un redimensionador de imágenes gratis y online: subes una foto y la convierte en todas las medidas de las redes sociales, con recorte, zoom y descarga individual o en ZIP. Funciona en tu navegador, sin instalar nada.",
    ],
    en: [
      "What is Redimensionador?",
      "Redimensionador is a free online image resizer: upload a photo and it turns it into every social media size, with cropping, zoom and single or ZIP downloads. It runs in your browser, with nothing to install.",
    ],
  },
  {
    key: "server", cat: "privacidad",
    es: ["¿Mis fotos se suben a algún servidor?", "No. Todo el recorte y el cambio de tamaño ocurren dentro de tu navegador. Tus imágenes nunca salen de tu dispositivo."],
    en: ["Are my photos uploaded to a server?", "No. All cropping and resizing happens inside your browser. Your images never leave your device."],
  },
  {
    key: "free", cat: "privacidad",
    es: ["¿Es gratis?", "Sí, es totalmente gratis, sin registro, sin marcas de agua y sin límite de imágenes."],
    en: ["Is it free?", "Yes, it's completely free, with no sign-up, no watermarks and no image limit."],
  },
  {
    key: "instagram", cat: "medidas",
    es: [
      "¿Cuál es el tamaño ideal de una foto para Instagram?",
      "Para el feed, 1080 × 1350 px (vertical 4:5) es el formato que más espacio ocupa; el cuadrado es 1080 × 1080 px. Las historias y los reels usan 1080 × 1920 px (9:16).",
    ],
    en: [
      "What's the ideal photo size for Instagram?",
      "For the feed, 1080 × 1350 px (4:5 portrait) takes up the most space; square is 1080 × 1080 px. Stories and reels use 1080 × 1920 px (9:16).",
    ],
  },
  {
    key: "types", cat: "medidas",
    es: ["¿Qué tipos de imagen puedo subir?", "JPG, PNG, WebP y HEIC, el formato de las fotos de iPhone. Las fotos HEIC se convierten automáticamente en tu navegador."],
    en: ["Which image types can I upload?", "JPG, PNG, WebP and HEIC, the iPhone photo format. HEIC photos are converted automatically in your browser."],
  },
  {
    key: "format", cat: "medidas",
    es: [
      "¿Qué formato de archivo me conviene: JPG, PNG o WebP?",
      "JPG para fotos (pesa poco), PNG si necesitas máxima calidad o transparencia, y WebP si quieres archivos muy ligeros. Algunos navegadores, como Safari, no pueden crear WebP.",
    ],
    en: [
      "Which file format should I use: JPG, PNG or WebP?",
      "JPG for photos (small files), PNG if you need maximum quality or transparency, and WebP for very light files. Some browsers, like Safari, can't create WebP.",
    ],
  },
  {
    key: "quality", cat: "medidas",
    es: [
      "¿Las imágenes pierden calidad?",
      "Se reducen con un escalado por pasos que evita bordes dentados, y puedes elegir la calidad de JPG y WebP en «Ajustes». Si necesitas la máxima calidad, descarga en PNG.",
    ],
    en: [
      "Do the images lose quality?",
      "They're scaled down step by step to avoid jagged edges, and you can choose JPG and WebP quality in “Settings”. For maximum quality, download as PNG.",
    ],
  },
  {
    key: "names", cat: "uso",
    es: [
      "¿Cómo se llaman los archivos que descargo?",
      "Cada archivo lleva el nombre de tu foto, la red, el formato y las medidas, por ejemplo «foto_instagram-historia-reel_1080x1920.jpg». En el ZIP van ordenados en una carpeta por red.",
    ],
    en: [
      "How are the downloaded files named?",
      "Each file includes your photo's name, the network, the format and the size, for example “photo_instagram-story-reel_1080x1920.jpg”. In the ZIP they're sorted into a folder per network.",
    ],
  },
  {
    key: "contain", cat: "uso",
    es: [
      "¿Qué significa «ajustar sin recortar»?",
      "Muestra la imagen completa dentro del formato elegido y rellena el espacio sobrante con un color o con una versión desenfocada de la misma foto, ideal para que no se corte nada.",
    ],
    en: [
      "What does “fit without cropping” mean?",
      "It shows the whole image inside the chosen format and fills the leftover space with a color or a blurred version of the same photo, so nothing gets cut off.",
    ],
  },
  {
    key: "framing", cat: "uso",
    es: [
      "¿Puedo elegir qué parte de la foto se ve?",
      "Sí. Toca la vista previa de cualquier formato y arrastra la imagen o haz zoom con los dedos, la rueda del ratón o el control deslizante.",
    ],
    en: ["Can I choose which part of the photo shows?", "Yes. Tap the preview of any format and drag the image, or zoom with your fingers, the mouse wheel or the slider."],
  },
  {
    key: "mobile", cat: "uso",
    es: [
      "¿Funciona en el celular?",
      "Sí. Funciona en Chrome, Safari y Firefox, tanto en celular como en computadora. Las imágenes se descargan a tu galería o a la carpeta de descargas.",
    ],
    en: ["Does it work on my phone?", "Yes. It works in Chrome, Safari and Firefox, on phones and computers. Images download to your gallery or downloads folder."],
  },
];

/** Preguntas frecuentes de una página (texto plano: se usan en la página y en los datos estructurados). */
export function buildFaq(locale: Locale, platform?: Platform): FaqItem[] {
  const item = (b: Base): FaqItem => ({ q: b[locale][0], a: b[locale][1], cat: b.cat });
  // "Qué es" e Instagram solo en la página principal; las páginas por red tienen sus propias preguntas.
  const general = GENERAL.filter((b) => !(platform && (b.key === "instagram" || b.key === "what"))).map(item);
  if (!platform) return general;

  // En las páginas por red, sus preguntas propias van primero (son las más buscadas).
  const list = FORMATS.filter((f) => f.platform === platform.id)
    .map((f) => `${f.name[locale]}: ${f.width} × ${f.height} px (${f.ratio})`)
    .join(". ");
  const sizes: FaqItem = {
    q: locale === "es" ? `¿Qué medidas usa ${platform.name}?` : `What image sizes does ${platform.name} use?`,
    a: `${list}.`,
    cat: "medidas",
  };
  return [sizes, ...PLATFORM_SEO[locale][platform.id].faq.map((f) => ({ ...f, cat: "medidas" as const })), ...general];
}
