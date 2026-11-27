"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CropEditorDialog } from "@/components/cropper/CropEditorDialog";
import { PlatformIcon } from "@/components/icons/PlatformIcon";
import { DownloadIcon, Spinner } from "@/components/ui";
import { FORMATS, PLATFORMS, getPlatform, type PlatformId } from "@/config/formats";
import { DEFAULT_CROP, type CropState, type FitMode } from "@/lib/crop";
import { baseName, canEncodeWebP, downloadBlob, formatBytes } from "@/lib/download";
import { ImageEngine } from "@/lib/image/engine";
import { MESSAGES, UserError, isAcceptedFile, openImage } from "@/lib/image/open";
import { EXTENSIONS } from "@/lib/image/types";
import { createZip } from "@/lib/zip";
import { FormatCard } from "./FormatCard";
import { OutputOptions, type OutputSettings } from "./OutputOptions";
import { PlatformPicker } from "./PlatformPicker";
import { SettingsDialog } from "./SettingsDialog";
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

const MIME_LABEL = { "image/jpeg": "JPG", "image/png": "PNG", "image/webp": "WebP" } as const;

function Step({ n, id, title, hint, children }: { n: number; id: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <div className="mb-4 flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-sm font-bold text-cloud dark:bg-cloud dark:text-ink"
        >
          {n}
        </span>
        <div>
          <h2 id={id} className="text-lg font-extrabold leading-7">{title}</h2>
          {hint && <p className="text-sm text-steel dark:text-haze">{hint}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

/** Herramienta completa: subir, elegir redes, encuadrar y descargar. */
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
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  /** Filtro de la cuadrícula de resultados ("all" = todas las redes). */
  const [filter, setFilter] = useState<PlatformId | "all">("all");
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
      setStatus("Imagen lista. Elige tus redes y revisa los recortes.");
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

  /** Formatos elegidos agrupados por red, en el orden en que se muestran las redes. */
  const groups = useMemo(() => {
    const order = firstPlatform ? [getPlatform(firstPlatform), ...PLATFORMS.filter((p) => p.id !== firstPlatform)] : PLATFORMS;
    return order
      .map((p) => ({ platform: p, formats: chosen.filter((f) => f.platform === p.id) }))
      .filter((g) => g.formats.length > 0);
  }, [chosen, firstPlatform]);

  // Si la red filtrada ya no está elegida (o solo queda una), se vuelve a "Todas".
  const activeFilter = groups.length > 1 && groups.some((g) => g.platform.id === filter) ? filter : "all";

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
    if (chosen.length === 1) return downloadOne(chosen[0].id);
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

  const summary = [
    MIME_LABEL[settings.mime] + (settings.mime === "image/png" ? "" : ` ${Math.round(settings.quality * 100)} %`),
    currentMode === "contain" ? "Sin recortar" : currentMode === "cover" ? "Recortadas" : "Recorte mixto",
  ].join(" · ");

  return (
    <div className="rounded-3xl border border-line bg-white p-3 shadow-[0_30px_80px_-30px_rgb(11_17_32/0.45)] sm:p-6 dark:border-line-dark dark:bg-night dark:shadow-black/60">
      {error && (
        <div role="alert" className="mb-4 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-3 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
          <p className="flex-1 text-sm">{error}</p>
          <button type="button" onClick={() => setError(null)} className="min-h-8 rounded px-2 text-sm font-medium underline">
            Cerrar
          </button>
        </div>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {loading ? "Preparando tu imagen…" : status}
      </p>

      {(!image || loading) && <UploadZone onFile={handleFile} onError={setError} busy={loading} />}

      {image && !loading && (
        <div className="flex flex-col gap-8">
          <UploadZone
            onFile={handleFile}
            onError={setError}
            busy={false}
            compact
            fileName={image.name}
            previewUrl={image.url}
            dimensions={`${image.width} × ${image.height} px`}
          />

          <Step n={1} id="paso-redes" title="¿Para qué redes?" hint="Elige una o varias. Añadimos sus formatos principales.">
            <PlatformPicker selected={selected} onChange={setSelected} firstPlatform={firstPlatform} />
          </Step>

          <Step n={2} id="paso-revisar" title="Revisa tus imágenes" hint="Toca una imagen para moverla o hacer zoom.">
            {groups.length === 0 ? (
              <p className="rounded-2xl border-2 border-dashed border-line p-8 text-center text-steel dark:border-line-dark dark:text-haze">
                Elige al menos una red en el paso 1.
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {groups.length > 1 && (
                  <div role="group" aria-label="Mostrar imágenes de" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                    {[{ id: "all" as const, label: "Todas", count: chosen.length }, ...groups.map((g) => ({ id: g.platform.id, label: g.platform.name, count: g.formats.length }))].map(
                      (c) => {
                        const active = activeFilter === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setFilter(c.id)}
                            className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-brand dark:focus-visible:outline-brand-light ${
                              active
                                ? "bg-ink text-cloud dark:bg-cloud dark:text-ink"
                                : "bg-fog text-graphite hover:bg-line dark:bg-night-2 dark:text-silver dark:hover:bg-line-dark"
                            }`}
                          >
                            {c.id !== "all" && <PlatformIcon id={c.id} colored={!active} className="h-4 w-4 shrink-0" />}
                            {c.label}
                            <span className="font-mono text-xs opacity-70">{c.count}</span>
                          </button>
                        );
                      },
                    )}
                  </div>
                )}

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {groups
                    .filter((g) => activeFilter === "all" || g.platform.id === activeFilter)
                    .flatMap(({ platform, formats }) =>
                      formats.map((f) => (
                        <FormatCard
                          key={f.id}
                          format={f}
                          platform={platform}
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
                      )),
                    )}
                </ul>
              </div>
            )}
          </Step>

          {/* Barra de descarga: queda fija abajo mientras se recorre la herramienta. */}
          <div className="sticky bottom-3 z-20 -mx-1 flex flex-wrap items-center gap-3 rounded-2xl bg-ink p-3 text-cloud shadow-xl shadow-ink/30 ring-1 ring-white/10 sm:flex-nowrap sm:pl-5">
            <div className="min-w-0 flex-1" aria-live="polite">
              {progress ? (
                <>
                  <p className="text-sm font-bold">Creando {progress.done} de {progress.total}…</p>
                  <div
                    role="progressbar"
                    aria-label="Progreso de la descarga"
                    aria-valuemin={0}
                    aria-valuemax={progress.total}
                    aria-valuenow={progress.done}
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15"
                  >
                    <div className="h-full bg-accent transition-[width]" style={{ width: `${(progress.done / progress.total) * 100}%` }} />
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold">
                    {chosen.length} {chosen.length === 1 ? "imagen" : "imágenes"}
                  </p>
                  <p className="truncate text-xs text-haze">{status.startsWith("Listo") || status.startsWith("Descargada") ? status : summary}</p>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              disabled={working}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-cloud ring-1 ring-white/20 hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-light disabled:opacity-50"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="10" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
              Ajustes
            </button>
            <button type="button" className="inline-flex min-h-11 grow items-center justify-center gap-2 rounded-xl bg-brand px-5 sm:grow-0 font-semibold text-white hover:bg-brand-deep focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-light disabled:cursor-not-allowed disabled:opacity-60" onClick={downloadAll} disabled={!chosen.length || working}>
              {progress ? <Spinner /> : <DownloadIcon className="h-5 w-5" />}
              {chosen.length > 1 ? "Descargar todas" : "Descargar"}
            </button>
          </div>

          <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)}>
            <OutputOptions
              value={settings}
              onChange={setSettings}
              webpSupported={webpSupported}
              currentMode={currentMode}
              onModeAll={(m) => setModes(Object.fromEntries(FORMATS.map((f) => [f.id, m])))}
            />
          </SettingsDialog>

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
        </div>
      )}
    </div>
  );
}
