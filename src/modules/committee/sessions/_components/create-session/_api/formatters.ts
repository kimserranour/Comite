import { MapPin, Video, VideoOff } from "lucide-react";

import {
  ParticipantType,
  SessionDetailsValues,
  SessionTypeOption,
} from "./types";

/** Maps participant type keys to their Spanish display labels */
export const TYPE_LABELS: Record<ParticipantType, string> = {
  asistente: "Asistente",
  testigo: "Testigo",
  firmante: "Firmante",
};

/** Participant type filter/selection options for forms */
export const PARTICIPANT_TYPE_OPTIONS = [
  { value: "asistente", label: "Asistente" },
  { value: "testigo", label: "Testigo" },
  { value: "firmante", label: "Firmante" },
] as const;

/** Numeric enum values for session types */
export const SESSION_TYPE_VALUES = {
  EN_LINEA: 1,
  VIRTUAL: 2,
  PRESENCIAL: 3,
} as const;

/** Boolean mapping for case size classification */
export const CLASSIFICATION_VALUES = {
  MENOR: false,
  MAYOR: true,
} as const;

/** Session type options with display metadata for the session type selector */
export const SESSION_TYPES: SessionTypeOption[] = [
  {
    value: SESSION_TYPE_VALUES.EN_LINEA,
    label: "En linea",
    icon: Video,
    description: "Sesion con transmision en vivo",
  },
  {
    value: SESSION_TYPE_VALUES.VIRTUAL,
    label: "Virtual",
    icon: VideoOff,
    description: "Reunion por videollamada",
  },
  {
    value: SESSION_TYPE_VALUES.PRESENCIAL,
    label: "Presencial",
    icon: MapPin,
    description: "Encuentro fisico",
  },
] as const;

/** Default form values used when creating a new session without prior data */
export const mockSessionDetailsDefaultValues: SessionDetailsValues = {
  sessionType: undefined as unknown as number,
  classification: undefined as unknown as boolean,
  date: "",
  time: "",
  meetingLink: "",
  folio: "Sin folio asignado",
};

/**
 * Returns a human-readable label for a session type enum value.
 * Returns "--" for 0, undefined for unknown values.
 */
export function getSessionTypeLabel(sessionType: number): string | undefined {
  if (sessionType === SESSION_TYPE_VALUES.VIRTUAL) return "Virtual";
  if (sessionType === SESSION_TYPE_VALUES.PRESENCIAL) return "Presencial";
  if (sessionType === SESSION_TYPE_VALUES.EN_LINEA) return "En línea";
  if (sessionType === 0) return "--";
  return undefined;
}

/**
 * Formats a number as MXN currency using Intl.NumberFormat.
 * Used for displaying financed amounts in the email preview.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);
}
