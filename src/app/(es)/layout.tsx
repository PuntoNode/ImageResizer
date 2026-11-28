import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteShell, siteViewport } from "@/components/layout/SiteShell";
import { layoutMetadata } from "@/lib/metadata";

export const metadata: Metadata = layoutMetadata("es");
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
