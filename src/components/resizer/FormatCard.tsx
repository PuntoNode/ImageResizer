"use client";

import { memo } from "react";
import { Cropper, type CropperBackground } from "@/components/cropper/Cropper";
import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { useI18n } from "@/i18n/I18nProvider";
import { DownloadIcon, Spinner } from "@/components/ui";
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

const PREVIEW_H = 10; // rem

/** Tarjeta de un formato: vista previa (tocar = ajustar encuadre), nombre y descarga. */
export const FormatCard = memo(function FormatCard(p: Props) {
  const { format: f } = p;
  const { locale, t: dict } = useI18n();
  const t = dict.card;
  const name = f.name[locale];
  const title = `${p.platform.name}: ${name}`;
  return (
    <li className="group/card flex flex-col rounded-2xl border border-line bg-white p-2 dark:border-line-dark dark:bg-night">
      <button
        type="button"
        onClick={() => p.onEdit(f.id)}
        disabled={p.disabled}
        aria-label={t.adjustLabel(title)}
        className="group relative flex items-center justify-center overflow-hidden rounded-xl bg-fog p-3 focus-visible:outline-3 focus-visible:outline-brand dark:bg-night-2 dark:focus-visible:outline-brand-light"
        style={{ height: `${PREVIEW_H}rem` }}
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
          className="rounded-md shadow-sm"
          style={{ width: `min(100%, ${((PREVIEW_H - 1.5) * f.width) / f.height}rem)` }}
        />
        <span className="pointer-events-none absolute inset-x-2 bottom-2 rounded-lg bg-ink/85 py-1 text-center text-xs font-semibold text-cloud opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {t.adjust}
        </span>
      </button>

      <p className="flex items-center gap-1.5 px-1.5 pt-2.5 text-xs font-semibold text-steel dark:text-haze">
        <PlatformIcon id={p.platform.id} colored className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{p.platform.name}</span>
      </p>
      <div className="flex items-end gap-2 px-1.5 pb-0.5 pt-0.5">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold leading-tight">
            <span className="sr-only">{p.platform.name}: </span>
            {name}
          </h3>
          <p className="font-mono text-xs text-steel dark:text-haze">
            {f.width}×{f.height}
            {p.mode === "contain" && ` · ${t.uncropped}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => p.onDownload(f.id)}
          disabled={p.disabled}
          aria-label={t.downloadLabel(title)}
          title={t.download}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-graphite hover:bg-fog hover:text-ink focus-visible:outline-3 focus-visible:outline-brand disabled:opacity-50 dark:text-silver dark:hover:bg-night-2 dark:hover:text-cloud dark:focus-visible:outline-brand-light"
        >
          {p.busy ? <Spinner className="h-4 w-4" /> : <DownloadIcon className="h-5 w-5" />}
        </button>
      </div>
    </li>
  );
});
