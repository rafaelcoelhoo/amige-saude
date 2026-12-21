import { ConceptB } from "@/concepts/b/ConceptB";
import { JsonLd } from "@/components/site/JsonLd";
import { association, logo, metadataDefaults } from "@/content/site";
import { absoluteUrl, siteOrigin } from "@/lib/site-url";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: association.name,
          alternateName: association.shortName,
          description: metadataDefaults.description,
          url: absoluteUrl("/"),
          logo: `${siteOrigin}${logo.src}`,
          email: association.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rua Conceição Fernandes s/n",
            postalCode: "4434-504",
            addressLocality: "Vila Nova de Gaia",
            addressCountry: "PT",
          },
        }}
      />
      <ConceptB />
    </>
  );
}
