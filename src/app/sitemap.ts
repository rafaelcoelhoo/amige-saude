import type { MetadataRoute } from "next";
import { siteRoutes } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

const pages = [
  { path: siteRoutes.home, priority: 1, changeFrequency: "monthly" },
  { path: siteRoutes.event, priority: 0.9, changeFrequency: "weekly" },
  { path: siteRoutes.membership, priority: 0.8, changeFrequency: "yearly" },
  { path: siteRoutes.governance, priority: 0.6, changeFrequency: "yearly" },
  { path: "/politica-de-privacidade/", priority: 0.3, changeFrequency: "yearly" },
  { path: "/declaracao-de-acessibilidade/", priority: 0.3, changeFrequency: "yearly" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map((p) => ({ url: absoluteUrl(p.path), lastModified, changeFrequency: p.changeFrequency, priority: p.priority }));
}
