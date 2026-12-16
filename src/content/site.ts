export const association = {
  name: "Associação de Medicina Intensiva de Gaia e Espinho",
  shortName: "AMIGE",
  nipc: "518 795 101",
  /**
   * Texto de introdução PROPOSTO para o Hero, construído apenas a partir dos textos oficiais
   * (missão e valores). Requer validação da associação antes da publicação.
   */
  intro:
    "Uma associação sem fins lucrativos que aproxima profissionais e equipas de medicina intensiva através da formação, da investigação e da partilha de conhecimento.",
  headquarters: {
    label: "Sede",
    lines: [
      "SMIP - Serviço de Medicina Intensiva Polivalente da ULSGE",
      "Rua Conceição Fernandes s/n",
      "4434-504 Vila Nova de Gaia",
    ],
  },
  email: "geral@amige-saude.pt",
  phones: [
    { name: "Enf. Domingos Malta", display: "962 053 715", tel: "+351962053715" },
    { name: "Dra. Paula Fernandes", display: "965 031 367", tel: "+351965031367" },
  ],
} as const;

export const logo = {
  src: "/brand/amige-logo.png",
  width: 652,
  height: 286,
  alt: "AMIGE — Associação de Medicina Intensiva de Gaia-Espinho",
} as const;

export const legalLinks = [
  { href: "/orgaos-sociais/", label: "Órgãos Sociais" },
  { href: "/politica-de-privacidade/", label: "Política de Privacidade" },
  { href: "/termos-e-condicoes/", label: "Termos e Condições" },
  { href: "/declaracao-de-acessibilidade/", label: "Declaração de Acessibilidade" },
] as const;

/** Âncoras da homepage (partilhadas pelos três conceitos). */
export const anchors = {
  mission: "missao",
  event: "intensivamente",
  program: "programa",
  registration: "inscricao",
  membership: "socios",
  values: "visao-valores",
  sponsors: "parceiros",
} as const;

export const navItems = [
  { id: anchors.mission, label: "Missão" },
  { id: anchors.event, label: "Intensivamente" },
  { id: anchors.program, label: "Programa" },
  { id: anchors.registration, label: "Inscrição" },
  { id: anchors.membership, label: "Sócios" },
] as const;

export const metadataDefaults = {
  title: "AMIGE — Associação de Medicina Intensiva de Gaia e Espinho",
  description:
    "Associação de Medicina Intensiva de Gaia e Espinho: formação, investigação e partilha de conhecimento em medicina intensiva.",
} as const;
