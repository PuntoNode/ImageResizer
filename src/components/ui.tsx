import type { ReactNode } from "react";

/** Piezas pequeñas de interfaz compartidas. */

export function Spinner({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function LockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 1 1 8 0v4" />
    </svg>
  );
}

export function DownloadIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
    </svg>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

/** Aviso de privacidad. `onDark` para usarlo sobre la portada oscura. */
export function PrivacyBadge({ onDark = false }: { onDark?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ${
        onDark
          ? "bg-pine-shade text-mint ring-pine-shade-ring"
          : "bg-pine-tint text-pine ring-pine-ring dark:bg-pine-shade dark:text-mint dark:ring-pine-shade-ring"
      }`}
    >
      <LockIcon />
      Tus imágenes no salen de tu dispositivo
    </p>
  );
}

/** Etiqueta superior de sección con el cuadro ámbar del logo. */
export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] ${onDark ? "text-haze" : "text-steel dark:text-haze"}`}>
      <span aria-hidden className="h-2 w-2 rounded-[2px] bg-accent" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, intro, id }: { eyebrow: string; title: ReactNode; intro?: ReactNode; id: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-graphite dark:text-silver">{intro}</p>}
    </div>
  );
}

export const buttonPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 font-semibold text-white shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_8px_20px_-8px_rgb(59_63_184/0.7)] hover:bg-brand-deep focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-brand-light disabled:cursor-not-allowed disabled:opacity-60";

export const buttonSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line-strong bg-white px-4 font-medium text-ink hover:bg-fog focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-brand-light disabled:cursor-not-allowed disabled:opacity-60 dark:border-line-dark-strong dark:bg-night dark:text-cloud dark:hover:bg-night-2";

/** Panel con borde usado en la herramienta. */
export const panel = "rounded-2xl border border-line bg-white p-4 dark:border-line-dark dark:bg-night";
