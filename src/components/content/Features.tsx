import type { ReactNode } from "react";
import { PhotoScene } from "@/components/hero/PhotoScene";
import { Eyebrow, LockIcon } from "@/components/ui";
import { FORMATS } from "@/config/formats";

/**
 * Ventajas en formato "bento". Cada tarjeta tiene una ilustración que reacciona al pasar el
 * cursor o al enfocarla (solo CSS, sin JavaScript).
 */
function Tile({ title, text, visual, className = "" }: { title: string; text: ReactNode; visual: ReactNode; className?: string }) {
  return (
    <li
      className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-30px_rgb(59_63_184/0.6)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line-dark dark:bg-night dark:hover:border-brand-light/40 dark:focus-visible:outline-brand-light ${className}`}
    >
      <div aria-hidden className="relative flex h-36 items-center justify-center overflow-hidden bg-fog dark:bg-night-2">
        {visual}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-extrabold">{title}</h3>
        <p className="mt-1.5 leading-relaxed text-graphite dark:text-silver">{text}</p>
      </div>
    </li>
  );
}

const hover = "hover:[--on:1]";

export function Features() {
  return (
    <section aria-labelledby="ventajas">
      <h2 id="ventajas" className="sr-only">
        Ventajas
      </h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {/* Privacidad: la foto se queda dentro del dispositivo; la conexión a la nube está cortada. */}
        <li
          className="group relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-ink p-8 text-cloud ring-1 ring-white/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-light md:col-span-2 md:flex-row md:items-center"
        >
          <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
          <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 bg-[radial-gradient(closest-side,rgb(59_63_184/0.45),transparent)]" />
          <div className="relative max-w-md">
            <Eyebrow onDark>Privado por diseño</Eyebrow>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight">Tus imágenes no salen de tu dispositivo</h3>
            <p className="mt-3 leading-relaxed text-haze">
              El recorte y el cambio de tamaño ocurren dentro de tu navegador. No hay servidor que reciba tus fotos, así que nadie
              más puede verlas ni guardarlas.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-lg bg-pine-shade px-3 py-1.5 font-mono text-sm text-mint ring-1 ring-pine-shade-ring">
              <LockIcon /> 0 bytes enviados
            </p>
          </div>

          <div aria-hidden className="relative mx-auto flex shrink-0 items-center gap-3">
            {/* Teléfono */}
            <div className="relative h-44 w-24 rounded-[1.4rem] bg-night p-1.5 ring-1 ring-white/15">
              <div className="relative h-full overflow-hidden rounded-[1.05rem] transition-transform duration-500 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]">
                <PhotoScene id="feat-phone" />
              </div>
              <span className="absolute left-1/2 top-2.5 h-1 w-6 -translate-x-1/2 rounded-full bg-white/25" />
              <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-pine-shade text-mint ring-2 ring-ink transition-transform duration-300 group-hover:scale-110">
                <LockIcon />
              </span>
            </div>
            {/* Conexión cortada */}
            <div className="relative flex w-16 items-center">
              <span className="h-px w-full border-t-2 border-dashed border-white/25" />
              <span className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-500/90 text-xs font-bold text-white transition-transform duration-300 group-hover:rotate-90">
                ✕
              </span>
            </div>
            {/* Nube */}
            <svg className="h-12 w-12 text-white/25 transition-colors duration-300 group-hover:text-white/15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z" />
            </svg>
          </div>
        </li>

        {/* Velocidad: barras de progreso que se llenan */}
        <Tile
          title="Rápido de verdad"
          text={`Una foto de 12 MP se convierte en los ${FORMATS.length} formatos en un par de segundos, sin congelar la página.`}
          visual={
            <div className="w-44">
              <p className="mb-3 text-center font-mono text-2xl font-bold text-ink dark:text-cloud">
                ≈1<span className="text-base text-steel dark:text-haze"> s</span>
              </p>
              {[0.9, 0.7, 1].map((w, i) => (
                <span key={i} className="mb-1.5 block h-1.5 overflow-hidden rounded-full bg-line dark:bg-line-dark">
                  <span
                    className="block h-full origin-left rounded-full bg-brand transition-transform duration-700 ease-out dark:bg-brand-light"
                    style={{ transform: `scaleX(calc(${w * 0.35} + var(--on, 0) * ${w * 0.65}))`, transitionDelay: `${i * 90}ms` }}
                  />
                </span>
              ))}
            </div>
          }
          className={hover}
        />

        {/* HEIC → JPG */}
        <Tile
          title="Fotos de iPhone"
          text="Abre fotos HEIC directamente y las convierte en tu navegador."
          visual={
            <div className="relative flex items-center gap-3">
              <div className="relative h-20 w-16 overflow-hidden rounded-lg shadow-lg ring-1 ring-ink/10">
                <PhotoScene id="feat-heic" />
              </div>
              <div className="relative h-7 w-20 font-mono text-sm font-bold">
                <span className="absolute inset-0 flex items-center justify-center rounded-md bg-white text-graphite ring-1 ring-line transition-all duration-300 group-hover:-translate-y-2 group-hover:opacity-0 group-focus-visible:opacity-0 dark:bg-night dark:text-silver dark:ring-line-dark">
                  .HEIC
                </span>
                <span className="absolute inset-0 flex translate-y-2 items-center justify-center rounded-md bg-brand text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 dark:bg-brand-light dark:text-ink">
                  .JPG ✓
                </span>
              </div>
            </div>
          }
        />

        {/* Encuadre: la foto se mueve dentro del marco */}
        <Tile
          title="Encuadre a tu gusto"
          text="Arrastra, pellizca o usa el teclado para elegir exactamente qué parte se ve en cada formato."
          visual={
            <div className="relative">
              <div className="relative h-24 w-24 overflow-hidden rounded-lg ring-1 ring-ink/10 dark:ring-white/15">
                <div className="absolute inset-y-0 left-0 w-[170%] transition-transform duration-700 ease-in-out group-hover:-translate-x-[35%] group-focus-visible:-translate-x-[35%]">
                  <PhotoScene id="feat-crop" />
                </div>
              </div>
              <div className="crop-corners absolute -inset-2 text-accent [--l:12px]" />
              <svg className="absolute -bottom-4 -right-5 h-7 w-7 text-ink drop-shadow transition-transform duration-700 group-hover:-translate-x-6 dark:text-cloud" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 3a1.5 1.5 0 0 1 1.5 1.5V11h.5V5.5a1.5 1.5 0 0 1 3 0V11h.5V7a1.5 1.5 0 0 1 3 0v7.5A6.5 6.5 0 0 1 11 21h-.5a6 6 0 0 1-4.6-2.2l-3-3.7a1.5 1.5 0 0 1 2.2-2l1.4 1.4V4.5A1.5 1.5 0 0 1 9 3z" />
              </svg>
            </div>
          }
        />

        {/* ZIP: los archivos entran en la carpeta */}
        <Tile
          title="Todo en un ZIP"
          text={
            <>
              Todas las versiones de una vez, con nombres claros como{" "}
              <span className="font-mono text-sm">foto-instagram-vertical-1080x1350.jpg</span>.
            </>
          }
          visual={
            <div className="relative flex h-24 w-28 items-end justify-center">
              {[-1, 0, 1].map((d, i) => (
                <span
                  key={i}
                  className="absolute top-0 h-12 w-9 overflow-hidden rounded-md shadow ring-1 ring-ink/10 transition-transform duration-500 ease-out group-hover:translate-y-8 group-hover:scale-75 group-focus-visible:translate-y-8 group-focus-visible:scale-75"
                  style={{ left: `${36 + d * 26}%`, transform: `rotate(${d * 10}deg)`, transitionDelay: `${i * 80}ms` }}
                >
                  <PhotoScene id={`feat-zip-${i}`} />
                </span>
              ))}
              <span className="relative z-10 flex h-12 w-24 items-center justify-center rounded-xl bg-ink font-mono text-xs font-bold text-cloud shadow-lg dark:bg-cloud dark:text-ink">
                .ZIP
              </span>
            </div>
          }
        />
      </ul>
    </section>
  );
}
