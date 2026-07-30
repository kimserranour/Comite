// API Response types (PascalCase from backend)
export interface CommitteeCaseAuditLogResponse {
  CommitteeCaseAuditLogId: number;
  EventType: { Id: number; Name: string };
  CreatedBy: { Id: number; Name: string } | null;
  Description: string;
  Responsible: string;
  CreatedAt: string;
}

// Domain types (camelCase for internal use)
export interface CommitteeCaseAuditLog {
  committeeCaseAuditLogId: number;
  eventType: { id: number; name: string };
  createdBy: { id: number; name: string } | null;
  description: string;
  responsible: string;
  createdAt: string;
}

/** Numeric IDs for audit event types — used when fetching audit logs */
export const AUDIT_EVENT_TYPE_IDS = {
  IN_SIGNATURE: 6,
  CASE_RESOLVED: 8,
} as const;

/** Maps event type ID to the step key used in the timeline */
export const EVENT_TYPE_ID_TO_LOGBOOK_STEP: Record<number, LogbookStepKey> = {
  1: "case_added_to_committee",
  2: "case_assigned_to_session",
  3: "session_started",
  4: "pending_dictamen",
  5: "resolution_registered",
  6: "in_signature",
  7: "signature_registered",
  8: "case_resolved",
  9: "case_delivered",
  10: "document_attached",
  11: "document_deleted",
  12: "message_published",
  13: "email_forwarded",
  14: "case_removed_from_session",
};

// Keys for each step in the logbook workflow
export type LogbookStepKey =
  | "case_added_to_committee"
  | "case_assigned_to_session"
  | "session_started"
  | "pending_dictamen"
  | "resolution_registered"
  | "in_signature"
  | "signature_registered"
  | "case_resolved"
  | "case_delivered"
  | "document_attached"
  | "document_deleted"
  | "message_published"
  | "email_forwarded"
  | "case_removed_from_session";

export interface CommitteeCaseLogSummaryResponse {
  LogsCount: number;
  Signed: number;
  ElapsedTime: string;
}

export interface CommitteeCaseLogSummary {
  logsCount: number;
  signed: number;
  elapsedTime: string;
}
