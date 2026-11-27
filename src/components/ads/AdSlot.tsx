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
  className?: string;
}

/**
 * Espacio publicitario de tamaño fijo. Siempre reserva su altura aunque el anuncio no cargue.
 * Política: no colocarlo junto a botones de subir/descargar ni donde provoque clics accidentales.
 */
export function AdSlot({ slot, height = 280, className = "" }: Props) {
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
    <aside aria-label="Publicidad" className={`mx-auto w-full max-w-3xl ${className}`}>
      <p className="mb-1 text-center text-xs uppercase tracking-wide text-neutral-600 dark:text-neutral-400">Publicidad</p>
      <div className="overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900" style={{ height }}>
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
