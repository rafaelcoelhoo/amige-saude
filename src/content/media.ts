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
    width: 1600,
    height: 1067,
    alt: "Enfermeira a praticar uma técnica num manequim de simulação durante uma formação.",
    credit: "Sahil Singh / Pexels",
    source: pexels(35645529),
    license: "Pexels License",
    status: "placeholder-validar-licenca",
  },
  closeness: {
    src: withBase("/images/equipa-proximidade.webp"),
    width: 1600,
    height: 1067,
    alt: "Um médico e uma enfermeira conversam e sorriem num corredor.",
    credit: "RDNE Stock project / Pexels",
    source: pexels(6129450),
    license: "Pexels License",
    status: "placeholder-validar-licenca",
  },
  groupLearning: {
    src: withBase("/images/aprendizagem-grupo.webp"),
    width: 1600,
    height: 1067,
    alt: "Grupo de profissionais de saúde a aprender em conjunto com um modelo anatómico de treino.",
    credit: "Duy Tân Đại học / Pexels",
    source: pexels(30902100),
    license: "Pexels License",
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
