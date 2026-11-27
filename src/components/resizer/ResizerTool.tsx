"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CropEditorDialog } from "@/components/cropper/CropEditorDialog";
import { DownloadIcon, PrivacyBadge, Spinner, buttonPrimary } from "@/components/ui";
import { FORMATS, getPlatform, type PlatformId } from "@/config/formats";
import { DEFAULT_CROP, type CropState, type FitMode } from "@/lib/crop";
import { baseName, canEncodeWebP, downloadBlob, formatBytes } from "@/lib/download";
import { ImageEngine } from "@/lib/image/engine";
import { MESSAGES, UserError, isAcceptedFile, openImage } from "@/lib/image/open";
import { EXTENSIONS } from "@/lib/image/types";
import { createZip } from "@/lib/zip";
import { FormatCard } from "./FormatCard";
import { FormatPicker } from "./FormatPicker";
import { OutputOptions, type OutputSettings } from "./OutputOptions";
import { UploadZone } from "./UploadZone";

interface LoadedState {
  name: string;
  url: string;
  width: number;
  height: number;
}

interface Props {
  /** IDs de formatos marcados al inicio. */
  initialSelection: string[];
  /** En páginas por red social, esa plataforma aparece primero. */
  firstPlatform?: PlatformId;
}

/** Herramienta completa: subir, elegir formatos, encuadrar y descargar. */
export function ResizerTool({ initialSelection, firstPlatform }: Props) {
  const engine = useRef<ImageEngine | null>(null);
  const [image, setImage] = useState<LoadedState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState(() => new Set(initialSelection));
  const [crops, setCrops] = useState<Record<string, CropState>>({});
  const [modes, setModes] = useState<Record<string, FitMode>>({});
  const [settings, setSettings] = useState<OutputSettings>({
    mime: "image/jpeg",
    quality: 0.9,
    background: { kind: "blur", color: "#ffffff" },
  });
  const [webpSupported, setWebpSupported] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

  useEffect(() => {
    setWebpSupported(canEncodeWebP());
    if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined" || typeof createImageBitmap === "undefined") {
      setError(MESSAGES.oldBrowser);
      return;
    }
    const e = new ImageEngine();
    engine.current = e;
    return () => {
      e.dispose();
      if (engine.current === e) engine.current = null;
    };
  }, []);

  // Libera la URL de la vista previa anterior.
  useEffect(() => () => { if (image) URL.revokeObjectURL(image.url); }, [image]);

  const handleFile = useCallback(async (file: File) => {
    if (!engine.current) return setError(MESSAGES.oldBrowser);
    setError(null);
    setStatus("");
    setLoading(true);
    try {
      const img = await openImage(engine.current, file);
      setImage({ name: file.name, url: URL.createObjectURL(img.preview), width: img.width, height: img.height });
      setCrops({});
      setStatus("Imagen lista. Revisa los recortes y descarga.");
    } catch (e) {
      setError(e instanceof UserError ? e.message : MESSAGES.decode);
    } finally {
      setLoading(false);
    }
  }, []);

  // Pegar con Ctrl+V / Cmd+V en cualquier parte de la página.
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable]")) return;
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/") || isAcceptedFile(f));
      if (file) {
        e.preventDefault();
        handleFile(file);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [handleFile]);

  const chosen = useMemo(() => FORMATS.filter((f) => selected.has(f.id)), [selected]);
  const working = busyId !== null || progress !== null;

  const currentMode = useMemo<FitMode | null>(() => {
    const set = new Set(chosen.map((f) => modes[f.id] ?? "cover"));
    return set.size === 1 ? [...set][0] : null;
  }, [chosen, modes]);

  const render = (id: string) => {
    const f = FORMATS.find((x) => x.id === id)!;
    return engine.current!.render({
      width: f.width,
      height: f.height,
      mode: modes[id] ?? "cover",
      crop: crops[id] ?? DEFAULT_CROP,
      background: settings.background,
      mime: settings.mime,
      quality: settings.quality,
    });
  };

  const fileName = (id: string) => {
    const f = FORMATS.find((x) => x.id === id)!;
    return `${baseName(image?.name ?? "imagen")}-${f.id}-${f.width}x${f.height}.${EXTENSIONS[settings.mime]}`;
  };

  const downloadOne = useCallback(
    async (id: string) => {
      setBusyId(id);
      setError(null);
      try {
        const blob = await render(id);
        downloadBlob(blob, fileName(id));
        setStatus(`Descargada: ${fileName(id)} (${formatBytes(blob.size)})`);
      } catch {
        setError(MESSAGES.render);
      } finally {
        setBusyId(null);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [crops, modes, settings, image],
  );

  const downloadAll = async () => {
    if (!chosen.length) return;
    setError(null);
    setProgress({ done: 0, total: chosen.length });
    try {
      const entries = [];
      for (const [i, f] of chosen.entries()) {
        entries.push({ name: fileName(f.id), blob: await render(f.id) });
        setProgress({ done: i + 1, total: chosen.length });
      }
      const zip = await createZip(entries);
      downloadBlob(zip, `${baseName(image?.name ?? "imagen")}-redes-sociales.zip`);
      setStatus(`Listo: ${entries.length} imágenes en un ZIP (${formatBytes(zip.size)}).`);
    } catch {
      setError(MESSAGES.render);
    } finally {
      setProgress(null);
    }
  };

  const editingFormat = editing ? FORMATS.find((f) => f.id === editing) : undefined;
  const onEdit = useCallback((id: string) => setEditing(id), []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-center">
        <PrivacyBadge />
      </div>

      <UploadZone
        onFile={handleFile}
        onError={setError}
        busy={loading}
        compact={!!image && !loading}
        fileName={image?.name}
      />

      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-3 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
          <p className="flex-1 text-sm">{error}</p>
          <button type="button" onClick={() => setError(null)} className="min-h-8 rounded px-2 text-sm font-medium underline">
            Cerrar
          </button>
        </div>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {loading ? "Preparando tu imagen…" : status}
      </p>

      {image && !loading && (
        <>
          <FormatPicker selected={selected} onChange={setSelected} firstPlatform={firstPlatform} />

          <OutputOptions
            value={settings}
            onChange={setSettings}
            webpSupported={webpSupported}
            currentMode={currentMode}
            onModeAll={(m) => setModes(Object.fromEntries(FORMATS.map((f) => [f.id, m])))}
          />

          <section aria-labelledby="results-title" className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="results-title" className="text-xl font-bold">
                Tus imágenes ({chosen.length})
              </h2>
              <button type="button" className={buttonPrimary} onClick={downloadAll} disabled={!chosen.length || working}>
                {progress ? <Spinner /> : <DownloadIcon className="h-5 w-5" />}
                {progress ? `Creando ${progress.done} de ${progress.total}…` : "Descargar todas (ZIP)"}
              </button>
            </div>

            {progress && (
              <div
                role="progressbar"
                aria-label="Progreso de la descarga"
                aria-valuemin={0}
                aria-valuemax={progress.total}
                aria-valuenow={progress.done}
                className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
              >
                <div className="h-full bg-blue-700 transition-[width] dark:bg-blue-500" style={{ width: `${(progress.done / progress.total) * 100}%` }} />
              </div>
            )}

            {status && !progress && <p className="text-sm text-emerald-800 dark:text-emerald-300">{status}</p>}

            {chosen.length === 0 ? (
              <p className="rounded-xl bg-neutral-100 p-4 text-center text-sm dark:bg-neutral-900">
                Marca al menos un formato para ver la vista previa.
              </p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {chosen.map((f) => (
                  <FormatCard
                    key={f.id}
                    format={f}
                    platform={getPlatform(f.platform)}
                    src={image.url}
                    imageWidth={image.width}
                    imageHeight={image.height}
                    crop={crops[f.id] ?? DEFAULT_CROP}
                    mode={modes[f.id] ?? "cover"}
                    background={settings.background}
                    busy={busyId === f.id}
                    disabled={working}
                    onEdit={onEdit}
                    onDownload={downloadOne}
                  />
                ))}
              </ul>
            )}
          </section>

          {editingFormat && (
            <CropEditorDialog
              open
              title={`${getPlatform(editingFormat.platform).name}: ${editingFormat.name}`}
              subtitle={`${editingFormat.width} × ${editingFormat.height} px`}
              src={image.url}
              imageWidth={image.width}
              imageHeight={image.height}
              outputWidth={editingFormat.width}
              outputHeight={editingFormat.height}
              value={crops[editingFormat.id] ?? DEFAULT_CROP}
              mode={modes[editingFormat.id] ?? "cover"}
              background={settings.background}
              guide={editingFormat.circle ? "circle" : "thirds"}
              onClose={() => setEditing(null)}
              onSave={(crop, mode) => {
                setCrops((c) => ({ ...c, [editingFormat.id]: crop }));
                setModes((m) => ({ ...m, [editingFormat.id]: mode }));
                setEditing(null);
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
