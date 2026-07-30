/** Participant type options used in dropdown filters and forms */
export const PARTICIPANT_TYPE_OPTIONS = [
  { value: "asistente", label: "Asistente" },
  { value: "testigo", label: "Testigo" },
  { value: "firmante", label: "Firmante" },
] as const;

/** Role options for committee participants */
export const ROLE_OPTIONS = [
  { value: 1, label: "Analista" },
  { value: 2, label: "Secretario" },
  { value: 3, label: "Dirección" },
  { value: 4, label: "Consejero interno" },
  { value: 5, label: "Consejero externo" },
  { value: 6, label: "Presidente" },
] as const;
