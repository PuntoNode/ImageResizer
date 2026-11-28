"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { parsePath, paths } from "@/i18n";

/**
 * Enlace a la herramienta: en las páginas que la tienen (inicio y redes) baja hasta ella; en las de
 * texto (Acerca de, Privacidad, Términos) lleva a la herramienta de la página principal.
 */
export function ToolLink(props: Omit<ComponentProps<"a">, "href">) {
  const { locale, page } = parsePath(usePathname() || "/");
  const hasTool = page.kind === "home" || page.kind === "platform";
  return <a {...props} href={hasTool ? "#herramienta" : `${paths.home(locale)}#herramienta`} />;
}
