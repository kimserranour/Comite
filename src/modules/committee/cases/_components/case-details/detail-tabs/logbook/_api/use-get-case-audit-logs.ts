import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { buildMockAuditLogs } from "@/modules/committee/_mock/case-details";

import { CommitteeCaseAuditLog } from "./types";

export interface UseGetCaseAuditLogsOptions {
  committeeCaseId: number;
  enabled?: boolean;
  /** Optional event type ID to filter audit logs */
  eventTypeId?: number;
}

const handleQuery = async (
  committeeCaseId: number,
  eventTypeId?: number
): Promise<CommitteeCaseAuditLog[]> => {
  const logs = buildMockAuditLogs(committeeCaseId);
  const filtered =
    eventTypeId === undefined
      ? logs
      : logs.filter((log) => log.eventType.id === eventTypeId);

  return mockDelay(filtered, 300);
};

export function useGetCaseAuditLogs({
  committeeCaseId,
  enabled = true,
  eventTypeId,
}: UseGetCaseAuditLogsOptions) {
  return useQuery({
    queryKey: ["committee-case-audit-logs", committeeCaseId, eventTypeId],
    queryFn: () => handleQuery(committeeCaseId, eventTypeId),
    enabled: enabled && !!committeeCaseId,
    retry: 0,
  });
}
