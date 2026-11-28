import { PLATFORMS } from "@/config/formats";
import { renderOg } from "@/lib/og";

export const dynamic = "force-static";

/** Share image for the English home page (/en/). Generated once at build time as /og-en.png. */
export function GET() {
  return renderOg({
    line1: "Resize images",
    line2: "for social media",
    subtitle: "Free · One click · Your photos never leave your device",
    chips: PLATFORMS.map((p) => (p.id === "x" ? "X" : p.name)),
  });
}
