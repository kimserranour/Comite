"use client";

import { useMemo } from "react";
import { formatDate } from "@/helpers/formatters";
import { useGetCaseDetail } from "@/modules/committee/cases/_components/case-details/_api/use-get-case-detail";
import { COMMITTEE_STATUS_IDS } from "@/modules/committee/cases/_components/case-details/_api/use-update-committee-case-status";
import { getDictamenPdfType } from "@/modules/committee/cases/_components/case-details/detail-tabs/dictamen/_api/mappers";
import { DictamenPdfPlaceholder } from "@/modules/committee/cases/_components/case-details/detail-tabs/dictamen/_api/pdf-placeholder";
import { FileText } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Card } from "@/components/ui/card";

import { CASE_REVIEW_ID_PARAM } from "../../cases-tab";

/**
 * Displays the dictamen document for a committee case inside the session
 * review drawer. Shows an empty state until the case reaches "En firma".
 */
export function DictamenPDF() {
  const [searchParams] = useSearchParams();
  const caseId = searchParams.get(CASE_REVIEW_ID_PARAM);

  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Dictamen exists once the case status reaches EN_FIRMA
  const hasDictamen =
    (caseDetail?.dictamenStatus?.id ?? 0) >= COMMITTEE_STATUS_IDS.EN_FIRMA;

  // Determines which PDF variant corresponds to this case
  const pdfType = useMemo(
    () =>
      caseDetail
        ? getDictamenPdfType(
            caseDetail.classification,
            caseDetail.resolutionStatus?.id ?? null
          )
        : null,
    [caseDetail]
  );

  // Empty state: shown when the dictamen has not been generated yet
  if (!hasDictamen) {
    return (
      <Card className="text-muted-foreground flex items-center">
        <FileText className="h-10 w-10" />
        <p className="text-sm">
          Aún no se ha generado el dictamen para este caso.
        </p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <span>Dictamen PDF</span>
      <p className="text-muted-foreground text-sm">
        Versión 1 - {formatDate(caseDetail?.generatedAt ?? "")}
      </p>
      <DictamenPdfPlaceholder
        pdfType={pdfType}
        folio={caseDetail?.folio ?? ""}
      />
    </div>
  );
}
