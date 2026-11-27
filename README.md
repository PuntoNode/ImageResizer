# Redimensionar imágenes para redes sociales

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
    formats.ts        ← medidas por red social (editar aquí; incluye fecha de verificación)
    site.ts           ← dominio, nombre y AdSense
  lib/
    crop.ts           ← geometría de recorte pura (compartida por vista previa y render)
    zip.ts            ← creador de ZIP mínimo
    download.ts       ← descargas, nombres de archivo, detección de WebP
    image/
      image.worker.ts ← decodifica y genera cada formato con OffscreenCanvas
      engine.ts       ← cliente con promesas del worker
      open.ts         ← validación, HEIC y mensajes de error en español
  components/
    cropper/          ← <Cropper> y <CropEditorDialog> reutilizables
    resizer/          ← herramienta (subida, selector, opciones, tarjetas)
    content/          ← texto SEO, tabla de medidas y FAQ (FAQPage)
    ads/AdSlot.tsx    ← espacio publicitario de altura fija
    ToolPage.tsx      ← plantilla de página (home y /redimensionar/[plataforma]/)
  app/                ← rutas, sitemap.ts, robots.ts, ads.txt, imagen OG
```

### Marca (logo, colores y tipografía)

- `brand/`: logos en SVG (texto convertido a trazos) y `marca.html` con la hoja de marca.
- Colores: tokens en `src/app/globals.css` (`@theme`), por ejemplo `bg-brand`, `text-ink` o `dark:bg-night`.
  No uses las paletas por defecto de Tailwind (`blue-*`, `neutral-*`).
- Tipografía: Manrope (`next/font`, alojada en el propio sitio). Para la imagen OG se usan los
  archivos de `src/assets/fonts/` (licencia OFL).
- El logo del encabezado está en `src/components/Logo.tsx` y toma el nombre de `SITE.name`.

### Actualizar medidas

Edita `src/config/formats.ts`, cambia el comentario con la fecha de verificación y vuelve a
compilar. La tabla, las preguntas frecuentes y las páginas por plataforma se actualizan solas.

### Agregar una página por plataforma

Las páginas `/redimensionar/[plataforma]/` se generan a partir de `PLATFORMS` en `formats.ts`.
Agrega la plataforma y sus formatos y se creará la página, su entrada en el sitemap y los enlaces.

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
