import {
  moduleCommitteeId,
  moduleCommitteeSessionsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { CircleCheck, Play, Send, Users } from "lucide-react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCommitteeSessionDetail } from "../../_api/use-get-committee-session-detail";
import { useResendCommitteeSessionEmails } from "../../_api/use-resend-committee-session-emails";
import { useUpdateCommitteeSessionStatus } from "../../_api/use-update-committee-session-status";
import { SESSION_DETAIL_TABS } from "./_api/types";
import { SessionCasesTab } from "./cases-tab";
import { SessionParticipantsTab } from "./participants-tab";

interface SessionDetailTabsProps {
  /** The tab to show by default */
  defaultTab?: string;
}

/**
 * Tab navigation for the session detail page.
 * Displays participant summary, action buttons (resend emails, start session),
 * and two tabs: "Casos del paquete" and "Participantes".
 */
export function SessionDetailTabs({
  defaultTab = "packageCases",
}: SessionDetailTabsProps) {
  const { sessionId } = useParams<{ sessionId: string }>();

  const {
    data: sessionDetail,
    isLoading,
    isError,
  } = useGetCommitteeSessionDetail({
    committeeSessionId: Number(sessionId) ?? 0,
  });

  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeSessionsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  const updateStatus = useUpdateCommitteeSessionStatus();
  const resendEmails = useResendCommitteeSessionEmails();

  const SCHEDULED_STATUS_SESSION = 1;
  const PROGRESS_STATUS_SESSION = 2;
  const FINISHED_STATUS_SESSION = 3;

  /** Advances the session to "En curso" (statusId = 2) */
  const handleStartSession = () => {
    if (!sessionId) return;
    updateStatus.mutate({
      committeeSessionId: Number(sessionId),
      statusId: PROGRESS_STATUS_SESSION,
    });
  };

  /** Advances the session to "Finallizada" (statusId = 3) */
  const handleFinishSession = () => {
    if (!sessionId) return;
    updateStatus.mutate({
      committeeSessionId: Number(sessionId),
      statusId: FINISHED_STATUS_SESSION,
    });
  };

  const totalParticipants = sessionDetail?.statistics.assistantCount ?? 0;

  return (
    <>
      {/* Summary bar and action buttons */}
      <div className="flex gap-2">
        {/* Participant counts summary */}
        <AlertBanner
          variant="info"
          icon={<Users className="h-5 w-5 text-blue-600" />}
          message={`Participantes: ${totalParticipants} • Firmantes: ${sessionDetail?.statistics.signerCount ?? 0} • Testigos: ${sessionDetail?.statistics.witnessCount ?? 0}`}
          className="flex-1"
        />

        {/* Resend invitation emails button */}
        {sessionDetail?.status.id === SCHEDULED_STATUS_SESSION && canWrite && (
          <Button
            variant="outline"
            onClick={() =>
              resendEmails.mutate({ committeeSessionId: Number(sessionId) })
            }
            disabled={resendEmails.isPending}
          >
            <Send className="h-5 w-5" />
            Revisar reenvio
          </Button>
        )}

        {/* Start session button — only shown for scheduled sessions (statusId = 1) */}
        {sessionDetail?.status.id === SCHEDULED_STATUS_SESSION && canWrite && (
          <Button
            onClick={handleStartSession}
            disabled={updateStatus.isPending}
          >
            <Play className="h-5 w-5" />
            Iniciar sesión
          </Button>
        )}

        {/* End session button — only shown for in progress sessions (statusId = 2) */}
        {sessionDetail?.status.id === PROGRESS_STATUS_SESSION && canWrite && (
          <Button
            onClick={handleFinishSession}
            disabled={updateStatus.isPending}
          >
            <CircleCheck className="h-5 w-5" />
            Finalizar sesión
          </Button>
        )}
      </div>

      {/* Tab navigation: Casos del paquete and Participantes */}
      <Tabs
        defaultValue={defaultTab}
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        {/* Tab list rendered from centralized tab definitions */}
        <TabsList className="self-start">
          {SESSION_DETAIL_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Casos del paquete tab: table of cases assigned to the session */}
        <TabsContent value="packageCases" className="mt-0">
          <SessionCasesTab
            cases={sessionDetail?.cases || []}
            isLoading={isLoading}
            isError={isError}
          />
        </TabsContent>

        {/* Participantes tab: table of session participants */}
        <TabsContent value="participants" className="mt-0">
          <SessionParticipantsTab
            participants={sessionDetail?.participants || []}
            isLoading={isLoading}
            isError={isError}
          />
        </TabsContent>
      </Tabs>
    </>
  );
}
