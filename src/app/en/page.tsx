import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";
import { HOME_SEO } from "@/config/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ locale: "en", page: { kind: "home" }, ...HOME_SEO.en });

export default function Home() {
  return <ToolPage locale="en" />;
}
