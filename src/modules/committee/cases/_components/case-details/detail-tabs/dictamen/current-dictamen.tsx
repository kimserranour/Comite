/**
 * Displays the current (active) dictamen for a committee case.
 * Shows dictamen metadata and provides PDF preview and download actions.
 */
import { useMemo } from "react";
import { formatDateTime } from "@/helpers/formatters";
import { getDictamenPdfType } from "@/modules/committee/cases/_components/case-details/detail-tabs/dictamen/_api/mappers";
import { DictamenPdfPlaceholder } from "@/modules/committee/cases/_components/case-details/detail-tabs/dictamen/_api/pdf-placeholder";
import { AUDIT_EVENT_TYPE_IDS } from "@/modules/committee/cases/_components/case-details/detail-tabs/logbook/_api/types";
import { useGetCaseAuditLogs } from "@/modules/committee/cases/_components/case-details/detail-tabs/logbook/_api/use-get-case-audit-logs";
import { CircleCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { CommitteeCaseDetail } from "../../_api/types";

interface CurrentDictamenProps {
  /** Full case detail data used to build the PDF and display resolution info */
  caseDetail: CommitteeCaseDetail;
}

export function CurrentDictamen({ caseDetail }: CurrentDictamenProps) {
  // Fetch audit log: eventTypeId=8 (Caso resuelto) for resolved cases, eventTypeId=6 (in_signature) otherwise
  const REJECTED_RESOLUTION_STATUS = 3;
  const eventTypeId =
    caseDetail.resolutionStatus?.id === REJECTED_RESOLUTION_STATUS
      ? AUDIT_EVENT_TYPE_IDS.CASE_RESOLVED
      : AUDIT_EVENT_TYPE_IDS.IN_SIGNATURE;

  const { data: auditLogs } = useGetCaseAuditLogs({
    committeeCaseId: caseDetail.committeeCaseId,
    eventTypeId,
  });
  const signatureLog = auditLogs?.[0];

  // Determine which PDF template to use based on classification and resolution
  const pdfType = useMemo(
    () =>
      getDictamenPdfType(
        caseDetail.classification,
        caseDetail.resolutionStatus?.id ?? null
      ),
    [caseDetail.classification, caseDetail.resolutionStatus?.id]
  );

  return (
    <div className="flex flex-col gap-6 rounded-md border p-5 shadow-sm">
      {/* Header: title, description, and "Generado" status badge */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <CircleCheck className="h-5 w-5" />
            <h3 className="text-base font-semibold">Dictamen Vigente</h3>
          </div>
          <p className="text-muted-foreground text-sm">
            Dictamen generado y listo para consulta y firma.
          </p>
        </div>
        <Badge className="bg-green-100 text-green-600">Generado</Badge>
      </div>

      {/* Dictamen header info: place, date, time */}
      <div className="rounded-lg border p-4">
        <p className="text-muted-foreground mb-4 text-xs uppercase">
          Encabezado del dictamen
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xs font-medium">
              Lugar
            </span>
            <span className="text-sm">{caseDetail.place}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-muted-foreground text-xs font-medium">
              Fecha
            </span>
            <span className="text-sm">
              {formatDateTime(caseDetail.generatedAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Metadata grid: document type, generation date, author, resolution */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-3 md:grid-cols-3">
        <div className="flex flex-col">
          <span className="text-muted-foreground text-xs font-medium">
            Tipo de documento
          </span>
          <span className="text-sm">
            Dictamen de {caseDetail.resolutionStatus?.name}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-muted-foreground text-xs font-medium">
            Generado por
          </span>
          <span className="text-sm">
            {signatureLog?.createdBy?.name ?? "—"}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-muted-foreground text-xs font-medium">
            Resolucion asociada
          </span>
          <span className="text-sm">{caseDetail.resolutionStatus?.name}</span>
        </div>
      </div>

      {/* Resolution reason / comment */}
      <div className="rounded-lg border bg-gray-100 p-4">
        <p className="text-muted-foreground mb-2 text-sm font-medium">Motivo</p>
        <p className="text-sm break-words">{caseDetail.resolutionComment}</p>
      </div>

      <DictamenPdfPlaceholder pdfType={pdfType} folio={caseDetail.folio} />
    </div>
  );
}
