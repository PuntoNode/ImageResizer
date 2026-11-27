import { SITE } from "@/config/site";

export const dynamic = "force-static";

/** Genera /ads.txt a partir de NEXT_PUBLIC_ADSENSE_CLIENT (requerido por AdSense). */
export function GET() {
  const pub = SITE.adsenseClient.replace(/^ca-/, "");
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : "# Configura NEXT_PUBLIC_ADSENSE_CLIENT para generar este archivo.\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
