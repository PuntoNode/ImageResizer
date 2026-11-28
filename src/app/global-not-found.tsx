import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { LogoMark } from "@/components/Logo";
import { getDict, paths } from "@/i18n";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "404 · Página no encontrada / Page not found",
  robots: { index: false },
};

/** 404 para cualquier ruta inexistente. Es bilingüe porque no sabemos de qué idioma viene la persona. */
export default function GlobalNotFound() {
  const es = getDict("es").notFound;
  const en = getDict("en").notFound;
  return (
    <html lang="es" className={manrope.variable}>
      <body className="flex min-h-dvh items-center justify-center bg-ink px-4 text-cloud">
        <main className="flex max-w-lg flex-col items-center gap-6 text-center">
          <LogoMark inverted className="h-12 w-12" />
          <p className="font-mono text-sm font-bold text-accent">404</p>
          <div>
            <h1 className="text-3xl font-extrabold">{es.title}</h1>
            <p className="mt-2 text-haze">{es.text}</p>
          </div>
          <div lang="en">
            <p className="text-xl font-bold">{en.title}</p>
            <p className="mt-1 text-haze">{en.text}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={paths.home("es")} className="rounded-xl bg-white px-5 py-3 font-bold text-ink hover:bg-cloud">
              {es.cta}
            </a>
            <a href={paths.home("en")} lang="en" className="rounded-xl px-5 py-3 font-bold text-cloud ring-1 ring-white/20 hover:bg-white/10">
              {en.cta}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
