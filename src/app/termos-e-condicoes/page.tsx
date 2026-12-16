import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/institutional/LegalPlaceholder";
import { placeholders } from "@/content/placeholders";

export const metadata: Metadata = { title: "Termos e Condições" };

export default function Page() {
  return <LegalPlaceholder title="Termos e Condições" placeholder={placeholders.termsAndConditions} />;
}
