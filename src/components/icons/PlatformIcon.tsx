import { getPlatform, type PlatformId } from "@/config/formats";
import { BRAND_PATHS } from "./brandPaths";

/** Redes cuyo logo es negro: se dibujan con el color del texto para que se vean en ambos temas. */
export const MONO_PLATFORMS: PlatformId[] = ["tiktok", "x"];

interface Props {
  id: PlatformId;
  className?: string;
  /** Pinta el ícono con el color de la red (salvo las monocromas, que usan el color del texto). */
  colored?: boolean;
}

/** Ícono de cada red social (relleno con `currentColor`). */
export function PlatformIcon({ id, className = "h-5 w-5", colored = false }: Props) {
  const style = colored && !MONO_PLATFORMS.includes(id) ? { color: getPlatform(id).color } : undefined;
  if (id === "linkedin") {
    // LinkedIn pidió retirar su logo de Simple Icons: usamos un maletín genérico.
    return (
      <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="7" width="18" height="13" rx="2.5" />
        <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" />
      </svg>
    );
  }
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={BRAND_PATHS[id]} />
    </svg>
  );
}
