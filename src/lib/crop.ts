/**
 * Geometría de recorte, sin dependencias del DOM. La usan el componente <Cropper>
 * (vista previa con CSS) y el worker (render final), así ambos coinciden al píxel.
 *
 * El encuadre se guarda normalizado: (cx, cy) es el centro del recorte en fracciones
 * de la imagen original (0..1) y `zoom` es 1 cuando la imagen cubre justo el marco.
 */

export interface CropState {
  cx: number;
  cy: number;
  zoom: number;
}

/** "cover" = recortar para llenar; "contain" = ajustar sin recortar (con fondo). */
export type FitMode = "cover" | "contain";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const DEFAULT_CROP: CropState = { cx: 0.5, cy: 0.5, zoom: 1 };
export const MIN_ZOOM = 1;
export const MAX_ZOOM = 5;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Región de la imagen original (en px) que se ve en el marco en modo "cover". */
export function coverRect(imgW: number, imgH: number, outW: number, outH: number, s: CropState): Rect {
  const zoom = clamp(s.zoom, MIN_ZOOM, MAX_ZOOM);
  const scale = Math.max(outW / imgW, outH / imgH) * zoom;
  const w = Math.min(imgW, outW / scale);
  const h = Math.min(imgH, outH / scale);
  const x = clamp(s.cx * imgW - w / 2, 0, imgW - w);
  const y = clamp(s.cy * imgH - h / 2, 0, imgH - h);
  return { x, y, w, h };
}

/** Rectángulo destino (en px de salida) de la imagen completa en modo "contain". */
export function containRect(imgW: number, imgH: number, outW: number, outH: number): Rect {
  const scale = Math.min(outW / imgW, outH / imgH);
  const w = imgW * scale;
  const h = imgH * scale;
  return { x: (outW - w) / 2, y: (outH - h) / 2, w, h };
}

/** Corrige un encuadre para que nunca deje bordes vacíos. */
export function clampCrop(imgW: number, imgH: number, outW: number, outH: number, s: CropState): CropState {
  const r = coverRect(imgW, imgH, outW, outH, s);
  return { cx: (r.x + r.w / 2) / imgW, cy: (r.y + r.h / 2) / imgH, zoom: clamp(s.zoom, MIN_ZOOM, MAX_ZOOM) };
}

/**
 * Desplaza el encuadre. dx/dy son fracciones del tamaño del marco que se movió el
 * puntero (arrastrar a la derecha mueve la imagen a la derecha).
 */
export function panCrop(
  imgW: number, imgH: number, outW: number, outH: number, s: CropState, dx: number, dy: number,
): CropState {
  const r = coverRect(imgW, imgH, outW, outH, s);
  return clampCrop(imgW, imgH, outW, outH, {
    ...s,
    cx: (r.x + r.w / 2 - dx * r.w) / imgW,
    cy: (r.y + r.h / 2 - dy * r.h) / imgH,
  });
}

/** Cambia el zoom manteniendo fijo el punto (fx, fy) del marco (fracciones 0..1). */
export function zoomCrop(
  imgW: number, imgH: number, outW: number, outH: number, s: CropState, zoom: number, fx = 0.5, fy = 0.5,
): CropState {
  const z = clamp(zoom, MIN_ZOOM, MAX_ZOOM);
  const r = coverRect(imgW, imgH, outW, outH, s);
  const px = r.x + fx * r.w;
  const py = r.y + fy * r.h;
  const next = coverRect(imgW, imgH, outW, outH, { ...s, zoom: z });
  return clampCrop(imgW, imgH, outW, outH, {
    zoom: z,
    cx: (px - fx * next.w + next.w / 2) / imgW,
    cy: (py - fy * next.h + next.h / 2) / imgH,
  });
}
