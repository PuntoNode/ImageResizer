import type { Metadata } from "next";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo tratamos tus datos: tus imágenes nunca salen de tu dispositivo. Información sobre cookies y publicidad.",
  alternates: { canonical: "/privacidad/" },
};

export default function Privacidad() {
  return (
    <article className="prose-content mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Política de privacidad</h1>

      <h2>Tus imágenes</h2>
      <p>
        {SITE.name} procesa las imágenes por completo dentro de tu navegador. Las fotos que eliges, arrastras o pegas no se envían
        a ningún servidor, no las vemos y no las guardamos. Al cerrar o recargar la página desaparecen.
      </p>

      <h2>Publicidad y cookies</h2>
      <p>
        Este sitio muestra anuncios de Google AdSense. Google y sus socios pueden usar cookies para mostrar anuncios según tus
        visitas a este y otros sitios web. Puedes desactivar la publicidad personalizada en la{" "}
        <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">
          configuración de anuncios de Google
        </a>{" "}
        y obtener más información en{" "}
        <a href="https://policies.google.com/technologies/ads?hl=es" rel="noopener noreferrer" target="_blank">
          cómo usa Google las cookies en publicidad
        </a>
        .
      </p>

      <h2>Datos de uso</h2>
      <p>
        El proveedor de alojamiento puede registrar datos técnicos básicos (como la dirección IP y el navegador) para mantener el
        servicio seguro. No usamos esos datos para identificarte.
      </p>
    </article>
  );
}
