"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { Spinner, buttonPrimary, buttonSecondary } from "@/components/ui";
import { MESSAGES } from "@/lib/image/open";

interface Props {
  onFile: (file: File) => void;
  onError: (message: string) => void;
  busy: boolean;
  /** Versión compacta (barra de archivo) cuando ya hay una imagen cargada. */
  compact?: boolean;
  fileName?: string;
  previewUrl?: string;
  dimensions?: string;
}

const ACCEPT = "image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif";
const TYPES = ["JPG", "PNG", "WebP", "HEIC"];

/** Zona para elegir, arrastrar o pegar una imagen. */
export function UploadZone({ onFile, onError, busy, compact, fileName, previewUrl, dimensions }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [canReadClipboard, setCanReadClipboard] = useState(false);

  useEffect(() => {
    setCanReadClipboard(typeof navigator !== "undefined" && !!navigator.clipboard && "read" in navigator.clipboard);
  }, []);

  const pick = () => input.current?.click();

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onFile(file);
  };

  const pasteFromClipboard = async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const type = item.types.find((t) => t.startsWith("image/"));
        if (type) {
          const blob = await item.getType(type);
          onFile(new File([blob], `imagen-pegada.${type.split("/")[1] || "png"}`, { type }));
          return;
        }
      }
      onError(MESSAGES.noClipboardImage);
    } catch {
      onError(MESSAGES.clipboardDenied);
    }
  };

  const fileInput = (
    <input
      ref={input}
      type="file"
      accept={ACCEPT}
      className="sr-only"
      tabIndex={-1}
      aria-hidden
      onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) onFile(f);
        e.target.value = "";
      }}
    />
  );

  if (compact) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5 dark:border-line-dark dark:bg-night">
        {previewUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover ring-1 ring-line dark:ring-line-dark" />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold" title={fileName}>{fileName}</p>
          {dimensions && <p className="font-mono text-xs text-steel dark:text-haze">{dimensions}</p>}
        </div>
        <button type="button" className={`${buttonSecondary} min-h-10 px-3 text-sm`} onClick={pick} disabled={busy}>
          Cambiar
        </button>
        {fileInput}
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`relative flex flex-col items-center gap-5 overflow-hidden rounded-2xl px-4 py-12 text-center transition-colors sm:py-16 ${
        dragging ? "bg-brand-tint dark:bg-brand-shade" : "bg-fog dark:bg-night-2"
      }`}
    >
      <div aria-hidden className="crop-corners absolute inset-3 text-brand/50 [--l:28px] dark:text-brand-light/50" />

      {busy ? (
        <div role="status" className="flex flex-col items-center gap-3 py-8">
          <Spinner className="h-9 w-9 text-brand dark:text-brand-light" />
          <p className="font-bold">Preparando tu imagen…</p>
          <p className="text-sm text-steel dark:text-haze">Todo ocurre en tu dispositivo.</p>
        </div>
      ) : (
        <>
          <div aria-hidden className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-line dark:bg-night dark:ring-line-dark">
            <svg className="h-8 w-8 text-brand dark:text-brand-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 16V4m0 0-4 4m4-4 4 4" />
              <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
            </svg>
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-[3px] bg-accent" />
          </div>
          <div>
            <p className="text-2xl font-extrabold tracking-tight">{dragging ? "Suéltala aquí" : "Sube tu foto"}</p>
            <p className="mt-1 text-steel dark:text-haze">Arrástrala, elígela o pégala con Ctrl+V.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className={`${buttonPrimary} min-h-12 px-7 text-base`} onClick={pick}>
              Elegir imagen
            </button>
            {canReadClipboard && (
              <button type="button" className={`${buttonSecondary} min-h-12`} onClick={pasteFromClipboard}>
                Pegar
              </button>
            )}
          </div>
          <ul aria-label="Formatos admitidos" className="flex flex-wrap justify-center gap-2">
            {TYPES.map((t) => (
              <li key={t} className="rounded-md border border-line-strong px-2 py-0.5 font-mono text-xs text-steel dark:border-line-dark-strong dark:text-haze">
                {t}
              </li>
            ))}
          </ul>
        </>
      )}
      {fileInput}
    </div>
  );
}
