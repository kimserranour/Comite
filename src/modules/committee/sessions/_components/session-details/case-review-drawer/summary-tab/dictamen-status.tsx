import { RESOLUTION_BADGE_STYLES } from "@/modules/committee/_api/formatters";
import { useGetCaseDetail } from "@/modules/committee/cases/_components/case-details/_api/use-get-case-detail";
import { COMMITTEE_STATUS_IDS } from "@/modules/committee/cases/_components/case-details/_api/use-update-committee-case-status";
import { useGetCommitteeCaseSigners } from "@/modules/committee/cases/_components/case-details/detail-tabs/signatures/_api/use-get-case-signers";
import { CircleCheck, Clock, FileText, PenLine } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

import { cn } from "@/helpers/cn";

import { CASE_REVIEW_ID_PARAM } from "../../cases-tab";

/**
 * Displays the dictamen status for a case: whether it has been generated,
 * the resolution outcome badge, and a signature progress bar.
 */
export function DictamenStatus() {
  const [searchParams] = useSearchParams();
  const caseId = searchParams.get(CASE_REVIEW_ID_PARAM);

  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });
  const { data: signers } = useGetCommitteeCaseSigners({
    committeCaseId: caseId || "",
  });

  // Dictamen exists once the case status reaches EN_FIRMA
  const hasDictamen =
    (caseDetail?.dictamenStatus?.id ?? 0) >= COMMITTEE_STATUS_IDS.EN_FIRMA;

  // Signature progress calculations
  const signedCount = signers?.signed ?? 0;
  const totalCount = signers?.mustSign ?? 0;
  const pendingCount = totalCount - signedCount;
  const progressPercentage =
    totalCount > 0 ? (signedCount / totalCount) * 100 : 0;

  return (
    <>
      {/* Dictamen status header */}
      <div className="flex items-center gap-2">
        <FileText className="text-muted-foreground h-4 w-4" />
        <span className="text-sm font-medium">Estado del dictamen</span>
      </div>

      {/* No dictamen yet — orange clock icon */}
      {!hasDictamen && (
        <div className="flex items-center gap-2 rounded-lg border p-3">
          <Clock className="h-5 w-5 text-orange-500" />
          <span className="text-muted-foreground text-xs">
            Sin dictamen generado
          </span>
        </div>
      )}

      {/* Dictamen generated — green checkmark + resolution badge */}
      {hasDictamen && (
        <div className="flex items-center gap-2 rounded-lg border p-3">
          <CircleCheck className="h-5 w-5 text-green-500" />
          <span className="text-muted-foreground text-xs">
            Dictamen generado
          </span>
          {caseDetail?.resolutionStatus && (
            <Badge
              className={cn(
                "mr-4 shrink-0 text-xs",
                RESOLUTION_BADGE_STYLES[caseDetail.resolutionStatus.id]
              )}
            >
              {caseDetail.resolutionStatus.name}
            </Badge>
          )}
        </div>
      )}

      {/* Signature progress with pending count badge */}
      <div className="flex items-center gap-3">
        <PenLine className="text-muted-foreground h-4 w-4" />
        <span className="text-sm">
          Firmas: {signedCount}/{totalCount}
        </span>
        {/* Badge showing number of pending signatures */}
        {pendingCount > 0 && (
          <span className="rounded-lg border border-orange-200 p-1 text-xs text-orange-600">
            Pendientes: {pendingCount}
          </span>
        )}
      </div>

      {/* Progress bar showing percentage of signatures completed */}
      <Progress
        value={progressPercentage}
        max={100}
        className="h-2 w-full rounded"
      />
    </>
  );
}
