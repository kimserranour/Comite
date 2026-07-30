/**
 * Aggregated committee case counts per status, derived from the mock database.
 */
import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeCaseStatistics } from "./types";

const handleQuery = async (): Promise<CommitteeCaseStatistics> => {
  const countByStatus = (statusId: number) =>
    mockDb.cases.filter((item) => item.dictamenStatus?.id === statusId).length;

  return mockDelay({
    pendingSessionCount: countByStatus(1),
    inSessionCount: countByStatus(2),
    pendingResolutionCount: countByStatus(3),
    inSigningCount: countByStatus(4),
    resolvedCount: countByStatus(5),
    deliveredCount: countByStatus(6),
  });
};

/**
 * Fetch committee case statistics.
 * Used by KPI cards in the Committee Cases module dashboard.
 */
export function useGetCommitteeCaseStatistics() {
  return useQuery({
    queryKey: ["committee-case-statistics"],
    queryFn: handleQuery,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
