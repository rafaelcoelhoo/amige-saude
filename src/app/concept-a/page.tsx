import type { Metadata } from "next";
import { ConceptA } from "@/concepts/a/ConceptA";

export const metadata: Metadata = { title: "Conceito A — Editorial" };

export default function Page() {
  return <ConceptA />;
}
