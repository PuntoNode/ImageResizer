import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio 100 % estático: `npm run build` genera la carpeta `out/`.
  output: "export",
  // /redimensionar/instagram/ -> out/redimensionar/instagram/index.html
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
