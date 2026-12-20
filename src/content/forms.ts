import { placeholders } from "./placeholders";

export const forms = {
  event: {
    url: placeholders.eventGoogleFormsUrl,
    label: "Inscreve-te no Intensivamente",
    description: "Formulário de inscrição no Intensivamente (Google Forms)",
  },
  membership: {
    url: placeholders.membershipGoogleFormsUrl,
    label: "Seja nosso sócio",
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
    "Ser sócio da AMIGE é fazer parte de uma comunidade de profissionais que partilham o interesse pela medicina intensiva e pela melhoria dos cuidados à pessoa em situação crítica.",
  membershipHow: "A adesão é feita através de um formulário online, separado da inscrição no evento.",
} as const;
