import type { AnalysisCaseCard, AnalysisCaseQuote } from "@/modules/risk-analysis/_api/types";

import type { CommitteeCaseDetail } from "../cases/_components/case-details/_api/types";
import type { CommitteeCaseAuditLog } from "../cases/_components/case-details/detail-tabs/logbook/_api/types";
import type { CommitteeCaseSigners } from "../cases/_components/case-details/detail-tabs/signatures/_api/types";
import { MOCK_COMMITTEE_CASES } from "./cases";

const ANALYST_CONCLUSIONS: Record<string, string> = {
  MAYOR:
    "El solicitante presenta una estructura financiera sólida con razón de cobertura de 1.8x y flujo operativo estable en los últimos tres ejercicios. La garantía ofrecida cubre el 132% del monto expuesto. Se recomienda autorizar bajo las condiciones estándar del producto, con revisión semestral de covenants.",
  MENOR:
    "Cliente con historial de pago puntual y antigüedad de operación superior a cinco años. El nivel de apalancamiento se mantiene dentro de los parámetros de la política vigente. Se recomienda autorizar el financiamiento solicitado sin condiciones adicionales.",
};

const MOCK_AVALS = [
  { avalId: 1, fullName: "José Antonio Márquez Ruiz", houseValue: 4_200_000 },
  { avalId: 2, fullName: "Elena Sandoval Prieto", houseValue: 2_850_000 },
];

const MOCK_CASE_PARTICIPANTS = [
  {
    name: "Mariana Ortega",
    email: "mariana.ortega@brel.mx",
    role: { id: 6, name: "Presidente" },
    type: { id: 1, name: "Interno" },
    isAssistant: true,
    isSigner: true,
  },
  {
    name: "Roberto Cepeda",
    email: "roberto.cepeda@brel.mx",
    role: { id: 2, name: "Secretario" },
    type: { id: 1, name: "Interno" },
    isAssistant: true,
    isSigner: true,
  },
  {
    name: "Patricia Lugo",
    email: "patricia.lugo@brel.mx",
    role: { id: 3, name: "Dirección" },
    type: { id: 1, name: "Interno" },
    isAssistant: true,
    isSigner: true,
  },
  {
    name: "Fernando Rueda",
    email: "fernando.rueda@consejo.mx",
    role: { id: 5, name: "Consejero Externo" },
    type: { id: 2, name: "Externo" },
    isAssistant: true,
    isSigner: true,
  },
  {
    name: "Laura Mendoza",
    email: "laura.mendoza@brel.mx",
    role: { id: 1, name: "Analista" },
    type: { id: 1, name: "Interno" },
    isAssistant: true,
    isSigner: false,
  },
];

/** Builds a full case detail from the list row, enriching it with tab data. */
export function buildMockCaseDetail(caseId: number): CommitteeCaseDetail | null {
  const listItem = MOCK_COMMITTEE_CASES.find(
    (item) => item.committeeCaseId === caseId
  );
  if (!listItem) return null;

  const signerCount = listItem.totalSigners || 4;

  return {
    committeeCaseId: listItem.committeeCaseId,
    folio: listItem.folio,
    dictamenStatus: listItem.dictamenStatus,
    resolutionStatus: listItem.resolutionStatus,
    session: listItem.session,
    ekatenaPassword:
      listItem.analysisType === "Ekatena" && !listItem.isLineCredit
        ? "EK-7H4M-2XQP"
        : null,
    clientName: listItem.clientName,
    scope: listItem.scope,
    analysisType: listItem.analysisType,
    totalAmount: listItem.totalAmount,
    financingValue: listItem.financingValue,
    classification: listItem.classification,
    analystName: listItem.analystName,
    committeeEntryDate: listItem.committeeEntryDate,
    analystConclusion: listItem.isLineCredit
      ? "Solicitud de línea de crédito revolvente evaluada conforme a la política de exposición por grupo económico. El cliente mantiene disponibilidad suficiente y comportamiento de pago sin incidencias."
      : ANALYST_CONCLUSIONS[listItem.classification],
    resolutionComment: listItem.resolutionStatus
      ? "Se aprueba conforme a lo expuesto por el analista, sujeto a la formalización de garantías dentro de los siguientes 30 días naturales."
      : null,
    place: "Guadalajara, Jalisco",
    generatedAt: listItem.committeeEntryDate,
    documentCount: 6,
    avals: listItem.classification === "MAYOR" ? MOCK_AVALS : [MOCK_AVALS[0]],
    lineCreditFolio: listItem.isLineCredit ? listItem.folio : null,
    lineCreditAmount: listItem.isLineCredit ? listItem.totalAmount : null,
    lineCreditAvailable: listItem.isLineCredit
      ? Math.round(listItem.totalAmount * 0.42)
      : null,
    participants: MOCK_CASE_PARTICIPANTS.slice(0, signerCount + 1),
    cards: buildMockCaseCards(listItem.committeeCaseId, listItem.totalAmount),
    isLineCredit: listItem.isLineCredit,
  };
}

function buildMockCaseCards(caseId: number, totalAmount: number) {
  const assetTypes = ["Camión de carga", "Montacargas", "Equipo de cómputo"];

  return assetTypes.slice(0, 2).map((assetTypeName, index) => ({
    cardId: caseId * 10 + index,
    quoteId: caseId * 100 + index,
    assetTypeName,
    assetDescription: `${assetTypeName} modelo 2026 — unidad ${index + 1}`,
    invoiceValue: Math.round(totalAmount / 2),
    rent: Math.round(totalAmount / 48),
    paymentTerms: 48,
    rate: 0.185,
    residualValue: Math.round(totalAmount * 0.1),
    commission: Math.round(totalAmount * 0.02),
    initialPayment: Math.round(totalAmount * 0.2),
  }));
}

/** Signers summary for the signatures tab. */
export function buildMockCaseSigners(caseId: number): CommitteeCaseSigners {
  const listItem = MOCK_COMMITTEE_CASES.find(
    (item) => item.committeeCaseId === caseId
  );
  const mustSign = listItem?.totalSigners ?? 0;
  const signed = listItem?.signedCount ?? 0;

  const signers = MOCK_CASE_PARTICIPANTS.filter((p) => p.isSigner)
    .slice(0, mustSign)
    .map((participant, index) => ({
      committeeParticipantId: index + 1,
      name: participant.name,
      email: participant.email,
      type: participant.type as { id: number; name: "Interno" | "Externo" },
      role: participant.role,
      hasSigned: index < signed,
    }));

  const witnesses = MOCK_CASE_PARTICIPANTS.filter((p) => !p.isSigner).map(
    (participant, index) => ({
      committeeParticipantId: 900 + index,
      name: participant.name,
      email: participant.email,
      type: participant.type as { id: number; name: "Interno" | "Externo" },
      role: participant.role,
    })
  );

  return { mustSign, signed, participants: signers, nonSigners: witnesses };
}

/** Audit trail entries for the logbook tab. */
export function buildMockAuditLogs(caseId: number): CommitteeCaseAuditLog[] {
  const listItem = MOCK_COMMITTEE_CASES.find(
    (item) => item.committeeCaseId === caseId
  );
  if (!listItem) return [];

  const statusId = listItem.dictamenStatus?.id ?? 1;
  const entries: CommitteeCaseAuditLog[] = [
    {
      committeeCaseAuditLogId: 1,
      eventType: { id: 1, name: "Caso agregado a comité" },
      createdBy: { id: 3, name: "Laura Mendoza" },
      description: `El caso ${listItem.folio} fue enviado a comité por el área de análisis.`,
      responsible: "Laura Mendoza",
      createdAt: listItem.committeeEntryDate,
    },
  ];

  if (statusId >= 2 && listItem.session) {
    entries.push({
      committeeCaseAuditLogId: 2,
      eventType: { id: 2, name: "Caso asignado a sesión" },
      createdBy: { id: 2, name: "Roberto Cepeda" },
      description: `Se asignó el caso a la sesión ${listItem.session.name}.`,
      responsible: "Roberto Cepeda",
      createdAt: "2026-07-26T10:15:00",
    });
  }

  if (statusId >= 3) {
    entries.push({
      committeeCaseAuditLogId: 3,
      eventType: { id: 3, name: "Sesión iniciada" },
      createdBy: { id: 1, name: "Mariana Ortega" },
      description: "Inició la sesión de comité y se presentó el caso.",
      responsible: "Mariana Ortega",
      createdAt: "2026-07-27T09:30:00",
    });
  }

  if (statusId >= 4 && listItem.resolutionStatus) {
    entries.push({
      committeeCaseAuditLogId: 4,
      eventType: { id: 5, name: "Resolución registrada" },
      createdBy: { id: 1, name: "Mariana Ortega" },
      description: `Se registró la resolución: ${listItem.resolutionStatus.name}.`,
      responsible: "Mariana Ortega",
      createdAt: "2026-07-27T11:45:00",
    });
    entries.push({
      committeeCaseAuditLogId: 5,
      eventType: { id: 6, name: "En firma" },
      createdBy: { id: 2, name: "Roberto Cepeda" },
      description: "El dictamen se envió a firma de los participantes.",
      responsible: "Roberto Cepeda",
      createdAt: "2026-07-27T12:00:00",
    });
  }

  if (statusId >= 5 && listItem.resolvedAt) {
    entries.push({
      committeeCaseAuditLogId: 6,
      eventType: { id: 8, name: "Caso resuelto" },
      createdBy: { id: 2, name: "Roberto Cepeda" },
      description: "Todas las firmas fueron recabadas y el caso quedó resuelto.",
      responsible: "Roberto Cepeda",
      createdAt: listItem.resolvedAt,
    });
  }

  if (statusId >= 6 && listItem.deliveredAt) {
    entries.push({
      committeeCaseAuditLogId: 7,
      eventType: { id: 9, name: "Caso entregado" },
      createdBy: { id: 5, name: "Patricia Lugo" },
      description: "El expediente fue entregado a Mesa de Control.",
      responsible: "Patricia Lugo",
      createdAt: listItem.deliveredAt,
    });
  }

  return entries.reverse();
}

/** Documents attached to a case. */
export interface MockCaseDocument {
  committeeCaseDocumentId: number;
  fileName: string;
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: string;
  sizeInBytes: number;
  fromConversation: boolean;
}

export function buildMockDocuments(caseId: number): MockCaseDocument[] {
  return [
    {
      committeeCaseDocumentId: caseId * 10 + 1,
      fileName: "estados-financieros-2025.pdf",
      fileUrl: "https://example.invalid/demo/estados-financieros-2025.pdf",
      uploadedBy: "Laura Mendoza",
      uploadedAt: "2026-07-24T10:05:00",
      sizeInBytes: 1_482_311,
      fromConversation: false,
    },
    {
      committeeCaseDocumentId: caseId * 10 + 2,
      fileName: "avaluo-garantia.pdf",
      fileUrl: "https://example.invalid/demo/avaluo-garantia.pdf",
      uploadedBy: "Laura Mendoza",
      uploadedAt: "2026-07-24T10:12:00",
      sizeInBytes: 3_920_004,
      fromConversation: false,
    },
    {
      committeeCaseDocumentId: caseId * 10 + 3,
      fileName: "buro-credito.pdf",
      fileUrl: "https://example.invalid/demo/buro-credito.pdf",
      uploadedBy: "Diego Salazar",
      uploadedAt: "2026-07-25T08:40:00",
      sizeInBytes: 640_128,
      fromConversation: false,
    },
    {
      committeeCaseDocumentId: caseId * 10 + 4,
      fileName: "comparativo-cotizaciones.xlsx",
      fileUrl: "https://example.invalid/demo/comparativo-cotizaciones.xlsx",
      uploadedBy: "Ana Rivera",
      uploadedAt: "2026-07-25T16:22:00",
      sizeInBytes: 88_640,
      fromConversation: true,
    },
    {
      committeeCaseDocumentId: caseId * 10 + 5,
      fileName: "acta-constitutiva.pdf",
      fileUrl: "https://example.invalid/demo/acta-constitutiva.pdf",
      uploadedBy: "Roberto Cepeda",
      uploadedAt: "2026-07-26T09:00:00",
      sizeInBytes: 2_104_889,
      fromConversation: false,
    },
    {
      committeeCaseDocumentId: caseId * 10 + 6,
      fileName: "identificacion-representante.pdf",
      fileUrl: "https://example.invalid/demo/identificacion-representante.pdf",
      uploadedBy: "Roberto Cepeda",
      uploadedAt: "2026-07-26T09:03:00",
      sizeInBytes: 412_770,
      fromConversation: true,
    },
  ];
}

/** Conversation messages for the conversations tab. */
export interface MockCaseComment {
  committeeCaseCommentId: number;
  message: string;
  createdBy: string;
  createdAt: string;
  fileName: string | null;
  fileUrl: string | null;
}

export function buildMockComments(caseId: number): MockCaseComment[] {
  return [
    {
      committeeCaseCommentId: caseId * 10 + 1,
      message:
        "Subo los estados financieros auditados del ejercicio 2025 para revisión del comité.",
      createdBy: "Laura Mendoza",
      createdAt: "2026-07-24T10:06:00",
      fileName: "estados-financieros-2025.pdf",
      fileUrl: "https://example.invalid/demo/estados-financieros-2025.pdf",
    },
    {
      committeeCaseCommentId: caseId * 10 + 2,
      message:
        "¿Podrías confirmar si el avalúo de la garantía es del último trimestre? Necesitamos que no exceda los 6 meses.",
      createdBy: "Fernando Rueda",
      createdAt: "2026-07-25T09:15:00",
      fileName: null,
      fileUrl: null,
    },
    {
      committeeCaseCommentId: caseId * 10 + 3,
      message:
        "Confirmado, el avalúo se emitió en junio 2026. Adjunto el documento actualizado.",
      createdBy: "Laura Mendoza",
      createdAt: "2026-07-25T11:30:00",
      fileName: "avaluo-garantia.pdf",
      fileUrl: "https://example.invalid/demo/avaluo-garantia.pdf",
    },
    {
      committeeCaseCommentId: caseId * 10 + 4,
      message:
        "Con la información completa, mi voto es favorable. Sugiero condicionar a la formalización de garantías en 30 días.",
      createdBy: "Patricia Lugo",
      createdAt: "2026-07-26T14:05:00",
      fileName: null,
      fileUrl: null,
    },
    {
      committeeCaseCommentId: caseId * 10 + 5,
      message: "De acuerdo con la condicionante propuesta por Dirección.",
      createdBy: "Mariana Ortega",
      createdAt: "2026-07-26T15:20:00",
      fileName: null,
      fileUrl: null,
    },
  ];
}

/** Analysis cards and linked quotes shown in the summary tab. */
export function buildMockAnalysisCards(caseId: number): AnalysisCaseCard[] {
  const listItem = MOCK_COMMITTEE_CASES.find(
    (item) => item.committeeCaseId === caseId
  );
  if (!listItem) return [];

  return [
    {
      id: caseId * 10 + 1,
      folio: `TA-${listItem.folio.slice(-4)}-01`,
      clientName: listItem.clientName,
      assetType: "Camión de carga",
      amount: Math.round(listItem.totalAmount * 0.6),
      status: "Completa",
      hasWarning: false,
      warningMessage: "",
    },
    {
      id: caseId * 10 + 2,
      folio: `TA-${listItem.folio.slice(-4)}-02`,
      clientName: listItem.clientName,
      assetType: "Montacargas",
      amount: Math.round(listItem.totalAmount * 0.4),
      status: "Pendiente de factura",
      hasWarning: true,
      warningMessage: "Falta factura del proveedor",
    },
  ];
}

export function buildMockQuotes(caseId: number): AnalysisCaseQuote[] {
  const listItem = MOCK_COMMITTEE_CASES.find(
    (item) => item.committeeCaseId === caseId
  );
  if (!listItem) return [];

  return [
    {
      id: caseId * 100 + 1,
      folio: `COT-${listItem.folio.slice(-4)}-A`,
      amount: Math.round(listItem.totalAmount * 0.6),
      term: 48,
      productType: "Arrendamiento puro",
      cardId: caseId * 10 + 1,
    },
    {
      id: caseId * 100 + 2,
      folio: `COT-${listItem.folio.slice(-4)}-B`,
      amount: Math.round(listItem.totalAmount * 0.4),
      term: 36,
      productType: "Arrendamiento financiero",
      cardId: caseId * 10 + 2,
    },
  ];
}
