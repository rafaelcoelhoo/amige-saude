/**
 * Todos os valores ainda por confirmar estão centralizados aqui.
 * Um valor entre parênteses retos (ex.: "[IBAN_PLACEHOLDER]") é tratado como placeholder
 * pelos componentes: é sinalizado visualmente e os links não são ativados.
 */
export const placeholders = {
  eventGoogleFormsUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdutCvM7E67oEF1Bbya3rMV9CjRT_nBJLcOmnvdwY52cQDpKQ/viewform",
  membershipGoogleFormsUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc7Jpn2MXiU7blFnkxWO1E1sBgPzTZkPB6G1T_Vre009CCFyQ/viewform",
  iban: "PT50 0018 0003 6634 8699 0203 1",
  accountHolder: "Associação Medicina Intensiva Gaia Espinho",
  paymentInstructions: "Enviar comprovativo de transferência para geral@amige-saude.pt",
  eventDescription: "[EVENT_DESCRIPTION_PLACEHOLDER]",
  eventObjectives: "[EVENT_OBJECTIVES_PLACEHOLDER]",
  eventTargetAudience: "[EVENT_TARGET_AUDIENCE_PLACEHOLDER]",
  workshopDetails: "[WORKSHOP_DETAILS_PLACEHOLDER]",
  privacyPolicy: "[PRIVACY_POLICY_PLACEHOLDER]",
  termsAndConditions: "[TERMS_AND_CONDITIONS_PLACEHOLDER]",
  accessibilityStatement: "[ACCESSIBILITY_STATEMENT_PLACEHOLDER]",
} as const;

export const isPlaceholder = (value: string | undefined | null): boolean =>
  !value || /^\[[A-Z0-9_]+\]$/.test(value.trim());
