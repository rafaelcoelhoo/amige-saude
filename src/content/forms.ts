import { placeholders } from "./placeholders";

export const forms = {
  event: {
    url: placeholders.eventGoogleFormsUrl,
    label: "Inscreve-te no Intensivamente",
    description: "Formulário de inscrição no Intensivamente (Google Forms)",
  },
  membership: {
    url: placeholders.membershipGoogleFormsUrl,
    label: "Sê nosso sócio",
    description: "Formulário de adesão à AMIGE (Google Forms)",
  },
} as const;

export const payment = {
  method: "Transferência bancária",
  iban: placeholders.iban,
  accountHolder: placeholders.accountHolder,
  instructions: placeholders.paymentInstructions,
} as const;

/**
 * Textos de apoio PROPOSTOS (não oficiais) para as secções de inscrição e sócios.
 * Não incluem condições, quotas ou benefícios — apenas factos do programa (PDF).
 */
export const copy = {
  registrationIntro:
    "A inscrição no Intensivamente é feita através de um formulário online. O pagamento é efetuado por transferência bancária, com os dados indicados abaixo.",
  membershipIntro:
    "Fazer parte da AMIGE é juntar-te a uma comunidade de profissionais que acredita na formação, na investigação e na partilha de conhecimento em medicina intensiva.",
  membershipHow: "A adesão é feita através de um formulário online, separado da inscrição no evento.",
} as const;
