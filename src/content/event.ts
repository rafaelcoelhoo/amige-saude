import { placeholders } from "./placeholders";
import { withBase } from "@/lib/base-path";

/**
 * Fonte: "Intensivamente_2027.pdf" — PROGRAMA PROVISÓRIO (AMIGE + SMIP ULSGE).
 * Nada aqui foi inventado; o que não consta do PDF está marcado como placeholder.
 */

export type Talk = { number: string; title: string; speaker: string; summary: string };
export type Panel = {
  id: string;
  number: string;
  time: string;
  title: string;
  question: string;
  moderators: string[];
  talks: Talk[];
  /** Cores por painel, tal como no PDF (acento em fundo claro / em fundo escuro). */
  accent: { onLight: string; onDark: string };
};
export type ScheduleItem = {
  time: string;
  label: string;
  detail?: string;
  panelId?: string;
  kind: "logistics" | "panel" | "plenary" | "break";
};
export type Workshop = {
  id: string;
  title: string;
  date: string;
  phase: string;
  time: string;
  price: string;
  capacity?: string;
  location: string;
};

export const event = {
  name: "Intensivamente",
  /** O nome surge sempre com reticências na identidade do evento. */
  nameSuffix: "...",
  edition: "I Reunião Inter-Unidades de Cuidados Críticos da ULSGE",
  tagline: ["Different units. Different languages.", "One shared purpose. One critical care team."],
  status: "Programa provisório",
  dateLabel: "19 de fevereiro de 2027",
  dateShort: "19 FEV 2027",
  dateISO: "2027-02-19",
  dayNumber: "19",
  monthYear: "fevereiro 2027",
  hours: "08h15 — 18h00",
  venue: "Pavilhão Multimeios de Espinho",
  city: "Espinho",
  workshopsLabel: "Workshops a 18 e 20 de fevereiro",
  workshopsRange: "18 — 20 FEV",
  poweredBy: "AMIGE | SMIP ULSGE",
  description: placeholders.eventDescription,
  objectives: placeholders.eventObjectives,
  targetAudience: placeholders.eventTargetAudience,
  /** PDF oficial fornecido (programa provisório). Validar se pode ser publicado. */
  programPdf: { url: withBase("/docs/intensivamente-2027-programa-provisorio.pdf"), size: "500 KB" },
  image: {
    poster: { src: withBase("/images/intensivamente-cartaz.webp"), width: 1086, height: 1448 },
    knot: { src: withBase("/images/intensivamente-no.webp"), width: 1086, height: 720 },
    alt: "Ilustração do Intensivamente: cordas de várias cores entrelaçadas num nó, sobre fundo azul-noite.",
    background: "#010137",
  },
  fees: {
    title: "Inscrições na reunião",
    date: "19 FEV",
    items: [
      { label: "Sócios AMIGE", price: "25 €" },
      { label: "Não sócios da AMIGE", price: "35 €" },
    ],
    note: "Para participar nos workshops, é obrigatória a inscrição na reunião.",
  },
} as const;

export const schedule: ScheduleItem[] = [
  { time: "08h15", label: "Receção e acolhimento", kind: "logistics" },
  { time: "08h45", label: "Sessão de abertura", kind: "logistics" },
  { time: "09h00–10h15", label: "Brain on the Edge", panelId: "painel-01", kind: "panel" },
  { time: "10h15–10h45", label: "Intervalo", kind: "break" },
  { time: "10h45–12h15", label: "Heart Under Pressure", panelId: "painel-02", kind: "panel" },
  { time: "12h15–12h45", label: "The Human Factor", detail: "Prof. Dr. Roberto Roncon", kind: "plenary" },
  { time: "12h45–14h00", label: "Almoço", kind: "break" },
  { time: "14h00–15h15", label: "Too Sick for Recovery?", panelId: "painel-03", kind: "panel" },
  { time: "15h15–15h45", label: "Intervalo", kind: "break" },
  { time: "15h45–16h45", label: "Right Care, Right Place", panelId: "painel-04", kind: "panel" },
  { time: "16h45–17h15", label: "The Final Decision", kind: "plenary" },
  { time: "17h15–17h45", label: "Apresentação das 3 melhores comunicações", kind: "logistics" },
  { time: "18h00", label: "Encerramento", kind: "logistics" },
];

export const panels: Panel[] = [
  {
    id: "painel-01",
    number: "01",
    time: "09h00–10h15",
    title: "Brain on the Edge",
    question: "When every second matters, are we ready?",
    moderators: ["Prof. Dra. Elisabete Monteiro", "Enf. Domingos Malta"],
    accent: { onLight: "#1F5BC9", onDark: "#6FA2FF" },
    talks: [
      {
        number: "01",
        title: "Time is brain: from stroke alert to critical care.",
        speaker: "Dr. Pedro Barros",
        summary: "Via Verde AVC: a resposta atempada e o envolvimento multidisciplinar",
      },
      {
        number: "02",
        title: "Beyond recanalization: the brain team.",
        speaker: "Dr. João Francisco",
        summary: "Da intervenção à gestão do doente neurocrítico por equipa multidisciplinar.",
      },
      {
        number: "03",
        title: "Act before it's too late: when should the neurosurgeon be involved?",
        speaker: "Dr. Mário Resende",
        summary: "Conseguimos prever a necessidade de intervenção?",
      },
      {
        number: "04",
        title: "Neurocritical nursing: every detail matters.",
        speaker: "Enf.ª Juliana Campos",
        summary:
          "Competências diferenciadas de enfermagem, avaliação neurológica, neuroproteção e resposta à deterioração.",
      },
    ],
  },
  {
    id: "painel-02",
    number: "02",
    time: "10h45–12h15",
    title: "Heart Under Pressure",
    question: "When the heart fails, who takes the lead?",
    moderators: ["Prof. Dr. Roberto Roncon", "Dra. Paula Fernandes"],
    accent: { onLight: "#0B7A80", onDark: "#3DD6DC" },
    talks: [
      {
        number: "01",
        title: "Shock alert: are we ready?",
        speaker: "Dra. Marisa Silva",
        summary: "O olhar do Cardiologista: choque cardiogénico, uma resposta diferenciada e multidisciplinar.",
      },
      {
        number: "02",
        title: "After heart surgery: does the intensivist make a difference?",
        speaker: "Prof. Dr. Paulo Neves",
        summary:
          "Do lado da Cirurgia Cardiotorácica: o contributo do intensivista no pós-operatório de cirurgia cardíaca.",
      },
      {
        number: "03",
        title: "One patient, one journey.",
        speaker: "Dra. Diana Aguiar",
        summary: "A visão do Intensivista: articular equipas, unidades e decisões nos cuidados críticos cardíacos.",
      },
      {
        number: "04",
        title: "One patient, different teams.",
        speaker: "Enf.ª Raquel Coelho",
        summary: "Pela Enfermagem: o mesmo doente, diferentes equipas e unidades — a continuidade de cuidados.",
      },
    ],
  },
  {
    id: "painel-03",
    number: "03",
    time: "14h00–15h15",
    title: "Too Sick for Recovery?",
    question: "Between the OR and the ICU: who really needs critical care?",
    moderators: ["Dra. Carla Bentes", "Enf. Daniel Valente"],
    accent: { onLight: "#7A2DC0", onDark: "#B98CFF" },
    talks: [
      {
        number: "01",
        title: "Before the knife: can we predict who needs the ICU?",
        speaker: "Dra. Ana Canelas",
        summary:
          "Estratificação do risco, avaliação pré-operatória conjunta, otimização do doente e planeamento dos cuidados pós-operatórios.",
      },
      {
        number: "02",
        title: "PACU or ICU? The decision that matters.",
        speaker: "Dra. Susana Simões",
        summary:
          "Critérios de admissão, permanência e transferência; níveis de vigilância e necessidade de suporte de órgão.",
      },
      {
        number: "03",
        title: "Pain is not just a number: when pain derails recovery.",
        speaker: "Dra. Ana Martins",
        summary: "Avaliação multidimensional, analgesia multimodal e articulação com a Unidade de Dor Aguda.",
      },
      {
        number: "04",
        title: "Handover or hangover? What gets lost in transition?",
        speaker: "Enf. Jorge Morais",
        summary: "Comunicação estruturada, transferência segura, informação crítica e responsabilidade partilhada.",
      },
    ],
  },
  {
    id: "painel-04",
    number: "04",
    time: "15h45–16h45",
    title: "Right Care, Right Place",
    question: "Choosing the right level of care, at the right time.",
    moderators: ["Dra. Ana Isabel Paixão", "Enf.ª Manuela Alves"],
    accent: { onLight: "#A84B05", onDark: "#FFAA4D" },
    talks: [
      {
        number: "01",
        title: "Beyond intensive care: the role of intermediate medical care units.",
        speaker: "Dra. Margarida Correia",
        summary:
          "A perspetiva da Medicina Interna: O papel das UMI na continuidade de cuidados e na gestão do doente com necessidades acrescidas de monitorização e tratamento.",
      },
      {
        number: "02",
        title: "Palliative care in the critically ill: is the ICU the best place?",
        speaker: "Dr. Ricardo Fernandes",
        summary:
          "Integrar os cuidados paliativos no doente crítico: da Medicina Intensiva à enfermaria e às unidades especializadas.",
      },
      {
        number: "03",
        title: "The conversation we avoid: finding the right words",
        speaker: "Dra. Susana Almeida",
        summary: "Comunicação de prognóstico, incerteza, más notícias, conflitos e expectativas da família",
      },
      {
        number: "04",
        title: "Beyond the monitor: what nurses see that numbers don't.",
        speaker: "Enf.ª Sara Cadima",
        summary:
          "Reconhecer o sofrimento, promover o conforto e a presença terapêutica, defender os interesses do doente e acompanhar a família.",
      },
    ],
  },
];

export const plenaries = [
  {
    id: "human-factor",
    title: "The Human Factor",
    time: "12h15–12h45",
    kind: "Keynote",
    subtitle: "When technical skills are not enough.",
    description: "Liderança sob pressão, segurança psicológica e comunicação em equipas críticas",
    speaker: "Apresentação: Dra. Ana Margarida Fernandes · Preleção: Prof. Dr. Roberto Roncon",
    questions: [
      "Como liderar uma equipa quando a situação clínica se deteriora em segundos?",
      "Como transformar situações críticas, incidentes e quase-incidentes em aprendizagem coletiva?",
      "Como gerir conflitos, fadiga, carga emocional e desgaste sem comprometer a segurança do doente?",
    ],
  },
  {
    id: "final-decision",
    title: "The Final Decision",
    time: "16h45–17h15",
    kind: "Sessão plenária",
    subtitle: "O que vamos fazer de forma diferente amanhã?",
    description:
      "Diferentes unidades, compromissos concretos para melhorar a articulação, a comunicação e a segurança dos doentes.",
    speaker: undefined,
    questions: [],
  },
] as const;

export const workshops: Workshop[] = [
  {
    id: "ws-acessos-vasculares",
    title: "Curso de acessos vasculares periféricos ecoguiados",
    date: "18 FEV",
    phase: "Pré-congresso",
    time: "09h00–13h00",
    price: "50 €",
    capacity: "Máximo 20 participantes",
    location: "SMIP-ULSGE",
  },
  {
    id: "ws-ecografia-toracica",
    title: "Curso de ecografia torácica",
    date: "18 FEV",
    phase: "Pré-congresso",
    time: "14h00–18h00",
    price: "50 €",
    capacity: "Máximo 20 participantes",
    location: "SMIP-ULSGE",
  },
  {
    id: "ws-neuromonitorizacao",
    title: "Curso de neuromonitorização não invasiva",
    date: "20 FEV",
    phase: "Pós-congresso",
    time: "09h00–13h00",
    price: "25 €",
    capacity: "Máximo 40 participantes",
    location: "Pavilhão Multimeios de Espinho",
  },
  {
    id: "ws-nutricao",
    title: "Curso de nutrição clínica no doente cirúrgico",
    date: "20 FEV",
    phase: "Pós-congresso",
    time: "09h00–13h00",
    price: "25 €",
    capacity: "Máximo 50 participantes",
    location: "Pavilhão Multimeios de Espinho",
  },
  {
    id: "ws-reabilitacao",
    title: "Curso de reabilitação básica respiratória",
    date: "20 FEV",
    phase: "Pós-congresso",
    time: "09h00–13h00",
    price: "25 €",
    capacity: "Máximo 20 participantes",
    location: "SMIP",
  },
];

export const organization = {
  organizers: ["Serviço de Medicina Intensiva Polivalente ULSGE", "AMIGE - Associação Medicina Intensiva Gaia Espinho"],
  president: "Dra. Paula Fernandes",
  scientificCommittee: [
    "Ana Canelas",
    "Ana Isabel Paixão",
    "Ana Margarida Fernandes",
    "Domingos Malta",
    "João Francisco",
    "Joana Vila Pouca",
    "Jorge Morais",
    "Juliana Campos",
    "Manuela Alves",
    "Margarida Carvalho",
    "Paula Fernandes",
    "Raquel Coelho",
  ],
  organizingCommittee: [
    "Ana Josefina Marques",
    "Cátia Valente",
    "Daniel Valente",
    "Elsa Meireles",
    "Érico Costa",
    "Inês Costa",
    "Isabel Jesus Pereira",
    "Joana Cepeda",
    "Joana Tavares",
    "João Oliveira",
    "Marta Pais",
    "Rafael Silva",
    "Sandra Breia",
    "Sara Pipa",
  ],
} as const;

/** Facto do PDF (p. 8) usado na secção de sócios. */
export const memberFeeFact = `No ${event.name}, a inscrição na reunião é de ${event.fees.items[0].price} para sócios AMIGE e de ${event.fees.items[1].price} para não sócios.`;

export const panelById = (id?: string) => panels.find((p) => p.id === id);
