export type CommitteeCaseStatus =
  | "PENDING"
  | "SESION"
  | "RESOLUTION"
  | "SIGNATURE"
  | "RESOLVED"
  | "DELIVERED";

export interface FilterOption {
  label: string;
  value: string;
}

export interface ApiResponse<T> {
  Count: number;
  Data: T[];
}

export interface CommitteeSessionResponse {
  CommitteeSessionId: number;
  Folio: string;
  Type: { Id: number; Name: string };
  IsMayor: boolean;
  ScheduledAt: string;
  CaseCount: number;
  ParticipantCount: number;
  Status: { Id: number; Name: string };
  EmailsSent: boolean;
}

export interface CommitteeSession {
  committeeSessionId: number;
  folio: string;
  type: { id: number; name: string };
  isMayor: boolean;
  scheduledAt: string;
  caseCount: number;
  participantCount: number;
  status: { id: number; name: string };
  emailsSent: boolean;
}

export type CommitteeSessionListResponse =
  ApiResponse<CommitteeSessionResponse>;
