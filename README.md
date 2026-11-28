# Redimensionador: redimensionar imágenes para redes sociales

Herramienta web gratuita (en español) que recorta y escala una foto a todos los formatos de
Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp. **Todo ocurre en el navegador**: las
imágenes nunca se suben a un servidor.

- Next.js (App Router) + TypeScript, exportación estática (`output: "export"`).
- Tailwind CSS v4. Dependencias de ejecución: `next`, `react`, `react-dom` y `heic-to` (solo se
  descarga al abrir una foto HEIC que el navegador no sepa leer).
- Procesamiento en un Web Worker con `OffscreenCanvas`; ZIP generado en el navegador sin librerías.

## Desarrollo local

Requisitos: Node.js 20.9 o superior.

```bash
npm install
cp .env.example .env.local   # opcional: dominio y AdSense
npm run dev                  # http://localhost:3000
```

Otros comandos:

| Comando          | Qué hace                                              |
| ---------------- | ----------------------------------------------------- |
| `npm run build`  | Genera el sitio estático en `out/`                    |
| `npm start`      | Sirve `out/` localmente (`npx serve out`)             |
| `npm run lint`   | Comprueba los tipos de TypeScript                     |

## Variables de entorno

Se leen **en el momento del build** (quedan fijas en los archivos estáticos):

| Variable                          | Uso                                                            |
| --------------------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | Dominio público, sin barra final. Canonical, OG, sitemap, robots |
| `NEXT_PUBLIC_ADSENSE_CLIENT`      | `ca-pub-XXXXXXXXXXXXXXXX`. Vacío = sin anuncios                 |
| `NEXT_PUBLIC_AD_SLOT_BELOW_TOOL`  | ID del bloque de anuncio debajo de la herramienta              |
| `NEXT_PUBLIC_AD_SLOT_IN_CONTENT`  | ID del bloque dentro del texto explicativo                     |

Con `NEXT_PUBLIC_ADSENSE_CLIENT` definido también se genera `/ads.txt` automáticamente.

## Despliegue en Cloudflare (plan gratuito)

El sitio es solo archivos estáticos (`out/`), así que no usa funciones ni workers de servidor.
Ningún archivo supera 25 MiB (el más grande es el decodificador HEIC, ~3 MB).

### Opción A: Workers con Static Assets (recomendada por Cloudflare)

`wrangler.jsonc` ya está configurado para servir `out/`.

```bash
npm run build
npx wrangler login
npx wrangler deploy
```

Para builds automáticos desde un repositorio: en el panel de Cloudflare → *Workers & Pages* →
*Create* → *Import a repository*, con comando de build `npm run build` y comando de despliegue
`npx wrangler deploy`. Define las variables `NEXT_PUBLIC_*` en *Settings → Build → Variables*.

### Opción B: Cloudflare Pages

Panel → *Workers & Pages* → *Create* → *Pages* → conecta el repositorio:

- Framework preset: *None* (o *Next.js (Static HTML Export)*)
- Build command: `npm run build`
- Build output directory: `out`
- Variables de entorno: las `NEXT_PUBLIC_*` de arriba (y `NODE_VERSION=22` si hace falta)

O subida directa: `npm run build && npx wrangler pages deploy out`.

`public/_headers` define caché larga para `/_next/static/*`. **No agregues encabezados
COOP/COEP** (`Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy`): bloquean AdSense.

## Estructura

```
src/
  config/
    formats.ts        ← medidas por red social, con nombres en es/en (incluye fecha de verificación)
    seo.ts / seo.en.ts← títulos, descripciones, consejos y preguntas de cada red, por idioma
    site.ts           ← dominio y AdSense
  i18n/
    config.ts         ← idiomas, rutas de cada idioma y hreflang
    es.ts / en.ts     ← todos los textos de la interfaz (en.ts debe tener las mismas claves)
    I18nProvider.tsx  ← da el idioma a los componentes de cliente
  lib/
    crop.ts           ← geometría de recorte pura (compartida por vista previa y render)
    zip.ts            ← creador de ZIP mínimo
    filenames.ts      ← nombres de los archivos descargados
    download.ts       ← descargas y detección de WebP
    metadata.ts       ← metadatos por página (canonical, hreflang, Open Graph)
    image/
      image.worker.ts ← decodifica y genera cada formato con OffscreenCanvas
      engine.ts       ← cliente con promesas del worker
      open.ts         ← validación, HEIC y códigos de error (el texto está en i18n)
  components/
    cropper/          ← <Cropper> y <CropEditorDialog> reutilizables
    resizer/          ← herramienta (subida, selector, opciones, tarjetas)
    content/          ← texto SEO, tabla de medidas y FAQ (FAQPage)
    ads/AdSlot.tsx    ← espacio publicitario de altura fija
    layout/           ← SiteShell (html por idioma + detección), encabezado y pie
    ToolPage.tsx      ← plantilla de página (inicio y páginas por red, en ambos idiomas)
  app/
    (es)/             ← páginas en español: /, /redimensionar/[plataforma]/, /privacidad/
    en/               ← páginas en inglés: /en/, /en/resize/[platform]/, /en/privacy/
    global-not-found.tsx ← 404 bilingüe
    sitemap.ts, robots.ts, manifest.ts, ads.txt, og*.png, logo.png, apple-touch-icon.png
```

### Marca (logo, colores y tipografía)

- `brand/`: logos en SVG (texto convertido a trazos) y `marca.html` con la hoja de marca.
- Colores: tokens en `src/app/globals.css` (`@theme`), por ejemplo `bg-brand`, `text-ink` o `dark:bg-night`.
  No uses las paletas por defecto de Tailwind (`blue-*`, `neutral-*`).
- Tipografía: Manrope (`next/font`, alojada en el propio sitio). Para la imagen OG se usan los
  archivos de `src/assets/fonts/` (licencia OFL).
- El logo del encabezado está en `src/components/Logo.tsx` y toma el nombre de `t.meta.siteName` (src/i18n).

### Idiomas (español e inglés)

- Español en la raíz (`/`) e inglés en `/en/`. Cada página tiene su equivalente, enlazado con
  `hreflang` en el `<head>` y en el sitemap, y su propio `<html lang>`.
- **Detección automática, gratis y sin servidor:** en la primera visita, un pequeño script lee el idioma
  preferido del navegador (`navigator.languages`) y, si es inglés o español, lleva a esa versión y lo
  recuerda en `localStorage`. El selector ES/EN del encabezado cambia de idioma y guarda la elección.
  No se aplica a buscadores ni a herramientas de medición, para que indexen los dos idiomas.
- Para cambiar un texto, edita `src/i18n/es.ts` y `src/i18n/en.ts`. Si falta una clave en inglés,
  el build falla.

### Nombres de los archivos descargados

Patrón (en `src/lib/filenames.ts`), con las palabras en el idioma de la página:

```
{foto}_{red}-{formato}_{ancho}x{alto}[_sin-recortar].{ext}
atardecer_instagram-historia-reel_1080x1920.jpg
sunset_youtube-thumbnail_1280x720_uncropped.png
```

- Solo minúsculas, números, `-` y `_` (sin acentos ni espacios): funciona en cualquier sistema y web.
- Una imagen pegada sin nombre se llama `imagen-2026-11-27-1530` para no pisar descargas anteriores.
- El ZIP se llama `{foto}_redes-sociales_{fecha}.zip` y, si hay varias redes, ordena cada una en su carpeta.
- El nombre corto de cada formato es el campo `file` en `formats.ts`.

### Actualizar medidas

Edita `src/config/formats.ts`, cambia el comentario con la fecha de verificación y vuelve a
compilar. La tabla, las preguntas frecuentes y las páginas por plataforma se actualizan solas.

### Agregar una página por plataforma

Las páginas `/redimensionar/[plataforma]/` y `/en/resize/[platform]/` se generan a partir de
`PLATFORMS` en `formats.ts`. Agrega la plataforma, sus formatos y sus textos en `seo.ts` y
`seo.en.ts`, y se crearán las dos páginas, sus entradas en el sitemap y los enlaces.

### Reutilizar el recortador (p. ej. fotos para documentos)

```tsx
import { Cropper } from "@/components/cropper/Cropper";
import { CropEditorDialog } from "@/components/cropper/CropEditorDialog";
import { DEFAULT_CROP, coverRect } from "@/lib/crop";

<Cropper
  src={url} imageWidth={w} imageHeight={h}
  outputWidth={413} outputHeight={531}         // 35×45 mm a 300 ppp
  value={crop} onChange={setCrop}
  overlay={<SiluetaDeRostro />}                 // guía propia superpuesta
  alt="Foto para documento"
/>
```

`coverRect()` devuelve el rectángulo exacto de la imagen original a recortar, el mismo que usa el
worker, para que la vista previa y el resultado coincidan.

## Compatibilidad

Chrome/Edge, Firefox y Safari (iPhone y Mac) recientes (requiere `OffscreenCanvas` en workers:
Safari 16.4+). Safari no puede crear WebP; la opción se desactiva automáticamente. Las imágenes
de más de ~16 MP se reducen a 16 MP al abrirlas (límite de lienzo de Safari en iPhone), que sigue
siendo mucho más que cualquier formato de salida.
