import type { Metadata } from "next";
import { EventPageB } from "@/concepts/b/EventPageB";
import { JsonLd } from "@/components/site/JsonLd";
import { event } from "@/content/event";
import { association } from "@/content/site";
import { absoluteUrl, siteOrigin } from "@/lib/site-url";
import { pageMetadata } from "@/lib/seo";

const description = `${event.name} — ${event.edition}. ${event.dateLabel}, ${event.venue}, ${event.city}. Organização AMIGE e SMIP ULSGE.`;

export const metadata: Metadata = pageMetadata({
  title: "Intensivamente — I Reunião Inter-Unidades de Cuidados Críticos",
  description,
  path: "/eventos/intensivamente/",
  image: { url: `${siteOrigin}${event.image.knot.src}`, width: event.image.knot.width, height: event.image.knot.height, alt: event.image.alt },
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: `${event.name}${event.nameSuffix} — ${event.edition}`,
          description,
          startDate: `${event.dateISO}T08:15:00+00:00`,
          endDate: `${event.dateISO}T18:00:00+00:00`,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: { "@type": "Place", name: event.venue, address: { "@type": "PostalAddress", addressLocality: event.city, addressCountry: "PT" } },
          image: [`${siteOrigin}${event.image.knot.src}`],
          url: absoluteUrl("/eventos/intensivamente/"),
          inLanguage: "pt-PT",
          organizer: { "@type": "Organization", name: association.name, url: absoluteUrl("/") },
        }}
      />
      <EventPageB />
    </>
  );
}
