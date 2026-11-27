import type { ImageEngine } from "./engine";
import type { LoadedImage } from "./types";

/** Error con mensaje listo para mostrar al usuario. */
export class UserError extends Error {}

export const MESSAGES = {
  unsupported: "Ese archivo no es una imagen compatible. Usa una foto JPG, PNG, WebP o HEIC.",
  tooBig: "La imagen pesa demasiado (máximo 60 MB). Prueba con una versión más liviana.",
  decode: "No pudimos abrir la imagen. Puede estar dañada; intenta con otra.",
  heic: "No pudimos convertir la foto HEIC. Prueba exportarla como JPG desde tu teléfono.",
  render: "Algo falló al crear las imágenes. Intenta de nuevo o elige menos formatos.",
  oldBrowser:
    "Tu navegador es demasiado antiguo para esta herramienta. Actualízalo o usa Chrome, Safari o Firefox recientes.",
  noClipboardImage: "No encontramos ninguna imagen en el portapapeles. Copia una imagen e intenta de nuevo.",
  clipboardDenied: "No pudimos leer el portapapeles. Pega la imagen con Ctrl+V (o mantén pulsado y elige Pegar).",
} as const;

const MAX_BYTES = 60 * 1024 * 1024;
const OK_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
const OK_EXT = /\.(jpe?g|png|webp|heic|heif)$/i;

/** Lee la "marca" del contenedor ISO-BMFF (bytes 8-12) para reconocer HEIC aunque no tenga tipo MIME. */
async function hasHeicSignature(file: Blob): Promise<boolean> {
  const head = new Uint8Array(await file.slice(4, 12).arrayBuffer());
  const text = String.fromCharCode(...head);
  return text.startsWith("ftyp") && /^(heic|heix|hevc|hevx|heim|heis|mif1|msf1)/.test(text.slice(4));
}

export function isAcceptedFile(file: File): boolean {
  return OK_TYPES.includes(file.type) || OK_EXT.test(file.name);
}

/**
 * Abre cualquier imagen admitida. Intenta primero el decodificador nativo del navegador
 * (Safari abre HEIC directamente) y, si falla y es HEIC, usa `heic-to` (WebAssembly,
 * cargado solo cuando hace falta).
 */
export async function openImage(engine: ImageEngine, file: File): Promise<LoadedImage> {
  if (!isAcceptedFile(file)) throw new UserError(MESSAGES.unsupported);
  if (file.size > MAX_BYTES) throw new UserError(MESSAGES.tooBig);

  const alpha = file.type === "image/png" || file.type === "image/webp" || /\.(png|webp)$/i.test(file.name);
  const heic = /hei[cf]/i.test(file.type) || /\.hei[cf]$/i.test(file.name) || (await hasHeicSignature(file));

  try {
    return await engine.load(file, alpha);
  } catch {
    if (!heic) throw new UserError(MESSAGES.decode);
  }

  try {
    const { heicTo } = await import("heic-to");
    const bitmap = await heicTo({ blob: file, type: "bitmap" });
    return await engine.loadBitmap(bitmap, false);
  } catch {
    throw new UserError(MESSAGES.heic);
  }
}
