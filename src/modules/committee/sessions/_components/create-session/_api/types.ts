/** Participant type options for session attendance */
export type ParticipantType = "asistente" | "testigo" | "firmante";

/**
 * Form values for the session details section (type, classification, date/time, meeting link).
 * Used in the session creation and email preview forms.
 */
export interface SessionDetailsValues {
  /** Session type ID (1 = En línea, 2 = Virtual, 3 = Presencial) */
  sessionType: number;
  /** Case size classification: true = Mayor, false = Menor */
  classification: boolean;
  /** Scheduled date in YYYY-MM-DD format */
  date: string;
  /** Scheduled time in hh:mm A format */
  time: string;
  /** Optional meeting link (video call URL) */
  meetingLink?: string;
  /** Session folio (assigned by the backend or "Sin folio asignado") */
  folio: string;
}

/** Session type option with display metadata for the type selector UI */
export interface SessionTypeOption {
  value: number;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

/** Participant entry for the create session payload */
type Participants = {
  CommitteeParticipantId: number;
  IsAssistant: boolean;
  IsSigner: boolean;
};

/** Request payload for creating a new committee session */
export interface CreatedSession {
  Type: { Id: number };
  IsMayor: boolean;
  ScheduledAt: string;
  MeetingLink: string;
  CaseIds: number[];
  Participants: Participants[];
}

/** API response after successfully creating a session */
export interface CreateSessionResponse {
  committeeSessionId: number;
}
