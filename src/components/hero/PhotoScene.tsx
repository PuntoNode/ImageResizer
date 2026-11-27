/**
 * "Foto" ilustrada de ejemplo (cielo, sol y montañas) que llena su contenedor como
 * `object-fit: cover`, para mostrar cómo queda un recorte. Decorativa.
 */
export function PhotoScene({ id = "scene", className = "absolute inset-0 h-full w-full" }: { id?: string; className?: string }) {
  const sky = `${id}-sky`;
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#232766" />
          <stop offset="0.55" stopColor="#3B3FB8" />
          <stop offset="1" stopColor="#8D92F2" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${sky})`} />
      <circle cx="250" cy="190" r="54" fill="#E8A33D" />
      <circle cx="250" cy="190" r="80" fill="#E8A33D" opacity="0.18" />
      <path d="M0 270 L90 200 L150 245 L230 175 L320 250 L400 205 L400 400 L0 400 Z" fill="#151D2E" opacity="0.75" />
      <path d="M0 310 L70 270 L140 300 L210 255 L290 300 L360 270 L400 290 L400 400 L0 400 Z" fill="#0B1120" />
      <path d="M0 360 Q100 330 200 352 T400 345 L400 400 L0 400 Z" fill="#0B1120" />
    </svg>
  );
}
