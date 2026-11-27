/**
 * Web Worker: guarda la imagen decodificada y genera cada formato con OffscreenCanvas,
 * fuera del hilo principal para que la página nunca se congele.
 */
import { DEFAULT_CROP, containRect, coverRect } from "@/lib/crop";
import type { LoadedImage, RenderJob, WorkerRequest, WorkerResponse } from "./types";

type Source = ImageBitmap | OffscreenCanvas;
type Ctx = OffscreenCanvasRenderingContext2D;

/** Límite de píxeles de trabajo (Safari en iPhone no admite lienzos mayores a ~16,7 MP). */
const MAX_PIXELS = 16_000_000;
const PREVIEW_SIDE = 1280;

const scope = self as unknown as {
  onmessage: ((e: MessageEvent<WorkerRequest>) => void) | null;
  postMessage(msg: WorkerResponse): void;
};

let source: Source | null = null;

function context(c: OffscreenCanvas): Ctx {
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("no-canvas");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  return ctx;
}

/**
 * drawImage con reducción por pasos (mitad en mitad) para evitar el efecto "dientes de sierra"
 * al reducir mucho, sobre todo en Safari y Firefox.
 */
function drawScaled(
  ctx: Ctx, src: Source, sx: number, sy: number, sw: number, sh: number,
  dx: number, dy: number, dw: number, dh: number,
) {
  let cur: Source = src;
  while (sw > dw * 2 && sh > dh * 2) {
    const nw = Math.max(1, Math.round(sw / 2));
    const nh = Math.max(1, Math.round(sh / 2));
    const step = new OffscreenCanvas(nw, nh);
    context(step).drawImage(cur, sx, sy, sw, sh, 0, 0, nw, nh);
    cur = step;
    sx = 0;
    sy = 0;
    sw = nw;
    sh = nh;
  }
  ctx.drawImage(cur, sx, sy, sw, sh, dx, dy, dw, dh);
}

async function adopt(bitmap: ImageBitmap, alpha: boolean): Promise<LoadedImage> {
  if (source && "close" in source) source.close();
  source = null;

  let w = bitmap.width;
  let h = bitmap.height;
  if (!w || !h) throw new Error("decode");

  if (w * h > MAX_PIXELS) {
    const k = Math.sqrt(MAX_PIXELS / (w * h));
    const nw = Math.floor(w * k);
    const nh = Math.floor(h * k);
    const c = new OffscreenCanvas(nw, nh);
    drawScaled(context(c), bitmap, 0, 0, w, h, 0, 0, nw, nh);
    bitmap.close();
    source = c;
    w = nw;
    h = nh;
  } else {
    source = bitmap;
  }

  const k = Math.min(1, PREVIEW_SIDE / Math.max(w, h));
  const pw = Math.max(1, Math.round(w * k));
  const ph = Math.max(1, Math.round(h * k));
  const pc = new OffscreenCanvas(pw, ph);
  drawScaled(context(pc), source, 0, 0, w, h, 0, 0, pw, ph);
  // Con transparencia: WebP (o PNG si el navegador no codifica WebP). Sin ella: JPEG, más ligero.
  const preview = await pc.convertToBlob(alpha ? { type: "image/webp", quality: 0.85 } : { type: "image/jpeg", quality: 0.85 });

  return { width: w, height: h, preview };
}

function drawBlurBackground(ctx: Ctx, src: Source, srcW: number, srcH: number, W: number, H: number) {
  // Desenfoque barato y idéntico en todos los navegadores: reducir mucho y volver a ampliar en dos pasos.
  const sw = Math.max(4, Math.round(W / 40));
  const sh = Math.max(4, Math.round(H / 40));
  const small = new OffscreenCanvas(sw, sh);
  const r = coverRect(srcW, srcH, sw, sh, DEFAULT_CROP);
  drawScaled(context(small), src, r.x, r.y, r.w, r.h, 0, 0, sw, sh);
  const mid = new OffscreenCanvas(Math.max(8, Math.round(W / 8)), Math.max(8, Math.round(H / 8)));
  context(mid).drawImage(small, 0, 0, mid.width, mid.height);
  ctx.drawImage(mid, 0, 0, W, H);
  ctx.fillStyle = "rgba(0,0,0,0.12)";
  ctx.fillRect(0, 0, W, H);
}

async function render(job: RenderJob): Promise<Blob> {
  if (!source) throw new Error("no-image");
  const srcW = source.width;
  const srcH = source.height;
  const { width: W, height: H } = job;
  const canvas = new OffscreenCanvas(W, H);
  const ctx = context(canvas);

  if (job.mode === "cover") {
    if (job.mime === "image/jpeg") {
      ctx.fillStyle = "#ffffff"; // JPEG no tiene transparencia
      ctx.fillRect(0, 0, W, H);
    }
    const r = coverRect(srcW, srcH, W, H, job.crop);
    drawScaled(ctx, source, r.x, r.y, r.w, r.h, 0, 0, W, H);
  } else {
    if (job.background.kind === "blur") {
      drawBlurBackground(ctx, source, srcW, srcH, W, H);
    } else {
      ctx.fillStyle = job.background.color;
      ctx.fillRect(0, 0, W, H);
    }
    const d = containRect(srcW, srcH, W, H);
    drawScaled(ctx, source, 0, 0, srcW, srcH, d.x, d.y, d.w, d.h);
  }

  return canvas.convertToBlob({ type: job.mime, quality: job.quality });
}

scope.onmessage = async (e) => {
  const msg = e.data;
  try {
    if (msg.type === "load") {
      const bitmap = await createImageBitmap(msg.file);
      scope.postMessage({ id: msg.id, ok: true, image: await adopt(bitmap, msg.alpha) });
    } else if (msg.type === "loadBitmap") {
      scope.postMessage({ id: msg.id, ok: true, image: await adopt(msg.bitmap, msg.alpha) });
    } else if (msg.type === "render") {
      scope.postMessage({ id: msg.id, ok: true, blob: await render(msg.job) });
    }
  } catch (err) {
    scope.postMessage({ id: msg.id, ok: false, error: err instanceof Error ? err.message : String(err) });
  }
};
