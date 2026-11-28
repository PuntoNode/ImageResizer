/**
 * Logo "molinete de recorte": cuatro marcos que giran alrededor de la imagen (cuadro ámbar).
 * Mismo dibujo que brand/simbolo.svg.
 */
export function LogoMark({ className = "h-8 w-8", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden>
      <g className={inverted ? "fill-brand-light" : "fill-brand dark:fill-brand-light"}>
        <rect x="0" y="0" width="31" height="14" rx="3.5" />
        <rect x="34" y="0" width="14" height="31" rx="3.5" />
        <rect x="17" y="34" width="31" height="14" rx="3.5" />
        <rect x="0" y="17" width="14" height="31" rx="3.5" />
      </g>
      <rect x="17" y="17" width="14" height="14" rx="3" className="fill-accent" />
    </svg>
  );
}

/**
 * Símbolo + nombre. La primera palabra va en negrita y el resto (si lo hay) en peso medio, en índigo.
 * `inverted` = siempre sobre fondo oscuro (encabezado y pie).
 */
export function Logo({ name, inverted = false, textClassName = "" }: { name: string; inverted?: boolean; textClassName?: string }) {
  const [first, ...rest] = name.split(" ");
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-base leading-none tracking-tight sm:text-lg">
      <LogoMark className="h-7 w-7 shrink-0" inverted={inverted} />
      <span className={textClassName}>
        <span className={`font-extrabold ${inverted ? "text-cloud" : "text-ink dark:text-cloud"}`}>{first}</span>
        {rest.length > 0 && (
          <>
            {" "}
            <span className={`font-medium ${inverted ? "text-brand-light" : "text-brand dark:text-brand-light"}`}>{rest.join(" ")}</span>
          </>
        )}
      </span>
    </span>
  );
}
