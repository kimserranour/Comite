/** A participant in a committee session (API response) */
export interface CommitteeSessionDetailParticipantResponse {
  CommitteeParticipantId: number;
  Name: string;
  Email: string;
  Type: { Id: number; Name: string };
  Role: { Id: number; Name: string };
  IsAssistant: boolean;
  IsSigner: boolean;
}

/** A case associated with a committee session (API response) */
export interface CommitteeSessionDetailCaseResponse {
  CommitteeCaseId: number;
  Folio: string;
  ClientName: string;
  Scope: "Individual" | "Grupo";
  TotalAmount: number;
  FinancingValue: number;
}

/** Aggregated statistics for a committee session (API response) */
export interface CommitteeSessionDetailStatisticsResponse {
  CaseCount: number;
  AssistantCount: number;
  SignerCount: number;
  WitnessCount: number;
}

/** Full detail of a committee session returned by the API */
export interface CommitteeSessionDetailResponse {
  CommitteeSessionId: number;
  Folio: string;
  Type: { Id: number; Name: string };
  IsMayor: boolean;
  ScheduledAt: string;
  MeetingLink: string | null;
  EmailsSent: boolean;
  Status: { Id: number; Name: string };
  Statistics: CommitteeSessionDetailStatisticsResponse;
  Participants: CommitteeSessionDetailParticipantResponse[];
  Cases: CommitteeSessionDetailCaseResponse[];
}

/** A participant in a committee session (domain model) */
export interface SessionParticipant {
  committeeParticipantId: number;
  name: string;
  email: string;
  type: { id: number; name: string };
  role: { id: number; name: string };
  isAssistant: boolean;
  isSigner: boolean;
}

/** A case associated with a committee session (domain model) */
export interface SessionCase {
  committeeCaseId: number;
  folio: string;
  clientName: string;
  scope: "Individual" | "Grupo";
  totalAmount: number;
  financingValue: number;
}

/** Aggregated statistics for a committee session (domain model) */
export interface SessionStatistics {
  caseCount: number;
  assistantCount: number;
  signerCount: number;
  witnessCount: number;
}

/** Full detail of a committee session (domain model) */
export interface Session {
  committeeSessionId: number;
  folio: string;
  type: { id: number; name: string };
  isMayor: boolean;
  scheduledAt: string;
  meetingLink: string | null;
  emailsSent: boolean;
  status: { id: number; name: string };
  statistics: SessionStatistics;
  participants: SessionParticipant[];
  cases: SessionCase[];
}
