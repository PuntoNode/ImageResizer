import { FORMATS, type Platform } from "@/config/formats";

export interface FaqItem {
  q: string;
  a: string;
}

/** Preguntas frecuentes (texto plano: se usan en la página y en los datos estructurados). */
export function buildFaq(platform?: Platform): FaqItem[] {
  const specific: FaqItem[] = platform
    ? [
        {
          q: `¿Qué medidas usa ${platform.name}?`,
          a:
            FORMATS.filter((f) => f.platform === platform.id)
              .map((f) => `${f.name}: ${f.width} × ${f.height} px (${f.ratio})`)
              .join(". ") + ".",
        },
      ]
    : [
        {
          q: "¿Cuál es el tamaño ideal de una foto para Instagram?",
          a: "Para el feed, 1080 × 1350 px (vertical 4:5) es el formato que más espacio ocupa; el cuadrado es 1080 × 1080 px. Las historias y los reels usan 1080 × 1920 px (9:16).",
        },
      ];

  return [
    {
      q: "¿Mis fotos se suben a algún servidor?",
      a: "No. Todo el recorte y el cambio de tamaño ocurren dentro de tu navegador. Tus imágenes nunca salen de tu dispositivo.",
    },
    {
      q: "¿Es gratis?",
      a: "Sí, es totalmente gratis, sin registro, sin marcas de agua y sin límite de imágenes.",
    },
    ...specific,
    {
      q: "¿Qué tipos de imagen puedo subir?",
      a: "JPG, PNG, WebP y HEIC, el formato de las fotos de iPhone. Las fotos HEIC se convierten automáticamente en tu navegador.",
    },
    {
      q: "¿Qué significa «ajustar sin recortar»?",
      a: "Muestra la imagen completa dentro del formato elegido y rellena el espacio sobrante con un color o con una versión desenfocada de la misma foto, ideal para que no se corte nada.",
    },
    {
      q: "¿Puedo elegir qué parte de la foto se ve?",
      a: "Sí. Toca «Ajustar» en cualquier formato y arrastra la imagen o haz zoom con los dedos, la rueda del ratón o el control deslizante.",
    },
    {
      q: "¿Qué formato de archivo me conviene: JPG, PNG o WebP?",
      a: "JPG para fotos (pesa poco), PNG si necesitas máxima calidad o transparencia, y WebP si quieres archivos muy ligeros. Algunos navegadores, como Safari, no pueden crear WebP.",
    },
    {
      q: "¿Funciona en el celular?",
      a: "Sí. Funciona en Chrome, Safari y Firefox, tanto en celular como en computadora. Las imágenes se descargan a tu galería o a la carpeta de descargas.",
    },
  ];
}
