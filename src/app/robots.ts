import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

export const dynamic = "force-static";

/**
 * Todo el sitio es público (incluidos /_next/, que Google necesita para ver la página como el usuario).
 * El sitemap lista ambos idiomas con sus equivalencias hreflang.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
