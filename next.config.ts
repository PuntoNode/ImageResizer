import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio 100 % estático: `npm run build` genera la carpeta `out/`.
  output: "export",
  // /redimensionar/instagram/ -> out/redimensionar/instagram/index.html
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // Hay un layout raíz por idioma (app/(es) y app/en), así que el 404 se define una sola vez en app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
