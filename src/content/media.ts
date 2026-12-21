import { withBase } from "@/lib/base-path";

/**
 * Imagens utilizadas nos conceitos. Todas as fotografias são PLACEHOLDERS de banco de imagens
 * e devem ser substituídas por fotografias próprias ou ter a licença validada antes da publicação.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  source: string;
  license: string;
  status: "placeholder-validar-licenca" | "oficial-validar-autorizacao";
};

const pexels = (id: number) => `https://www.pexels.com/photo/${id}/`;

export const photos = {
  trainingSession: {
    src: withBase("/images/formacao-sessao.webp"),
    width: 1600,
    height: 1067,
    alt: "Profissionais de saúde numa sessão de formação prática, reunidos à volta de uma maca de simulação.",
    credit: "Sahil Singh / Pexels",
    source: pexels(35645519),
    license: "Pexels License",
    status: "placeholder-validar-licenca",
  },
  simulation: {
    src: withBase("/images/formacao-simulacao.webp"),
    width: 1672,
    height: 941,
    alt: "Ilustração gerada por IA: numa unidade de cuidados intensivos, uma enfermeira inclina-se junto à cama de um doente ventilado, enquanto colegas trabalham ao fundo junto de monitores e equipamento.",
    credit: "Imagem gerada por IA",
    source: "",
    license: "Gerada por IA",
    status: "placeholder-validar-licenca",
  },
  closeness: {
    src: withBase("/images/equipa-proximidade.webp"),
    width: 1280,
    height: 960,
    alt: "Ilustração gerada por IA: quatro profissionais de saúde de bata conversam à volta de uma mesa alta, com uma unidade de cuidados intensivos ao fundo.",
    credit: "Imagem gerada por IA",
    source: "",
    license: "Gerada por IA",
    status: "placeholder-validar-licenca",
  },
  groupLearning: {
    src: withBase("/images/aprendizagem-grupo.webp"),
    width: 1448,
    height: 1086,
    alt: "Ilustração gerada por IA: uma enfermeira ensina uma técnica num manequim de simulação, observada por dois colegas que sorriem.",
    credit: "Imagem gerada por IA",
    source: "",
    license: "Gerada por IA",
    status: "placeholder-validar-licenca",
  },
  auditorium: {
    src: withBase("/images/auditorio.webp"),
    width: 1600,
    height: 1067,
    alt: "Plateia sentada num auditório a assistir a uma apresentação.",
    credit: "Atlantic Ambience / Pexels",
    source: pexels(9275222),
    license: "Pexels License",
    status: "placeholder-validar-licenca",
  },
} satisfies Record<string, Photo>;
