import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/institutional/LegalPlaceholder";
import { placeholders } from "@/content/placeholders";

export const metadata: Metadata = { title: "Política de Privacidade" };

export default function Page() {
  return <LegalPlaceholder title="Política de Privacidade" placeholder={placeholders.privacyPolicy} />;
}
