import { useState } from "react";
import {
  FinanceCard,
  FinanceCardDescription,
  FinanceCardHeader,
  FinanceCards,
  FinanceCardTitle,
} from "@/components/dashboard/finance-card";
import {
  formatDate,
  formatDateTime,
} from "@/helpers/formatters";
import {
  SessionCase,
  SessionParticipant,
} from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import dayjs from "dayjs";
import { ArrowLeft, Mail } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";
import { useNavigate } from "@/hooks/use-navigate";
import { useParams } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertBanner } from "@/components/general/alert-banner";

import { cn } from "@/helpers/cn";

import {
  SIZE_BADGE_STYLES,
  SIZE_LABELS,
  STATUS_BADGE_STYLES,
} from "../../_api/formatters";
import { useGetCommitteeSessionDetail } from "../../_api/use-get-committee-session-detail";
import { SessionDetailsValues } from "../create-session/_api/types";
import { EmailPreviewSheet } from "../create-session/_components/email-preview-sheet";

/**
 * Displays the fixed header of the session detail page.
 * Includes session title, badges, KPI cards, and action buttons (register view, preview email).
 */
export function SessionDetailHeader() {
  const navigate = useNavigate();
  const { sessionId } = useParams<{ sessionId: string }>();
  const [searchParams] = useSearchParams();

  const caseId = searchParams.get("id");
  const backParam = searchParams.get("back") ?? "1";

  const handleBack = () => {
    if (backParam === "2" && caseId) {
      navigate(`/committee/cases/${caseId}`);
    } else {
      navigate("/committee/sessions");
    }
  };

  // Controls the email preview sheet open state
  const [isEmailPreviewOpen, setIsEmailPreviewOpen] = useState(false);

  const {
    data: sessionDetail,
    isLoading,
    isError,
  } = useGetCommitteeSessionDetail({
    committeeSessionId: Number(sessionId) ?? 0,
  });

  // Transforms session detail into the shape expected by EmailPreviewSheet
  const sessionDetailsValues: SessionDetailsValues = {
    sessionType: sessionDetail?.type.id ?? 0,
    classification: sessionDetail?.isMayor ?? false,
    date: sessionDetail?.scheduledAt
      ? formatDate(sessionDetail.scheduledAt)
      : "",
    time: sessionDetail?.scheduledAt
      ? dayjs(sessionDetail.scheduledAt).format("HH:mm")
      : "",
    meetingLink: sessionDetail?.meetingLink ?? undefined,
    folio: sessionDetail?.folio ?? "Sin folio asignado",
  };

  // Safe badge style lookups with proper null checks
  const statusBadgeStyle = sessionDetail?.status?.id
    ? (STATUS_BADGE_STYLES[sessionDetail.status.id] ?? "")
    : "";
  const sizeBadgeStyle =
    sessionDetail?.isMayor !== undefined
      ? (SIZE_BADGE_STYLES[String(sessionDetail.isMayor)] ?? "")
      : "";

  const sessionTypeLabel = sessionDetail?.type?.name ?? "";
  const sessionDate = sessionDetail?.scheduledAt ?? "";
  const sizeLabel =
    sessionDetail?.isMayor !== undefined
      ? (SIZE_LABELS[String(sessionDetail.isMayor)] ?? "")
      : "";

  // Error state
  if (isError) {
    return (
      <AlertBanner
        variant="error"
        message="No se pudo cargar la información de la sesión. Intenta de nuevo."
        className="mb-4"
      />
    );
  }

  return (
    <>
      {/* Header row: back button + title/meta + action buttons */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          {/* Back navigation button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex flex-col gap-1">
              {/* Folio + status/size badges */}
              <div className="flex items-center gap-2">
                {isLoading ? (
                  <Skeleton className="h-7 w-32" />
                ) : (
                  <h1 className="text-foreground text-2xl font-bold tracking-tight text-balance">
                    {sessionDetail?.folio}
                  </h1>
                )}

                {isLoading ? (
                  <Skeleton className="h-5 w-20" />
                ) : (
                  <Badge
                    variant="outline"
                    className={cn("border text-xs", statusBadgeStyle)}
                  >
                    {sessionDetail?.status?.name}
                  </Badge>
                )}
                {isLoading ? (
                  <Skeleton className="h-5 w-16" />
                ) : (
                  <Badge
                    variant="outline"
                    className={cn("border text-xs", sizeBadgeStyle)}
                  >
                    {sizeLabel}
                  </Badge>
                )}
              </div>

              {/* Subtitle: type · date · time */}
              {isLoading ? (
                <Skeleton className="h-4 w-64" />
              ) : (
                <p className="text-muted-foreground text-sm">
                  {`${sessionTypeLabel}  ·  ${formatDateTime(sessionDate)} `}
                </p>
              )}
            </div>
          </div>

          {/* Email preview button */}
          <Button variant="outline" onClick={() => setIsEmailPreviewOpen(true)}>
            <Mail className="h-5 w-5" />
            Vista previa de correo
          </Button>
        </div>
      </div>

      {/* KPI cards: session type, case count, signers, witnesses */}
      <FinanceCards className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {/* Session type */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Tipo de sesión</FinanceCardDescription>
            <FinanceCardTitle>
              {isLoading ? <Skeleton className="h-6 w-20" /> : sessionTypeLabel}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Case count */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Casos</FinanceCardDescription>
            <FinanceCardTitle>
              {isLoading ? (
                <Skeleton className="h-6 w-10" />
              ) : (
                (sessionDetail?.statistics?.caseCount ?? 0)
              )}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Signer count */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>
              Asistentes/Firmantes
            </FinanceCardDescription>
            <FinanceCardTitle>
              {isLoading ? (
                <Skeleton className="h-6 w-10" />
              ) : (
                (sessionDetail?.statistics?.signerCount ?? 0)
              )}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Witness count */}
        <FinanceCard>
          <FinanceCardHeader>
            <FinanceCardDescription>Testigos</FinanceCardDescription>
            <FinanceCardTitle>
              {isLoading ? (
                <Skeleton className="h-6 w-10" />
              ) : (
                (sessionDetail?.statistics?.witnessCount ?? 0)
              )}
            </FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>
      </FinanceCards>

      {/* Email preview sheet with session details, cases, and participants */}
      <EmailPreviewSheet
        isOpen={isEmailPreviewOpen}
        onOpenChange={setIsEmailPreviewOpen}
        sessionDetails={sessionDetailsValues}
        cases={(sessionDetail?.cases || []) as SessionCase[]}
        participants={
          (sessionDetail?.participants || []) as SessionParticipant[]
        }
      />
    </>
  );
}
