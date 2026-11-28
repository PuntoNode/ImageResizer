import type { Locale } from "@/i18n/config";
import type { PlatformId } from "./formats";
import { HOME_SEO_EN, PLATFORM_SEO_EN } from "./seo.en";

/**
 * Textos de SEO por red social: título (≤ 60 caracteres para que Google no lo corte),
 * descripción (≤ 160), consejos y preguntas propias de cada página.
 */
export interface PlatformSeo {
  title: string;
  description: string;
  intro: string;
  tips: { title: string; text: string }[];
  faq: { q: string; a: string }[];
}

const PLATFORM_SEO_ES: Record<PlatformId, PlatformSeo> = {
  instagram: {
    title: "Tamaño de fotos para Instagram 2026: 1080×1350 gratis",
    description:
      "Redimensiona tus fotos para Instagram: publicación 1080×1350 (4:5), cuadrada 1080×1080, historias y reels 1080×1920 y foto de perfil. Gratis y privado.",
    intro: "Sube una foto y descárgala lista para el feed, las historias, los reels y tu perfil de Instagram, con el encuadre que elijas.",
    tips: [
      { title: "Publica en vertical 4:5", text: "1080 × 1350 px ocupa más pantalla en el feed que una foto cuadrada, así que llama más la atención." },
      { title: "Respeta la zona segura", text: "En historias y reels deja libres unos 250 px arriba y abajo: ahí aparecen tu nombre, los textos y los botones." },
      { title: "Perfil en círculo", text: "Instagram muestra la foto de perfil recortada en círculo. Centra tu cara y evita textos cerca de los bordes." },
    ],
    faq: [
      {
        q: "¿Instagram recorta las fotos verticales?",
        a: "Sí, si son más altas que la proporción 4:5. Para que no se corten al publicarlas, súbelas ya en 1080 × 1350 px.",
      },
      {
        q: "¿Qué tamaño tiene una historia o un reel de Instagram?",
        a: "1080 × 1920 px, en proporción 9:16. Es el tamaño de la pantalla completa del celular.",
      },
    ],
  },
  youtube: {
    title: "Miniatura de YouTube 1280×720 y portada 2560×1440 gratis",
    description:
      "Crea la miniatura de YouTube (1280×720), la portada del canal (2560×1440) y la foto de perfil (800×800) desde una sola imagen. Gratis y sin subir tus fotos.",
    intro: "Convierte una imagen en la miniatura de tus videos, la portada de tu canal y tu foto de perfil de YouTube, con las medidas exactas.",
    tips: [
      { title: "Miniatura en JPG", text: "YouTube limita las miniaturas a 2 MB. Descárgalas en JPG con calidad del 85 al 90 % para quedar por debajo sin perder nitidez." },
      { title: "Portada: piensa en el celular", text: "De la portada de 2560 × 1440 solo se ve siempre la franja central de 1546 × 423 px. Pon ahí el nombre y el logo." },
      { title: "Perfil pequeño", text: "La foto de perfil se ve en círculo y muy pequeña. Usa un logo o una cara grande, sin detalles finos." },
    ],
    faq: [
      {
        q: "¿Cuál es el tamaño de la miniatura de YouTube?",
        a: "1280 × 720 px, en proporción 16:9, y como máximo 2 MB. Es el mismo formato que el video, así que se ve completa en cualquier pantalla.",
      },
      {
        q: "¿Por qué se corta la portada de mi canal en el celular?",
        a: "Porque en el celular solo se muestra la parte central de la imagen (1546 × 423 px). Todo lo importante debe estar dentro de esa zona.",
      },
    ],
  },
  tiktok: {
    title: "Tamaño para TikTok 1080×1920: redimensionar fotos gratis",
    description:
      "Adapta tus fotos al formato vertical de TikTok (1080×1920, 9:16) y a la foto de perfil, con el encuadre que prefieras. Gratis, rápido y sin subir tus imágenes.",
    intro: "Prepara tus fotos para TikTok en formato vertical de pantalla completa y crea tu foto de perfil, sin perder lo importante de la imagen.",
    tips: [
      { title: "Pantalla completa 9:16", text: "1080 × 1920 px llena toda la pantalla del celular. Otras proporciones se ven con bandas." },
      { title: "Cuidado con los bordes", text: "La descripción tapa la parte de abajo y los botones el lado derecho. Mantén caras y textos en el centro." },
      { title: "Fotos horizontales", text: "Si no quieres recortar, usa «Ajustar sin recortar» con fondo desenfocado: la foto se ve completa y sin bordes negros." },
    ],
    faq: [
      {
        q: "¿Por qué mis fotos se ven con bandas negras en TikTok?",
        a: "Porque no tienen la proporción vertical 9:16. Redimensiónalas a 1080 × 1920 px y llenarán toda la pantalla.",
      },
      {
        q: "¿Puedo subir una foto horizontal a TikTok sin que se corte?",
        a: "Sí. Elige «Ajustar sin recortar» y un fondo desenfocado: la foto entra completa en el formato vertical.",
      },
    ],
  },
  facebook: {
    title: "Tamaño de portada de Facebook 851×315 y publicaciones",
    description:
      "Redimensiona fotos para Facebook: portada 851×315, publicación vertical 1080×1350, cuadrada, imagen de enlace 1200×630, historias y perfil. Gratis.",
    intro: "Ajusta tus fotos a la portada, las publicaciones, las historias y la foto de perfil de Facebook, todo de una vez.",
    tips: [
      { title: "Portada en dos pantallas", text: "En computadora la portada se ve a 851 × 315 y en el celular se recortan los lados. Mantén lo importante en el centro." },
      { title: "Publicaciones verticales", text: "Las fotos 4:5 (1080 × 1350) ocupan más espacio en el feed del celular que las horizontales." },
      { title: "Imagen para enlaces", text: "Si compartes una página web, su imagen debe medir 1200 × 630 px para verse completa en la vista previa." },
    ],
    faq: [
      {
        q: "¿Por qué mi portada de Facebook se ve cortada en el celular?",
        a: "En el celular Facebook muestra la portada más alta y recorta los lados. Centra textos y caras para que se vean en ambas versiones.",
      },
      {
        q: "¿Qué tamaño debe tener la imagen de un enlace en Facebook?",
        a: "1200 × 630 px (proporción 1.91:1). Con esa medida la vista previa del enlace se muestra completa y nítida.",
      },
    ],
  },
  x: {
    title: "Tamaño de imágenes para X (Twitter): 1600×900 y 1500×500",
    description:
      "Redimensiona fotos para X (Twitter): imagen de publicación 1600×900, cabecera 1500×500 y foto de perfil 400×400. Gratis, en tu navegador y sin registro.",
    intro: "Crea la imagen de tus publicaciones, la cabecera y la foto de perfil de X (antes Twitter) con las medidas recomendadas.",
    tips: [
      { title: "16:9 se ve completa", text: "Una imagen de 1600 × 900 px aparece entera en la línea de tiempo, sin recortes automáticos." },
      { title: "La cabecera queda tapada", text: "Tu foto de perfil cubre parte de la esquina inferior izquierda de la cabecera. No pongas textos ahí." },
      { title: "Perfil nítido", text: "Sube la foto de perfil a 400 × 400 px: se ve en círculo y X la reduce sin perder calidad." },
    ],
    faq: [
      {
        q: "¿Qué tamaño de imagen usar para una publicación en X (Twitter)?",
        a: "1600 × 900 px, en proporción 16:9. Así la imagen se muestra completa en la línea de tiempo.",
      },
      {
        q: "¿Cuánto mide la cabecera de X (Twitter)?",
        a: "1500 × 500 px (proporción 3:1). Ten en cuenta que la foto de perfil tapa una parte de la esquina inferior izquierda.",
      },
    ],
  },
  linkedin: {
    title: "Tamaño de imágenes para LinkedIn: portada 1584×396",
    description:
      "Redimensiona fotos para LinkedIn: portada de perfil 1584×396, publicación 1200×627, cuadrada 1080×1080 y foto de perfil 400×400. Gratis y privado.",
    intro: "Prepara tu portada, tus publicaciones y tu foto de perfil de LinkedIn con un aspecto profesional y las medidas exactas.",
    tips: [
      { title: "Portada con espacio libre", text: "La foto de perfil tapa la parte izquierda de la portada. Coloca textos o logos hacia la derecha." },
      { title: "Publicaciones cuadradas", text: "Las imágenes 1080 × 1080 ocupan más altura en el feed que las horizontales de 1200 × 627." },
      { title: "Foto de perfil profesional", text: "Encuadra de los hombros hacia arriba y centra la cara: LinkedIn la muestra en círculo." },
    ],
    faq: [
      {
        q: "¿Qué tamaño tiene la portada de perfil de LinkedIn?",
        a: "1584 × 396 px, en proporción 4:1. Deja libre la zona izquierda, que queda detrás de la foto de perfil.",
      },
      {
        q: "¿Qué tamaño de imagen conviene para publicar en LinkedIn?",
        a: "1200 × 627 px para imágenes horizontales o 1080 × 1080 px si quieres que ocupen más espacio en el feed.",
      },
    ],
  },
  whatsapp: {
    title: "Tamaño de foto de perfil y estados de WhatsApp gratis",
    description:
      "Ajusta tu foto de perfil de WhatsApp (500×500, en círculo) y tus estados (1080×1920) con el encuadre perfecto. Gratis y sin subir tus fotos a internet.",
    intro: "Crea una foto de perfil de WhatsApp bien centrada y estados de pantalla completa, sin que se corte lo importante.",
    tips: [
      { title: "Perfil en círculo", text: "WhatsApp recorta la foto de perfil en círculo. Usa la guía circular del editor para centrar tu cara." },
      { title: "Estados a pantalla completa", text: "1080 × 1920 px (9:16) llena la pantalla sin bandas negras." },
      { title: "Menos compresión", text: "WhatsApp comprime las imágenes al enviarlas. Partir de la medida exacta evita que se pierda más calidad." },
    ],
    faq: [
      {
        q: "¿Qué tamaño tiene la foto de perfil de WhatsApp?",
        a: "Se recomienda una imagen cuadrada de al menos 500 × 500 px. WhatsApp la muestra recortada en círculo.",
      },
      {
        q: "¿Qué medida usan los estados de WhatsApp?",
        a: "1080 × 1920 px, en proporción vertical 9:16, igual que las historias de otras redes.",
      },
    ],
  },
};

const HOME_SEO_ES = {
  title: "Redimensionar imágenes para redes sociales gratis y online",
  description:
    "Redimensiona y recorta tus fotos para Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp en un clic. Gratis, sin registro y sin subir tus imágenes.",
};

export const PLATFORM_SEO: Record<Locale, Record<PlatformId, PlatformSeo>> = { es: PLATFORM_SEO_ES, en: PLATFORM_SEO_EN };
export const HOME_SEO: Record<Locale, { title: string; description: string }> = { es: HOME_SEO_ES, en: HOME_SEO_EN };
