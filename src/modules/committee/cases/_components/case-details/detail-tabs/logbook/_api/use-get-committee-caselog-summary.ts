import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { buildMockAuditLogs } from "@/modules/committee/_mock/case-details";
import { mockDb } from "@/modules/committee/_mock/store";

import { CommitteeCaseLogSummary } from "./types";

const handleQuery = async (
  caseId: number
): Promise<CommitteeCaseLogSummary> => {
  const committeeCase = mockDb.getCase(caseId);

  return mockDelay({
    logsCount: buildMockAuditLogs(caseId).length,
    signed: committeeCase?.signedCount ?? 0,
    elapsedTime: committeeCase?.elapsedTime ?? "0d 0h",
  });
};

export function useGetCommitteeCaseLogSummary(caseId: number) {
  return useQuery({
    queryKey: ["committee-case-log-summary", caseId],
    queryFn: () => handleQuery(caseId),
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
