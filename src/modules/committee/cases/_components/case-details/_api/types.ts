/** URL search param name for the active detail tab */
export const CASE_DETAIL_TAB_PARAM = "tab" as const;

/** Available tabs in the case detail sheet */
export const CASE_DETAIL_TABS = [
  { value: "resumen", label: "Resumen" },
  { value: "sesion", label: "Sesión" },
  { value: "dictamen", label: "Dictamen" },
  { value: "documentos", label: "Documentos" },
  { value: "firmas", label: "Firmas" },
  { value: "conversacion", label: "Conversación" },
  { value: "bitacoras", label: "Bitácoras" },
] as const;

/**
 * Full committee case detail from the backend.
 * Contains nested entities: status, session, avals, participants, cards.
 */
export interface CommitteeCaseDetailResponse {
  CommitteeCaseId: number;
  Folio: string;
  DictamenStatus: { Id: number; Name: string } | null;
  ResolutionStatus: { Id: number; Name: string } | null;
  Session: { Id: number; Name: string } | null;
  ClientName: string;
  Scope: "Individual" | "Grupo";
  AnalysisType: string;
  TotalAmount: number;
  FinancingValue: number;
  Classification: string;
  AnalystName: string;
  EkatenaPassword: string | null;
  CommitteeEntryDate: string;
  AnalystConclusion: string | null;
  ResolutionComment: string | null;
  Place: string;
  GeneratedAt: string;
  DocumentCount: number;
  Avals: CommitteeCaseAvalResponse[] | null;
  LineCreditFolio: string | null;
  LineCreditAmount: number | null;
  LineCreditAvailable: number | null;
  Participants: CommitteeCaseParticipantResponse[];
  Cards: CommitteeCaseCardResponse[];
  IsLineCredit: boolean;
}

/** Aval (guarantor) attached to a committee case */
export interface CommitteeCaseAvalResponse {
  AvalId: number;
  FullName: string;
  HouseValue: number | null;
}

/** Participant (committee member) with role and type */
export interface CommitteeCaseParticipantResponse {
  Name: string | null;
  Email: string | null;
  Role: { Id: number; Name: string };
  Type: { Id: number; Name: string };
  IsAssistant: boolean;
  IsSigner: boolean;
}

/** Asset/card detail for a quote within the case */
export interface CommitteeCaseCardResponse {
  CardId: number;
  QuoteId: number | null;
  AssetTypeName: string | null;
  AssetDescription: string | null;
  InvoiceValue: number | null;
  Rent: number | null;
  PaymentTerms: number | null;
  Rate: number | null;
  ResidualValue: number | null;
  Commission: number | null;
  InitialPayment: number | null;
}

/**
 * Full committee case detail for UI consumption.
 * Transformed from CommitteeCaseDetailResponse with camelCase field names.
 */
export interface CommitteeCaseDetail {
  committeeCaseId: number;
  folio: string;
  dictamenStatus: { id: number; name: string } | null;
  resolutionStatus: { id: number; name: string } | null;
  session: { id: number; name: string } | null;
  ekatenaPassword: string | null;
  clientName: string;
  scope: "Individual" | "Grupo";
  analysisType: string;
  totalAmount: number;
  financingValue: number;
  classification: string;
  analystName: string;
  committeeEntryDate: string;
  analystConclusion: string | null;
  resolutionComment: string | null;
  place: string;
  generatedAt: string;
  documentCount: number;
  avals: CommitteeCaseAval[] | null;
  lineCreditFolio: string | null;
  lineCreditAmount: number | null;
  lineCreditAvailable: number | null;
  participants: CommitteeCaseParticipant[];
  cards: CommitteeCaseCard[];
  isLineCredit: boolean;
}

/** Aval (guarantor) — domain shape */
export interface CommitteeCaseAval {
  avalId: number;
  fullName: string;
  houseValue: number | null;
}

/** Participant (committee member) — domain shape */
export interface CommitteeCaseParticipant {
  name: string | null;
  email: string | null;
  role: { id: number; name: string };
  type: { id: number; name: string };
  isAssistant: boolean;
  isSigner: boolean;
}

/** Asset/card detail — domain shape */
export interface CommitteeCaseCard {
  cardId: number;
  quoteId: number | null;
  assetTypeName: string | null;
  assetDescription: string | null;
  invoiceValue: number | null;
  rent: number | null;
  paymentTerms: number | null;
  rate: number | null;
  residualValue: number | null;
  commission: number | null;
  initialPayment: number | null;
}
