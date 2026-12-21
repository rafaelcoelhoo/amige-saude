import type { Metadata } from "next";
import { logo, metadataDefaults } from "@/content/site";
import { withBase } from "@/lib/base-path";
import { siteOrigin } from "@/lib/site-url";

export const defaultShareImage: { url: string; width: number; height: number; alt: string } = {
  url: `${siteOrigin}${withBase("/images/amige-partilha.png")}`,
  width: 1200,
  height: 630,
  alt: logo.alt,
};

type PageSeo = { title: string; description?: string; path: string; image?: { url: string; width: number; height: number; alt: string } };

/** Metadata completa por página (o Next não funde openGraph com o do layout, por isso é repetido aqui). */
export function pageMetadata({ title, description = metadataDefaults.description, path, image = defaultShareImage }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "pt_PT", siteName: "AMIGE", title: `${title} — AMIGE`, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} — AMIGE`, description, images: [image.url] },
  };
}
