import { moduleCommitteeCasesId } from "@/modules/committee/_api/module-ids";
import {
  FinanceCard,
  FinanceCardDescription,
  FinanceCardHeader,
  FinanceCards,
  FinanceCardTitle,
} from "@/components/dashboard/finance-card";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import {
  formatCurrency,
  formatDate,
} from "@/helpers/formatters";
import {
  CASE_SIZE_LABEL,
  RESOLUTION_BADGE_STYLES,
  STATUS_BADGE_STYLES,
} from "@/modules/committee/_api/formatters";
import { ArrowLeft, CircleCheck } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";
import { useNavigate } from "@/hooks/use-navigate";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { cn } from "@/helpers/cn";

import { useGetCommitteeCaseStatus } from "../../_api/use-get-committee-case-status";
import { CommitteeCaseDetail } from "./_api/types";
import {
  COMMITTEE_STATUS_IDS,
  useUpdateCommitteeCaseStatus,
} from "./_api/use-update-committee-case-status";
import { StepIndicator } from "./step-indicator";

interface CaseDetailContentProps {
  /** The full committee case detail object to display */
  caseDetail: CommitteeCaseDetail;
}

/**
 * Renders the fixed header of the case detail view.
 * Displays the case title row (client name, badges, back button), a step indicator,
 * and a row of KPI cards (total amount, financing, session, entry date, document count).
 */
export function CaseDetailContent({ caseDetail }: CaseDetailContentProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { canWrite } = useModulePermissions(moduleCommitteeCasesId);

  // Maps a returnTo number from URL params to the target route
  const returnToMap: Record<string, string> = {
    "1": "/committee/cases",
    "2": "/committee/cases-log",
  };
  const returnTo = searchParams.get("back") ?? "1";
  const backRoute = returnToMap[returnTo];

  // Fetch live dictamen status from the dedicated endpoint
  const { data: statusData } = useGetCommitteeCaseStatus(
    caseDetail.committeeCaseId
  );

  // Fall back to embedded status while loading or if fetch fails
  const activeStatus = statusData?.dictamenStatus ?? caseDetail.dictamenStatus;

  // Resolves badge styles based on the current dictamen and resolution status IDs
  const statusBadgeStyle = STATUS_BADGE_STYLES[activeStatus?.id ?? 0] || "";
  const resolutionBadgeStyle = caseDetail.resolutionStatus
    ? RESOLUTION_BADGE_STYLES[caseDetail.resolutionStatus.id] || ""
    : "";

  // Mutation to deliver case to mesa de control when status is RESUELTO (5)
  const updateStatus = useUpdateCommitteeCaseStatus({
    committeeCaseId: caseDetail.committeeCaseId,
    statusId: COMMITTEE_STATUS_IDS.ENTREGADO,
  });

  const handleDeliverToMesaDeControl = () => {
    updateStatus.mutate();
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* Back button and case title row */}
        <div className="flex items-center justify-between gap-3">
          {/* Navigates back to the committee cases list */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(backRoute)}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          {/* Client name with status badges */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex flex-col gap-1">
              {/* Name + badges row: dictamen status, case size classification, resolution status */}
              <div className="flex items-center gap-2">
                <h1 className="text-foreground text-2xl font-bold tracking-tight text-balance">
                  {caseDetail.clientName}
                </h1>

                {/* Dictamen status badge */}
                {activeStatus && (
                  <Badge
                    variant="outline"
                    className={cn("border text-xs", statusBadgeStyle)}
                  >
                    {activeStatus.name}
                  </Badge>
                )}

                {/* Case size classification badge — hidden for credit line cases */}
                {!caseDetail.isLineCredit && (
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs",
                      caseDetail.classification === "MAYOR"
                        ? "border-indigo-200 bg-indigo-100 text-indigo-800"
                        : "border-slate-200 bg-slate-100 text-slate-800"
                    )}
                  >
                    {CASE_SIZE_LABEL[caseDetail.classification]}
                  </Badge>
                )}

                {/* Resolution status badge */}
                {caseDetail.resolutionStatus && (
                  <Badge className={cn("text-xs", resolutionBadgeStyle)}>
                    {caseDetail.resolutionStatus.name}
                  </Badge>
                )}

                {caseDetail.dictamenStatus?.id ===
                  COMMITTEE_STATUS_IDS.ENTREGADO && (
                  <Badge className="border-emerald-200 bg-emerald-200 text-emerald-800 hover:bg-emerald-200/80">
                    Entregado a Mesa
                  </Badge>
                )}
              </div>

              {/* Subtitle: scope, folio, analysis type, and analyst name */}
              <p className="text-muted-foreground text-sm">
                {`${caseDetail.scope} - ${caseDetail.folio}`}
                {!caseDetail.isLineCredit &&
                  ` - ${caseDetail.analysisType} - Analista: ${caseDetail.analystName || ""}`}
              </p>
            </div>

            {caseDetail.dictamenStatus?.id === COMMITTEE_STATUS_IDS.RESUELTO &&
              canWrite && (
                <div className="ml-auto flex flex-col justify-items-end">
                  <Button
                    size="sm"
                    onClick={handleDeliverToMesaDeControl}
                    disabled={updateStatus.isPending}
                  >
                    <CircleCheck />
                    {updateStatus.isPending
                      ? "Enviando..."
                      : "Entregar a mesa de control"}
                  </Button>
                </div>
              )}
          </div>
        </div>

        {/* Step indicator showing the current stage in the dictamen/workflow process */}
        <div className="pt-4">
          <StepIndicator statusId={activeStatus?.id ?? 1} />
        </div>
      </div>

      {/* KPI cards row: total amount, financing amount, session, committee entry date, document count */}
      <FinanceCards className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {/* Total amount with VAT */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Lista c.IVA</FinanceCardDescription>
            <FinanceCardTitle>
              {formatCurrency(caseDetail.totalAmount)}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Financing amount */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>A financiar</FinanceCardDescription>
            <FinanceCardTitle>
              {formatCurrency(caseDetail.financingValue)}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Assigned committee session name */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Sesión</FinanceCardDescription>
            <FinanceCardTitle>
              {caseDetail.session?.name || "—"}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Date the case entered the committee process */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Ingreso a Comité</FinanceCardDescription>
            <FinanceCardTitle>
              {caseDetail.committeeEntryDate
                ? formatDate(caseDetail.committeeEntryDate)
                : "—"}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Count of documents attached to this case */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Documentos</FinanceCardDescription>
            <FinanceCardTitle>
              {caseDetail?.documentCount?.toString() || "0"}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>
      </FinanceCards>
    </>
  );
}
