import type { MetadataRoute } from "next";
import { metadataDefaults } from "@/content/site";
import { withBase } from "@/lib/base-path";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: metadataDefaults.title,
    short_name: "AMIGE",
    lang: "pt-PT",
    start_url: withBase("/"),
    display: "browser",
    theme_color: "#0e4269",
    background_color: "#ffffff",
    icons: [
      { src: withBase("/images/favicon/android-chrome-192x192.png"), sizes: "192x192", type: "image/png" },
      { src: withBase("/images/favicon/android-chrome-512x512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
