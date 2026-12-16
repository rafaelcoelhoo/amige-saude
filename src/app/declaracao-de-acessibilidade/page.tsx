import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/institutional/LegalPlaceholder";
import { placeholders } from "@/content/placeholders";

export const metadata: Metadata = { title: "Declaração de Acessibilidade" };

export default function Page() {
  return <LegalPlaceholder title="Declaração de Acessibilidade" placeholder={placeholders.accessibilityStatement} />;
}
