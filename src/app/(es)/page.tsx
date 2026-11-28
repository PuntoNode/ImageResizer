import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";
import { HOME_SEO } from "@/config/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ locale: "es", page: { kind: "home" }, ...HOME_SEO.es });

export default function Home() {
  return <ToolPage locale="es" />;
}
