import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { PLATFORMS } from "@/config/formats";
import { Logo } from "@/components/Logo";
import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { OG_IMAGE, SITE } from "@/config/site";
import "./globals.css";

// Se descarga en el build y se sirve desde el propio sitio (sin peticiones a Google).
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Redimensionar imágenes para redes sociales gratis | Instagram, YouTube, TikTok",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Redimensiona y recorta tus fotos para Instagram, YouTube, TikTok, Facebook, X, LinkedIn y WhatsApp en un clic. Gratis, sin registro y sin subir tus imágenes.",
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b1120" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={manrope.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-ink"
        >
          Saltar al contenido
        </a>
        <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
            <Link href="/" aria-label={`${SITE.name}: inicio`} className="rounded-md">
              <Logo name={SITE.name} inverted />
            </Link>
            <nav aria-label="Secciones" className="ml-auto hidden items-center gap-6 text-sm font-medium text-haze md:flex">
              <a href="/#como-funciona" className="hover:text-cloud">Cómo funciona</a>
              <a href="/#medidas" className="hover:text-cloud">Medidas</a>
              <a href="/#preguntas" className="hover:text-cloud">Preguntas</a>
            </nav>
            <a
              href="#herramienta"
              aria-label="Subir imagen"
              className="ml-auto inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-white px-4 text-sm font-bold text-ink hover:bg-cloud md:ml-0"
            >
              Subir<span className="hidden sm:inline">&nbsp;imagen</span>
            </a>
          </div>
        </header>

        <main id="contenido" className="flex-1">
          {children}
        </main>

        <footer className="mt-24 bg-ink text-sm text-haze">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_2fr]">
            <div className="flex flex-col gap-4">
              <Link href="/" aria-label={`${SITE.name}: inicio`} className="self-start rounded-md">
                <Logo name={SITE.name} inverted />
              </Link>
              <p className="max-w-xs leading-relaxed">
                Recorta y adapta tus fotos a cada red social en segundos. Todo ocurre en tu navegador: nada se sube a internet.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <nav aria-labelledby="footer-redes">
                <p id="footer-redes" className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-cloud">Por red social</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {PLATFORMS.map((p) => (
                    <li key={p.id}>
                      <Link href={`/redimensionar/${p.slug}/`} className="inline-flex items-center gap-2 hover:text-cloud">
                        <PlatformIcon id={p.id} className="h-4 w-4" />
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-labelledby="footer-sitio">
                <p id="footer-sitio" className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-cloud">Sitio</p>
                <ul className="grid gap-2">
                  <li><a href="/#medidas" className="hover:text-cloud">Guía de medidas</a></li>
                  <li><a href="/#preguntas" className="hover:text-cloud">Preguntas frecuentes</a></li>
                  <li><Link href="/privacidad/" className="hover:text-cloud">Política de privacidad</Link></li>
                </ul>
              </nav>
            </div>
          </div>
          <div className="border-t border-white/10">
            <p className="mx-auto max-w-6xl px-4 py-5 text-xs">© {new Date().getFullYear()} {SITE.name}. Gratis y sin registro.</p>
          </div>
        </footer>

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
