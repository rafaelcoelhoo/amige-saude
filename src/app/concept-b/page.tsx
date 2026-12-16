import type { Metadata } from "next";
import { ConceptB } from "@/concepts/b/ConceptB";

export const metadata: Metadata = { title: "Conceito B — Nonprofit modular" };

export default function Page() {
  return <ConceptB />;
}
