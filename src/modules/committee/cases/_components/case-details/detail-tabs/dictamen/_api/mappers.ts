import {
  formatCurrency,
  formatDate,
} from "@/helpers/formatters";
import type { CommitteeCaseDetail } from "@/modules/committee/cases/_components/case-details/_api/types";

import type { DictamenPdfProps } from "./types";

/** Resolution status IDs that mean "approved" (1=AUTORIZADO, 4=CONDICIONADO) */
const APPROVED_RESOLUTION_IDS = [1, 4];

/** Resolution status IDs that mean "rejected with signatures" (2=NO AUTORIZADO, 5=CANCELADO) */
const REJECTED_SIGNED_RESOLUTION_IDS = [2, 5];

/**
 * Determines if the resolution status represents an approved case.
 * IDs 1 (Autorizado) and 4 (Condicionado) are considered approved.
 */
function isApprovedResolution(resolutionStatusId: number | null): boolean {
  if (resolutionStatusId === null) return false;
  return APPROVED_RESOLUTION_IDS.includes(resolutionStatusId);
}

/**
 * Determines if the resolution status represents a rejected case with signatures.
 * IDs 2 (No Autorizado) and 5 (Cancelado) are considered rejected with signatures.
 */
function isRejectedSignedResolution(
  resolutionStatusId: number | null
): boolean {
  if (resolutionStatusId === null) return false;
  return REJECTED_SIGNED_RESOLUTION_IDS.includes(resolutionStatusId);
}

/**
 * Maps CommitteeCaseDetail to DictamenPdfProps for PDF generation.
 * Extracts operation info from cards, firmantes from participants,
 * and determines approval status from resolutionStatus.
 */
export function mapCaseDetailToDictamenPdf(
  caseDetail: CommitteeCaseDetail
): DictamenPdfProps {
  const isApproved = isApprovedResolution(
    caseDetail.resolutionStatus?.id ?? null
  );

  // Extract signers (participants with IsSigner: true)
  const signers = caseDetail.participants
    .filter((p) => p.isSigner)
    .map((p) => ({
      name: p.name ?? "Sin nombre",
      role: p.role?.name ?? "Sin rol",
      type: p.type?.name ?? "Sin tipo",
    }));

  // Build textCondition - use resolutionComment if available
  const textCondition = caseDetail.resolutionComment
    ? [caseDetail.resolutionComment]
    : "El comité autoriza la operación bajo las condiciones financieras registradas.";

  // Build resultNote based on status
  const resultNote = isApproved
    ? "La operación fue aprobada por el comité conforme a las condiciones presentadas."
    : "La operación fue rechazada por el comité conforme a las condiciones presentadas.";

  // Map status to PDF format
  const status = isApproved ? "APROBADO" : "RECHAZADO";

  // Determine authorization type based on classification
  const authorizationType =
    caseDetail.classification === "MENOR"
      ? "Autorización menor"
      : "Autorización Mayor";

  // Map all cards
  const cards = caseDetail.cards.map((card) => ({
    assetType: card.assetTypeName ?? "N/A",
    assetDescription: card.assetDescription ?? "N/A",
    invoiceValue: card.invoiceValue ?? 0,
    monthlyRent: card.rent ?? 0,
    termMonths: card.paymentTerms ? `${card.paymentTerms} meses` : "N/A",
    annualRate: card.rate ? `${card.rate}%` : "N/A",
    residualValue: card.residualValue ?? 0,
    commission: card.commission ? `${card.commission}%` : "N/A",
    initialPayment: card.initialPayment ?? 0,
  }));

  return {
    folio: caseDetail.folio,
    date: formatDate(caseDetail.committeeEntryDate),
    client: caseDetail.clientName,
    operationType: caseDetail.isLineCredit
      ? "Línea de Crédito"
      : caseDetail.analysisType,
    place: caseDetail.place,
    sessionNumber: caseDetail.session?.name ?? "N/A",
    analyst: caseDetail.analystName,
    cards,
    status,
    authorizationType: authorizationType,
    requiredSignatures: `${signers.length} firmas`,
    resultNote: resultNote,
    conditionsText: textCondition,
    avals:
      caseDetail.avals?.map((a) => ({
        name: a.fullName,
        houseValue: a.houseValue != null ? formatCurrency(a.houseValue) : "N/A",
      })) ?? [],
    lineEvaluation: caseDetail.isLineCredit ? "Sí aplica" : "No aplica",
    authorizedFinalAmount: caseDetail.financingValue ?? 0,
    lineStatus: caseDetail.isLineCredit ? "Vigente" : "N/A",
    signers,
    isCreditLine: caseDetail.isLineCredit,
  };
}

/**
 * Determines which PDF component to use based on case classification and resolution status.
 * - MENOR + approved (id 1 or 4) → CommitteeMinorDictamenPdf
 * - MENOR + rejected with signatures (id 2 or 5) → CommitteeSignedRejectedDictamenPdf
 * - MENOR + rejected (other ids) → CommitteeRejectedDictamenPdf
 * - MAYOR + approved (id 1 or 4) → CommitteeMajorityDictamenPdf
 * - MAYOR + rejected with signatures (id 2 or 5) → CommitteeSignedRejectedDictamenPdf
 * - MAYOR + rejected (other ids) → CommitteeRejectedDictamenPdf
 */
export function getDictamenPdfType(
  classification: string,
  resolutionStatusId: number | null
): "minor" | "majority" | "rejected" | "rejected-signed" {
  if (isApprovedResolution(resolutionStatusId)) {
    return classification === "MENOR" ? "minor" : "majority";
  }

  if (isRejectedSignedResolution(resolutionStatusId)) {
    return "rejected-signed";
  }

  return "rejected";
}
