import type { Metadata, Viewport } from "next";
import { metadataDefaults } from "@/content/site";
import { withBase } from "@/lib/base-path";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: metadataDefaults.title, template: "%s — AMIGE" },
  description: metadataDefaults.description,
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: withBase("/images/favicon/favicon.ico"), sizes: "any" },
      { url: withBase("/images/favicon/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
      { url: withBase("/images/favicon/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
    ],
    shortcut: withBase("/images/favicon/favicon.ico"),
    apple: { url: withBase("/images/favicon/apple-touch-icon.png"), sizes: "180x180", type: "image/png" },
  },
  manifest: withBase("/manifest.webmanifest"),
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>
        <a className="skip-link" href="#conteudo">
          Saltar para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
