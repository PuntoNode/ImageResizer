import type { LoadedImage, RenderJob, WorkerRequest, WorkerResponse } from "./types";

type Pending = { resolve: (r: WorkerResponse & { ok: true }) => void; reject: (e: Error) => void };
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/** Envoltorio con promesas sobre el worker de imágenes. Una instancia por herramienta. */
export class ImageEngine {
  private worker: Worker;
  private seq = 0;
  private pending = new Map<number, Pending>();

  constructor() {
    this.worker = new Worker(new URL("./image.worker.ts", import.meta.url), { type: "module" });
    this.worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
      const p = this.pending.get(e.data.id);
      if (!p) return;
      this.pending.delete(e.data.id);
      if (e.data.ok) p.resolve(e.data);
      else p.reject(new Error(e.data.error));
    };
    this.worker.onerror = () => {
      for (const p of this.pending.values()) p.reject(new Error("worker"));
      this.pending.clear();
    };
  }

  private call(msg: DistributiveOmit<WorkerRequest, "id">, transfer: Transferable[] = []) {
    const id = ++this.seq;
    return new Promise<WorkerResponse & { ok: true }>((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.worker.postMessage({ ...msg, id }, transfer);
    });
  }

  async load(file: Blob, alpha: boolean): Promise<LoadedImage> {
    return (await this.call({ type: "load", file, alpha })).image!;
  }

  async loadBitmap(bitmap: ImageBitmap, alpha: boolean): Promise<LoadedImage> {
    return (await this.call({ type: "loadBitmap", bitmap, alpha }, [bitmap])).image!;
  }

  async render(job: RenderJob): Promise<Blob> {
    return (await this.call({ type: "render", job })).blob!;
  }

  dispose() {
    this.worker.terminate();
    this.pending.clear();
  }
}
