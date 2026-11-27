"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { Spinner, buttonPrimary, buttonSecondary } from "@/components/ui";
import { MESSAGES } from "@/lib/image/open";

interface Props {
  onFile: (file: File) => void;
  onError: (message: string) => void;
  busy: boolean;
  /** Versión compacta cuando ya hay una imagen cargada. */
  compact?: boolean;
  fileName?: string;
}

const ACCEPT = "image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif";

/** Zona para elegir, arrastrar o pegar una imagen. */
export function UploadZone({ onFile, onError, busy, compact, fileName }: Props) {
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
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
        <p className="min-w-0 flex-1 truncate text-sm">
          <span className="text-neutral-600 dark:text-neutral-400">Imagen: </span>
          <span className="font-medium">{fileName}</span>
        </p>
        <button type="button" className={buttonSecondary} onClick={pick} disabled={busy}>
          Cambiar imagen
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
      className={`flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed px-4 py-10 text-center transition-colors sm:py-14 ${
        dragging
          ? "border-blue-600 bg-blue-50 dark:bg-blue-950"
          : "border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900"
      }`}
    >
      {busy ? (
        <div role="status" className="flex flex-col items-center gap-3 py-6">
          <Spinner className="h-8 w-8 text-blue-700 dark:text-blue-400" />
          <p className="font-medium">Preparando tu imagen…</p>
        </div>
      ) : (
        <>
          <svg className="h-12 w-12 text-neutral-500 dark:text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <div>
            <p className="text-lg font-semibold">Sube tu imagen</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Arrástrala aquí, elígela o pégala (Ctrl+V). JPG, PNG, WebP o HEIC.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className={buttonPrimary} onClick={pick}>
              Elegir imagen
            </button>
            {canReadClipboard && (
              <button type="button" className={buttonSecondary} onClick={pasteFromClipboard}>
                Pegar imagen
              </button>
            )}
          </div>
        </>
      )}
      {fileInput}
    </div>
  );
}
