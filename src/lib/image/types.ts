import type { CropState, FitMode } from "@/lib/crop";

export type OutputMime = "image/jpeg" | "image/png" | "image/webp";

export interface Background {
  kind: "color" | "blur";
  /** Color CSS en formato #rrggbb. */
  color: string;
}

export interface RenderJob {
  width: number;
  height: number;
  mode: FitMode;
  crop: CropState;
  background: Background;
  mime: OutputMime;
  /** 0..1, se ignora en PNG. */
  quality: number;
}

export interface LoadedImage {
  /** Tamaño de trabajo (puede ser menor que el original si este supera ~16 MP). */
  width: number;
  height: number;
  /** Copia ligera para mostrar en pantalla. */
  preview: Blob;
}

/** Mensajes entre la página y el worker. */
export type WorkerRequest =
  | { id: number; type: "load"; file: Blob; alpha: boolean }
  | { id: number; type: "loadBitmap"; bitmap: ImageBitmap; alpha: boolean }
  | { id: number; type: "render"; job: RenderJob };

export type WorkerResponse =
  | { id: number; ok: true; image?: LoadedImage; blob?: Blob }
  | { id: number; ok: false; error: string };

export const EXTENSIONS: Record<OutputMime, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
