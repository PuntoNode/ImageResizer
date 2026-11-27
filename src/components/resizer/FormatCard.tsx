"use client";

import { memo } from "react";
import { Cropper, type CropperBackground } from "@/components/cropper/Cropper";
import { DownloadIcon, Spinner, buttonSecondary } from "@/components/ui";
import type { Platform, SocialFormat } from "@/config/formats";
import type { CropState, FitMode } from "@/lib/crop";

interface Props {
  format: SocialFormat;
  platform: Platform;
  src: string;
  imageWidth: number;
  imageHeight: number;
  crop: CropState;
  mode: FitMode;
  background: CropperBackground;
  busy: boolean;
  disabled: boolean;
  onEdit: (id: string) => void;
  onDownload: (id: string) => void;
}

const PREVIEW_H = 11; // rem

/** Tarjeta con la vista previa de un formato y sus acciones. */
export const FormatCard = memo(function FormatCard(p: Props) {
  const { format: f } = p;
  const title = `${p.platform.name}: ${f.name}`;
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div className="px-4 pt-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.platform.color }} />
          {title}
        </h3>
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          {f.width} × {f.height} px · {f.ratio}
          {p.mode === "contain" && " · sin recortar"}
        </p>
      </div>

      <button
        type="button"
        onClick={() => p.onEdit(f.id)}
        disabled={p.disabled}
        className="group mx-4 my-3 flex items-center justify-center rounded-lg bg-neutral-100 p-2 focus-visible:outline-3 focus-visible:outline-blue-600 dark:bg-neutral-800"
        style={{ height: `${PREVIEW_H}rem` }}
        aria-label={`Ajustar encuadre de ${title}`}
      >
        <Cropper
          src={p.src}
          imageWidth={p.imageWidth}
          imageHeight={p.imageHeight}
          outputWidth={f.width}
          outputHeight={f.height}
          value={p.crop}
          mode={p.mode}
          background={p.background}
          guide={f.circle ? "circle" : "none"}
          alt=""
          className="rounded-md shadow-sm transition-transform group-hover:scale-[1.02]"
          style={{
            width: `min(100%, ${((PREVIEW_H - 1) * f.width) / f.height}rem)`,
          }}
        />
      </button>

      <div className="mt-auto grid grid-cols-2 gap-2 px-4 pb-4">
        <button type="button" className={`${buttonSecondary} text-sm`} onClick={() => p.onEdit(f.id)} disabled={p.disabled}>
          Ajustar
        </button>
        <button
          type="button"
          className={`${buttonSecondary} text-sm`}
          onClick={() => p.onDownload(f.id)}
          disabled={p.disabled}
          aria-label={`Descargar ${title}`}
        >
          {p.busy ? <Spinner className="h-4 w-4" /> : <DownloadIcon />}
          Descargar
        </button>
      </div>
    </li>
  );
});
