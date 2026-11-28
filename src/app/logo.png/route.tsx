import { renderIcon } from "@/lib/og";

export const dynamic = "force-static";

/** Logo en PNG (512×512) para datos estructurados y el manifest. */
export function GET() {
  return renderIcon(512);
}
