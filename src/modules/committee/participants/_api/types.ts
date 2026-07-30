import { ApiResponse } from "@/modules/committee/_api/types";

// Domain type — created participant returned after a successful creation
export interface CreatedParticipant {
  committeeParticipantId: number;
  name: string;
  email: string;
  roleId: number;
  type: "asistente" | "testigo" | "firmante";
  canSign: boolean;
  origin: "externo";
  role: string;
}

/** Valid role name values for committee participants */
type ParticipantsRoleValues =
  | "Analista"
  | "Secretario"
  | "Dirección"
  | "Consejero Interno"
  | "Consejero Externo"
  | "Presidente";

/** A participant in the committee participants list (API response) */
export interface CommitteeParticipantListItemResponse {
  CommitteeParticipantId: number;
  Name: string;
  Email: string;
  Type: { Id: number; Name: "Interno" | "Externo" };
  Role: { Id: number; Name: ParticipantsRoleValues };
  IsActive: boolean;
}

/** Paginated list wrapper for participants (API response) */
export type CommitteeParticipantsListResponse =
  ApiResponse<CommitteeParticipantListItemResponse>;

/** Aggregated statistics for committee participants (API response) */
export interface CommitteeParticipantsStatisticsResponse {
  Total: number;
  Internal: number;
  External: number;
  Active: number;
}

/** A participant in the committee participants list (domain model) */
export interface CommitteeParticipantListItem {
  committeeParticipantId: number;
  name: string;
  email: string;
  type: { id: number; name: "Interno" | "Externo" };
  role: { id: number; name: ParticipantsRoleValues };
  isActive: boolean;
}

/** Aggregated statistics for committee participants (domain model) */
export interface CommitteeParticipantsStatistics {
  total: number;
  internal: number;
  external: number;
  active: number;
}
