import type { Metadata, Viewport } from "next";
import { metadataDefaults } from "@/content/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: metadataDefaults.title, template: "%s — AMIGE" },
  description: metadataDefaults.description,
  robots: { index: false, follow: false },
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
