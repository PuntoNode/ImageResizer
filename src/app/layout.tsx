import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import { PLATFORMS } from "@/config/formats";
import { OG_IMAGE, SITE } from "@/config/site";
import "./globals.css";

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
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-neutral-900"
        >
          Saltar al contenido
        </a>
        <header className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto flex max-w-6xl items-center px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <svg className="h-7 w-7 text-blue-700 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 2v14a2 2 0 0 0 2 2h14" />
                <path d="M18 22V8a2 2 0 0 0-2-2H2" />
              </svg>
              {SITE.name}
            </Link>
          </div>
        </header>

        <main id="contenido" className="flex-1">
          {children}
        </main>

        <footer className="mt-16 border-t border-neutral-200 bg-white text-sm dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8">
            <nav aria-label="Herramientas por red social">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {PLATFORMS.map((p) => (
                  <li key={p.id}>
                    <Link href={`/redimensionar/${p.slug}/`} className="underline-offset-2 hover:underline">
                      Imágenes para {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-neutral-600 dark:text-neutral-400">
              Tus imágenes se procesan en tu dispositivo y nunca se suben a internet.{" "}
              <Link href="/privacidad/" className="underline underline-offset-2">
                Política de privacidad
              </Link>
            </p>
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
