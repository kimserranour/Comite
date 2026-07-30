import { moduleCommitteeSessionsId } from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { useGetCommitteeSessionDetail } from "@/modules/committee/sessions/_api/use-get-committee-session-detail";
import { ExternalLink } from "lucide-react";
import { useNavigate } from "@/hooks/use-navigate";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";
import { NoSessionMessage } from "./no-session-message";
import { ParticipantsTable } from "./participants-table";
import { SessionInfo } from "./session-info";

/**
 * Tab displaying the committee session details for a specific case.
 * Shows session info, participant list, and a link to the full session view.
 */
export function CaseSessionTab() {
  const navigate = useNavigate();
  const { caseId } = useParams<{ caseId: string }>();

  // Fetches the case detail to retrieve the associated session ID
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Extracts the session ID from the case detail response
  const sessionId = caseDetail?.session?.id ?? null;

  // Fetches full session detail using the session ID from the case
  const {
    data: session,
    isLoading,
    isError,
  } = useGetCommitteeSessionDetail({ committeeSessionId: sessionId ?? 0 });

  const { canRead } = useModulePermissions(moduleCommitteeSessionsId);

  // Loading state: renders skeleton placeholders for all UI sections
  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        {/* Session header skeleton */}
        <div className="flex flex-col gap-6 rounded-md border p-6">
          <div className="flex items-center gap-3">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-6 w-48" />
          </div>

          {/* Info grid skeleton: 4 metric placeholders */}
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-1.5 rounded-lg">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded" />
                  <Skeleton className="h-3 w-12" />
                </div>
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>

          {/* Banner skeleton */}
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        {/* Participants table skeleton */}
        <div className="flex flex-col gap-3 rounded-md border p-6">
          <div className="flex items-center gap-3">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-6 w-56" />
          </div>

          {/* Table header and 3 rows of placeholder data */}
          <div className="rounded-md">
            <div className="rounded-t-md bg-[#151920]">
              <div className="flex gap-4 px-4 py-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-4 w-24 rounded" />
                ))}
              </div>
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="flex gap-4 border-b px-4 py-3 last:border-b-0"
              >
                {Array.from({ length: 5 }).map((_, j) => (
                  <Skeleton key={j} className="h-4 w-24 rounded" />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Button skeleton */}
        <div className="mt-6 flex justify-end">
          <Skeleton className="h-10 w-64 rounded-md" />
        </div>
      </div>
    );
  }

  // Error or no session found: shows an empty-state message
  if (isError || !session) {
    return <NoSessionMessage />;
  }

  // Success: renders session info, participants table, and navigation button
  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Session header with key metrics (type, status, scheduled time, etc.) */}
        <SessionInfo session={session} />

        {/* Table of participants with their roles and attendance flags */}
        <ParticipantsTable participants={session.participants} />
      </div>

      {/* Button to navigate to the full session detail page */}
      {canRead && (
        <div className="mt-6 flex justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              navigate(
                "/committee/sessions/" +
                  session.committeeSessionId +
                  "?back=2&id=" +
                  caseId
              )
            }
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Ver detalle completo de la sesión
          </Button>
        </div>
      )}
    </>
  );
}
