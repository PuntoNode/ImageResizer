import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolPage } from "@/components/ToolPage";
import { PLATFORMS, getPlatformBySlug } from "@/config/formats";
import { PLATFORM_SEO } from "@/config/seo";
import type { Locale } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

/** Lógica compartida por /redimensionar/[plataforma]/ (es) y /en/resize/[platform]/ (en). */
export function platformRoute(locale: Locale) {
  const slugOf = async (params: Promise<Record<string, string>>) => Object.values(await params)[0];

  return {
    generateStaticParams: (key: string) => PLATFORMS.map((p) => ({ [key]: p.slug })),

    async generateMetadata({ params }: { params: Promise<Record<string, string>> }): Promise<Metadata> {
      const platform = getPlatformBySlug(await slugOf(params));
      if (!platform) return {};
      const { title, description } = PLATFORM_SEO[locale][platform.id];
      return pageMetadata({ locale, page: { kind: "platform", slug: platform.slug }, title, description, platformSlug: platform.slug });
    },

    async Page({ params }: { params: Promise<Record<string, string>> }) {
      const platform = getPlatformBySlug(await slugOf(params));
      if (!platform) notFound();
      return <ToolPage locale={locale} platform={platform} />;
    },
  };
}
