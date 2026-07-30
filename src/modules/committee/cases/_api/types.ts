// Domain and API types for Committee Cases module
// Two parallel hierarchies: Domain (camelCase) and API Response (PascalCase)

import { ApiResponse } from "@/modules/committee/_api/types";

// ENUMS
/** Possible status values for a committee case */
export type CommitteeStatusValues =
  | "Pendiente de sesión"
  | "En sesión"
  | "Pendiente dictamen"
  | "En firma"
  | "Resuelto"
  | "Entregado";

/** Possible resolution outcomes for a committee case */
export type CommitteeResolutionValues =
  | "Condicionado"
  | "Autorizado"
  | "No autorizado"
  | "Rechazado"
  | "Cancelado";

/**
 * A single committee case item in the list view.
 * Represents the internal domain shape used throughout the UI.
 */
export interface CommitteeCaseListItem {
  committeeCaseId: number;
  folio: string;
  clientName: string;
  analysisType: "Tradicional" | "Ekatena" | "Mixto";
  scope: "Individual" | "Grupo";
  totalAmount: number;
  financingValue: number;
  classification: "MAYOR" | "MENOR";
  analystName: string;
  dictamenStatus: { id: number; name: CommitteeStatusValues } | null;
  resolutionStatus: { id: number; name: CommitteeResolutionValues } | null;
  session: { id: number; name: string } | null;
  committeeEntryDate: string;
  elapsedTime: string;
  resolvedAt: string | null;
  deliveredAt: string | null;
  signedCount: number;
  totalSigners: number;
  isLineCredit: boolean;
}

/**
 * API response shape for a single committee case item.
 * Field names match the backend contract exactly (PascalCase).
 */
export interface CommitteeCaseListItemResponse {
  CommitteeCaseId: number;
  Folio: string;
  ClientName: string;
  AnalysisType: "Tradicional" | "Ekatena" | "Mixto";
  Scope: "Individual" | "Grupo";
  TotalAmount: number;
  FinancingValue: number;
  Classification: "MAYOR" | "MENOR";
  AnalystName: string;
  DictamenStatus: { Id: number; Name: CommitteeStatusValues } | null;
  ResolutionStatus: { Id: number; Name: CommitteeResolutionValues } | null;
  Session: { Id: number; Name: string } | null;
  CommitteeEntryDate: string;
  ElapsedTime: string;
  ResolvedAt: string | null;
  DeliveredAt: string | null;
  SignedCount: number;
  TotalSigners: number;
  IsLineCredit: boolean;
}

/** Wrapped response from the backend list endpoint */
export type CommitteeCasesListResponse =
  ApiResponse<CommitteeCaseListItemResponse>;

/**
 * Aggregated case counts per status — used for KPI cards.
 * Domain shape (camelCase).
 */
export interface CommitteeCaseStatistics {
  pendingSessionCount: number;
  inSessionCount: number;
  pendingResolutionCount: number;
  inSigningCount: number;
  resolvedCount: number;
  deliveredCount: number;
}

/**
 * Aggregated case counts per status — API response shape (PascalCase).
 */
export interface CommitteeCaseStatisticsResponse {
  PendingSessionCount: number;
  InSessionCount: number;
  PendingResolutionCount: number;
  InSigningCount: number;
  ResolvedCount: number;
  DeliveredCount: number;
}

interface DictamenStatusResponse {
  id: number;
  name: string;
}

export interface CommitteeCaseStatusResponse {
  dictamenStatus: DictamenStatusResponse;
}

interface DictamenStatus {
  id: number;
  name: string;
}

export interface CommitteeCaseStatus {
  dictamenStatus: DictamenStatus;
}
