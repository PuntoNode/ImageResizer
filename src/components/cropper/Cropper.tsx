"use client";

import { useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import {
  DEFAULT_CROP,
  containRect,
  coverRect,
  panCrop,
  zoomCrop,
  type CropState,
  type FitMode,
} from "@/lib/crop";

export interface CropperBackground {
  kind: "color" | "blur";
  color: string;
}

export interface CropperProps {
  /** URL de la imagen a mostrar (puede ser una versión reducida: el encuadre es proporcional). */
  src: string;
  /** Tamaño de la imagen original (o de trabajo). */
  imageWidth: number;
  imageHeight: number;
  /** Tamaño final del recorte; define la proporción del marco. */
  outputWidth: number;
  outputHeight: number;
  value: CropState;
  /** Sin `onChange` el componente es solo de vista previa. */
  onChange?: (next: CropState) => void;
  mode?: FitMode;
  background?: CropperBackground;
  /** Guía superpuesta: círculo (fotos de perfil), tercios o ninguna. */
  guide?: "none" | "circle" | "thirds";
  /** Contenido extra superpuesto (p. ej. silueta para fotos de documento). */
  overlay?: ReactNode;
  alt: string;
  /** Texto accesible del área interactiva. */
  label?: string;
  /** Descripción del rol para lectores de pantalla (por defecto "área de recorte"). */
  roleDescription?: string;
  className?: string;
  style?: CSSProperties;
}

const pct = (n: number) => `${n * 100}%`;
const KEY_STEP = 0.02;
const ZOOM_STEP = 1.1;

/**
 * Marco de recorte con arrastre (ratón y táctil), pellizco/rueda para zoom y teclado.
 * La vista previa se dibuja con CSS a partir de la misma geometría que usa el render final.
 */
export function Cropper({
  src,
  imageWidth: iw,
  imageHeight: ih,
  outputWidth: ow,
  outputHeight: oh,
  value,
  onChange,
  mode = "cover",
  background = { kind: "color", color: "#ffffff" },
  guide = "none",
  overlay,
  alt,
  label,
  roleDescription = "área de recorte",
  className = "",
  style,
}: CropperProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const interactive = Boolean(onChange) && mode === "cover";

  // Referencias al último valor para los manejadores de eventos nativos.
  const latest = useRef({ value, onChange, iw, ih, ow, oh });
  latest.current = { value, onChange, iw, ih, ow, oh };
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; zoom: number } | null>(null);

  const emit = (next: CropState) => {
    latest.current.value = next;
    latest.current.onChange?.(next);
  };

  // Rueda del ratón: listener no pasivo para poder evitar el desplazamiento de la página.
  useEffect(() => {
    const el = frameRef.current;
    if (!el || !interactive) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { value: v, iw, ih, ow, oh } = latest.current;
      const r = el.getBoundingClientRect();
      const factor = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.002));
      emit(zoomCrop(iw, ih, ow, oh, v, v.zoom * factor, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [interactive]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), zoom: latest.current.value.zoom };
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    const { value: v, iw, ih, ow, oh } = latest.current;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size >= 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const fx = ((a.x + b.x) / 2 - r.left) / r.width;
      const fy = ((a.y + b.y) / 2 - r.top) / r.height;
      emit(zoomCrop(iw, ih, ow, oh, v, (pinch.current.zoom * dist) / pinch.current.dist, fx, fy));
    } else {
      emit(panCrop(iw, ih, ow, oh, v, (e.clientX - prev.x) / r.width, (e.clientY - prev.y) / r.height));
    }
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const { value: v, iw, ih, ow, oh } = latest.current;
    const step = e.shiftKey ? KEY_STEP * 5 : KEY_STEP;
    let next: CropState | null = null;
    switch (e.key) {
      case "ArrowLeft": next = panCrop(iw, ih, ow, oh, v, step, 0); break;
      case "ArrowRight": next = panCrop(iw, ih, ow, oh, v, -step, 0); break;
      case "ArrowUp": next = panCrop(iw, ih, ow, oh, v, 0, step); break;
      case "ArrowDown": next = panCrop(iw, ih, ow, oh, v, 0, -step); break;
      case "+": case "=": next = zoomCrop(iw, ih, ow, oh, v, v.zoom * ZOOM_STEP); break;
      case "-": case "_": next = zoomCrop(iw, ih, ow, oh, v, v.zoom / ZOOM_STEP); break;
      case "0": next = DEFAULT_CROP; break;
    }
    if (next) {
      e.preventDefault();
      emit(next);
    }
  };

  let imgStyle: CSSProperties;
  if (mode === "cover") {
    const r = coverRect(iw, ih, ow, oh, value);
    imgStyle = { width: pct(iw / r.w), height: pct(ih / r.h), left: pct(-r.x / r.w), top: pct(-r.y / r.h) };
  } else {
    const d = containRect(iw, ih, ow, oh);
    imgStyle = { width: pct(d.w / ow), height: pct(d.h / oh), left: pct(d.x / ow), top: pct(d.y / oh) };
  }

  return (
    <div
      ref={frameRef}
      className={`relative overflow-hidden select-none bg-line dark:bg-night-2 ${
        interactive
          ? "cursor-grab touch-none active:cursor-grabbing focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-brand-light"
          : ""
      } ${className}`}
      style={{ aspectRatio: `${ow} / ${oh}`, ...style }}
      {...(interactive
        ? {
            tabIndex: 0,
            role: "group",
            "aria-roledescription": roleDescription,
            "aria-label":
              label ?? "Encuadre. Arrastra o usa las flechas para mover; rueda, pellizco o teclas + y - para el zoom; 0 para centrar.",
            onPointerDown,
            onPointerMove,
            onPointerUp,
            onPointerCancel: onPointerUp,
            onKeyDown,
          }
        : {})}
    >
      {mode === "contain" &&
        (background.kind === "blur" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            aria-hidden
            draggable={false}
            className="absolute inset-0 h-full w-full scale-125 object-cover blur-lg brightness-90"
          />
        ) : (
          <div className="absolute inset-0" style={{ background: background.color }} />
        ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        decoding="async"
        className="pointer-events-none absolute max-w-none"
        style={imgStyle}
      />
      {guide === "circle" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
      )}
      {guide === "thirds" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,transparent_33.2%,rgba(255,255,255,.6)_33.3%,transparent_33.5%,transparent_66.5%,rgba(255,255,255,.6)_66.6%,transparent_66.8%),linear-gradient(to_bottom,transparent_33.2%,rgba(255,255,255,.6)_33.3%,transparent_33.5%,transparent_66.5%,rgba(255,255,255,.6)_66.6%,transparent_66.8%)]"
        />
      )}
      {overlay}
    </div>
  );
}
