import dayjs from "dayjs";

import "dayjs/locale/es";

import { formatDate } from "@/helpers/formatters";
import { Clock, FileTextIcon } from "lucide-react";
import { useParams } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

import { cn } from "@/helpers/cn";

import {
  STEP_BG_COLORS,
  STEP_ICON_COLORS,
  STEP_ICONS,
} from "./_api/formatters";
import { EVENT_TYPE_ID_TO_LOGBOOK_STEP } from "./_api/types";
import { useGetCaseAuditLogs } from "./_api/use-get-case-audit-logs";

/**
 * Displays the audit log timeline for a committee case.
 * Shows a chronological list of events with icons, descriptions, responsible parties, and timestamps.
 * Each step is visually connected by a vertical line to represent the flow of the case.
 */
export function CaseLogbookTimeline() {
  const { caseId } = useParams<{ caseId: string }>();
  const committeeCaseId = Number(caseId);

  // Fetches the list of audit log entries for this committee case
  const { data: auditLogs = [], isLoading } = useGetCaseAuditLogs({
    committeeCaseId,
  });

  return (
    <Card className="flex h-full flex-col shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock />
          Bitácora del caso
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Historial completo de eventos y acciones del caso
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col overflow-hidden p-0">
        <ScrollArea className="h-0 flex-1 px-6 py-6">
          {/* Loading skeleton: 3 placeholder rows while data is fetching */}
          {isLoading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-muted size-9 shrink-0 animate-pulse rounded-full" />
                  <div className="flex min-w-0 flex-1 animate-pulse rounded-lg border p-3">
                    <div className="bg-muted h-4 w-32 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : auditLogs.length === 0 ? (
            /* Empty state: no audit logs for this case yet */
            <p className="text-muted-foreground py-8 text-center text-sm">
              Sin eventos registrados
            </p>
          ) : (
            /* Timeline list: renders each audit log entry with icon and connector line */
            <div className="relative flex h-[200px] flex-col overflow-y-auto">
              {auditLogs.map((log, index) => {
                // Maps the event type ID from the API to a known step key
                // Falls back to "added_to_committee" if the event type is not recognized
                const stepKey =
                  EVENT_TYPE_ID_TO_LOGBOOK_STEP[log.eventType.id] ??
                  "added_to_committee";

                // Retrieves the icon component for this step; defaults to FileTextIcon if not found
                const Icon = STEP_ICONS[stepKey] ?? FileTextIcon;

                // The connecting vertical line between steps
                // is only drawn for steps that are not the last in the list
                const showConnectorLine = index < auditLogs.length - 1;

                return (
                  <div
                    key={log.committeeCaseAuditLogId}
                    className="relative flex gap-4"
                  >
                    {/* Vertical connector line between timeline entries */}
                    {showConnectorLine && (
                      <div className="absolute left-[1.125rem] h-full w-0.5 -translate-x-1/2 bg-slate-200" />
                    )}

                    {/* Step icon circle */}
                    <div
                      className={cn(
                        "relative flex size-9 items-center justify-center rounded-full",
                        STEP_BG_COLORS[stepKey]
                      )}
                    >
                      <Icon
                        className={cn("!size-4", STEP_ICON_COLORS[stepKey])}
                      />
                    </div>

                    {/* Step content card */}
                    <div className="mb-6 flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between rounded-lg border p-3">
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="text-sm font-medium">
                            {log.eventType.name}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {log.description}
                          </span>
                          {/* Responsible role and the user who triggered the action */}
                          <div className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
                            <span>Rol: {log.responsible}</span>

                            <span>Por: {log.createdBy?.name || "Sistema"}</span>
                          </div>
                        </div>

                        {/* Timestamp displayed as date and time */}
                        <div className="text-muted-foreground ml-4 shrink-0 text-right text-xs">
                          <span>{formatDate(log.createdAt)}</span>
                          <span className="block">
                            {dayjs(log.createdAt).locale("es").format("HH:mm")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
