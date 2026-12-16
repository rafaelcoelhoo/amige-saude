/**
 * Todos os valores ainda por confirmar estão centralizados aqui.
 * Um valor entre parênteses retos (ex.: "[IBAN_PLACEHOLDER]") é tratado como placeholder
 * pelos componentes: é sinalizado visualmente e os links não são ativados.
 */
export const placeholders = {
  eventGoogleFormsUrl: "[EVENT_GOOGLE_FORMS_URL]",
  membershipGoogleFormsUrl: "[MEMBERSHIP_GOOGLE_FORMS_URL]",
  iban: "[IBAN_PLACEHOLDER]",
  accountHolder: "[ACCOUNT_HOLDER_PLACEHOLDER]",
  paymentInstructions: "[PAYMENT_INSTRUCTIONS_PLACEHOLDER]",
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
