import type { Locale } from "@/i18n/config";

/** Descarga un Blob con el nombre indicado (funciona también en Safari de iPhone). */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** "412 KB" / "1,2 MB" (es) / "1.2 MB" (en). */
export function formatBytes(bytes: number, locale: Locale): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  const mb = (bytes / 1024 / 1024).toFixed(1);
  return `${locale === "es" ? mb.replace(".", ",") : mb} MB`;
}

/** ¿El navegador puede codificar WebP? (Safari no puede: devuelve PNG.) */
export function canEncodeWebP(): boolean {
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    return c.toDataURL("image/webp").startsWith("data:image/webp");
  } catch {
    return false;
  }
}
