"use client";

import { useEffect, useRef } from "react";
import { SITE } from "@/config/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface Props {
  /** data-ad-slot del bloque en AdSense. */
  slot: string;
  /** Altura reservada fija (px) para evitar saltos de diseño (CLS). */
  height?: number;
  /** Rótulo visible ("Publicidad" / "Advertisement"). */
  label: string;
  className?: string;
}

/**
 * Espacio publicitario de tamaño fijo. Siempre reserva su altura aunque el anuncio no cargue.
 * Política: no colocarlo junto a botones de subir/descargar ni donde provoque clics accidentales.
 */
export function AdSlot({ slot, height = 280, label, className = "" }: Props) {
  const pushed = useRef(false);
  const enabled = Boolean(SITE.adsenseClient && slot);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* bloqueador de anuncios u otro error: el espacio queda vacío */
    }
  }, [enabled]);

  return (
    <aside aria-label={label} className={`mx-auto w-full max-w-3xl ${className}`}>
      <p className="mb-1 text-center text-xs uppercase tracking-wide text-steel dark:text-haze">{label}</p>
      <div className="overflow-hidden rounded-lg bg-fog dark:bg-night" style={{ height }}>
        {enabled ? (
          <ins
            className="adsbygoogle"
            style={{ display: "block", width: "100%", height }}
            data-ad-client={SITE.adsenseClient}
            data-ad-slot={slot}
            data-full-width-responsive="false"
          />
        ) : null}
      </div>
    </aside>
  );
}
