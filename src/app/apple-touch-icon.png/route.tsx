import { renderIcon } from "@/lib/og";

export const dynamic = "force-static";

/** Ícono para la pantalla de inicio de iPhone/iPad (180×180, sin transparencia). */
export function GET() {
  return renderIcon(180);
}
