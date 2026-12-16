export type Member = { role: string; name: string; memberNo: string };
export type Body = { numeral: string; title: string; members: Member[] };

/** Composição oficial dos órgãos sociais — não alterar sem validação. */
export const governingBodies: Body[] = [
  {
    numeral: "I",
    title: "Mesa da Assembleia Geral",
    members: [
      { role: "Presidente", name: "Ana Margarida Rodrigues Fernandes", memberNo: "Sócia n.º 37" },
      { role: "Secretária", name: "Maria Manuela Ribeiro Alves", memberNo: "Sócia n.º 6" },
    ],
  },
  {
    numeral: "II",
    title: "Direção",
    members: [
      { role: "Presidente", name: "Paula Maria Oliveira Fernandes Ferreira", memberNo: "Sócia n.º 19" },
      { role: "Vice-Presidente", name: "Domingos António Rodrigues Malta", memberNo: "Sócio n.º 2" },
      { role: "Tesoureira", name: "Maria Ana Canelas", memberNo: "Sócia n.º 32" },
    ],
  },
  {
    numeral: "III",
    title: "Conselho Fiscal",
    members: [
      { role: "Presidente", name: "Daniel Filipe Valente Cardoso", memberNo: "Sócio n.º 5" },
      { role: "Vogal", name: "Paulo José Roque Marçal", memberNo: "Sócio n.º 30" },
      { role: "Vogal", name: "Joana Filipa Oliveira Tavares", memberNo: "Sócia n.º 8" },
    ],
  },
  {
    numeral: "IV",
    title: "Conselho Científico",
    members: [
      { role: "Presidente", name: "Maria Isabel Pires Jesus Pereira", memberNo: "Sócia n.º 9" },
      { role: "Vogal", name: "Jorge Santos Morais", memberNo: "Sócio n.º 10" },
    ],
  },
];
