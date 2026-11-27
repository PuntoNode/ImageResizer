"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DEFAULT_CROP, MAX_ZOOM, MIN_ZOOM, zoomCrop, type CropState, type FitMode } from "@/lib/crop";
import { Cropper, type CropperBackground } from "./Cropper";

export interface CropEditorDialogProps {
  open: boolean;
  title: string;
  subtitle?: string;
  src: string;
  imageWidth: number;
  imageHeight: number;
  outputWidth: number;
  outputHeight: number;
  value: CropState;
  mode: FitMode;
  background: CropperBackground;
  guide?: "none" | "circle" | "thirds";
  /** Permite elegir entre recortar y ajustar sin recortar. */
  allowModeChange?: boolean;
  onSave: (crop: CropState, mode: FitMode) => void;
  onClose: () => void;
  /** Controles extra debajo del recortador. */
  children?: ReactNode;
}

/** Ventana modal para ajustar el encuadre de un formato. Usa <dialog> nativo (Esc y foco atrapado). */
export function CropEditorDialog(props: CropEditorDialogProps) {
  const { open, title, subtitle, src, imageWidth: iw, imageHeight: ih, outputWidth: ow, outputHeight: oh } = props;
  const ref = useRef<HTMLDialogElement>(null);
  const [crop, setCrop] = useState(props.value);
  const [mode, setMode] = useState<FitMode>(props.mode);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setCrop(props.value);
      setMode(props.mode);
      d.showModal();
    } else if (!open && d.open) {
      d.close();
    }
    // Solo al abrir/cerrar: los valores iniciales se copian al abrir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const zoomBy = (f: number) => setCrop((c) => zoomCrop(iw, ih, ow, oh, c, c.zoom * f));
  const ratio = ow / oh;

  const btn =
    "inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-600 dark:hover:bg-neutral-800";

  return (
    <dialog
      ref={ref}
      onClose={props.onClose}
      aria-labelledby="crop-dialog-title"
      className="m-auto w-[min(100vw-1rem,42rem)] max-h-[calc(100dvh-1rem)] rounded-2xl bg-white p-0 text-neutral-900 shadow-2xl backdrop:bg-black/60 dark:bg-neutral-900 dark:text-neutral-100"
    >
      {open && (
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div>
            <h2 id="crop-dialog-title" className="text-lg font-semibold">{title}</h2>
            {subtitle && <p className="text-sm text-neutral-600 dark:text-neutral-400">{subtitle}</p>}
          </div>

          {props.allowModeChange !== false && (
            <div role="radiogroup" aria-label="Modo" className="grid grid-cols-2 gap-1 rounded-xl bg-neutral-100 p-1 dark:bg-neutral-800">
              {(["cover", "contain"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={mode === m}
                  onClick={() => setMode(m)}
                  className={`min-h-10 rounded-lg text-sm font-medium ${
                    mode === m ? "bg-white shadow dark:bg-neutral-950" : "text-neutral-700 dark:text-neutral-300"
                  }`}
                >
                  {m === "cover" ? "Recortar" : "Ajustar sin recortar"}
                </button>
              ))}
            </div>
          )}

          <div className="flex justify-center">
            <Cropper
              src={src}
              imageWidth={iw}
              imageHeight={ih}
              outputWidth={ow}
              outputHeight={oh}
              value={crop}
              onChange={setCrop}
              mode={mode}
              background={props.background}
              guide={props.guide}
              alt={`Vista previa: ${title}`}
              className="rounded-lg"
              style={{ width: `min(100%, calc(55dvh * ${ratio}))` }}
            />
          </div>

          {mode === "cover" ? (
            <>
              <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">
                Arrastra la imagen para moverla. Pellizca o usa el control para acercar.
              </p>
              <div className="flex items-center gap-2">
                <button type="button" className={btn} onClick={() => zoomBy(1 / 1.2)} aria-label="Alejar" disabled={crop.zoom <= MIN_ZOOM}>
                  <span aria-hidden className="text-xl leading-none">−</span>
                </button>
                <label className="flex-1">
                  <span className="sr-only">Zoom</span>
                  <input
                    type="range"
                    min={MIN_ZOOM}
                    max={MAX_ZOOM}
                    step={0.01}
                    value={crop.zoom}
                    onChange={(e) => setCrop((c) => zoomCrop(iw, ih, ow, oh, c, Number(e.target.value)))}
                    className="w-full accent-blue-700"
                    aria-valuetext={`${Math.round(crop.zoom * 100)} %`}
                  />
                </label>
                <button type="button" className={btn} onClick={() => zoomBy(1.2)} aria-label="Acercar" disabled={crop.zoom >= MAX_ZOOM}>
                  <span aria-hidden className="text-xl leading-none">+</span>
                </button>
                <button type="button" className={btn} onClick={() => setCrop(DEFAULT_CROP)}>
                  Centrar
                </button>
              </div>
            </>
          ) : (
            <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">
              Se muestra la imagen completa. El fondo se elige en «Opciones de salida».
            </p>
          )}

          {props.children}

          <div className="flex justify-end gap-2">
            <button type="button" className={btn} onClick={props.onClose}>
              Cancelar
            </button>
            <button
              type="button"
              className="min-h-11 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
              onClick={() => props.onSave(crop, mode)}
            >
              Listo
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
