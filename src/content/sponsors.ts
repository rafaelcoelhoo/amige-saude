export type Sponsor = {
  name: string;
  /** SVG, PNG ou WebP em /public/sponsors/. Sem logótipo, o nome é apresentado em texto. */
  logo?: { src: string; width: number; height: number };
  url?: string;
};

export type SponsorCategory = {
  id: "main" | "institutional" | "supporting" | "organization";
  title: string;
  items: Sponsor[];
};

/**
 * Patrocinadores e parceiros: serão fornecidos posteriormente. Categorias vazias não são apresentadas.
 * "Organização" reflete apenas o que consta do PDF do programa ("Powered by: AMIGE | SMIP ULSGE").
 */
export const sponsorCategories: SponsorCategory[] = [
  {
    id: "organization",
    title: "Organização do Intensivamente",
    items: [
      { name: "Serviço de Medicina Intensiva Polivalente ULSGE" },
      { name: "AMIGE — Associação de Medicina Intensiva de Gaia e Espinho" },
    ],
  },
  { id: "main", title: "Patrocinadores principais", items: [] },
  { id: "institutional", title: "Parceiros institucionais", items: [] },
  { id: "supporting", title: "Entidades de apoio", items: [] },
];

export const visibleSponsorCategories = sponsorCategories.filter((c) => c.items.length > 0);
