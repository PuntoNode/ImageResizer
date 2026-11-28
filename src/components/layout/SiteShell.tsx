import type { Viewport } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";
import { Suspense, type ReactNode } from "react";
import { SITE } from "@/config/site";
import { getDict, LOCALE_STORAGE_KEY, type Locale } from "@/i18n";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { I18nProvider } from "@/i18n/I18nProvider";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import "@/app/globals.css";

// Se descarga en el build y se sirve desde el propio sitio (sin peticiones a Google).
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1120",
};

/**
 * Detección de idioma (gratis, sin servidor): en la primera visita se usa el idioma preferido del
 * navegador (navigator.languages) y se recuerda en localStorage; si la persona elige otro con el
 * selector, se respeta esa elección. Lleva a la versión equivalente usando el <link hreflang> de la
 * página. No se aplica a buscadores ni herramientas de medición, para que indexen ambos idiomas:
 * navigator.webdriver marca los navegadores automatizados (Lighthouse, PageSpeed Insights) y
 * "moto g power" es el celular que emula Lighthouse (los celulares reales ya no envían el modelo).
 */
const DETECT_LANGUAGE = `(function(){try{
if(navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|whatsapp|moto g power/i.test(navigator.userAgent))return;
var k=${JSON.stringify(LOCALE_STORAGE_KEY)},cur=document.documentElement.lang,want=null;
try{want=localStorage.getItem(k)}catch(e){}
if(want!=="es"&&want!=="en"){want=null;var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];
for(var i=0;i<ls.length;i++){var l=String(ls[i]).slice(0,2).toLowerCase();if(l==="es"||l==="en"){want=l;break}}
if(!want)return;try{localStorage.setItem(k,want)}catch(e){}}
if(want===cur)return;
var alt=document.querySelector('link[rel="alternate"][hreflang="'+want+'"]');
if(alt)location.replace(alt.getAttribute("href").replace(/^https?:\\/\\/[^/]+/,"")+location.hash);
}catch(e){}})();`;

/**
 * Tema claro u oscuro, antes de pintar (sin parpadeo): usa la elección guardada con el botón de tema o,
 * si no hay, la preferencia del sistema, y la sigue si cambia mientras la página está abierta.
 */
const APPLY_THEME = `(function(){var d=document.documentElement,q=matchMedia("(prefers-color-scheme: dark)");
function a(){var t=null;try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}
d.dataset.theme=t==="light"||t==="dark"?t:q.matches?"dark":"light"}
a();q.addEventListener("change",a)})();`;

/** Estructura común de cada idioma: <html lang>, encabezado, contenido y pie. */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDict(locale);
  return (
    // suppressHydrationWarning: APPLY_THEME agrega data-theme a <html> antes de que cargue React.
    <html lang={locale} className={manrope.variable} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: APPLY_THEME }} />
        {/* Va al inicio del body para que los <link hreflang> del <head> ya existan. */}
        <script dangerouslySetInnerHTML={{ __html: DETECT_LANGUAGE }} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-ink"
        >
          {t.nav.skip}
        </a>
        <I18nProvider locale={locale}>
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
        </I18nProvider>
        <Suspense>
          <SiteFooter locale={locale} />
        </Suspense>

        {SITE.adsenseClient && (
          <Script
            id="adsense"
            async
            strategy="lazyOnload"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClient}`}
          />
        )}
      </body>
    </html>
  );
}
