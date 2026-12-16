import type { Metadata } from "next";
import { EventPageB } from "@/concepts/b/EventPageB";

export const metadata: Metadata = { title: "Intensivamente" };

export default function Page() {
  return <EventPageB />;
}
