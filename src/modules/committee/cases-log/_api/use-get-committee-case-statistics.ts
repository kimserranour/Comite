/**
 * Aggregated totals for the historical cases log KPIs.
 */
import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

interface CommitteeCaseLogStatistics {
  count: number;
  totalAmount: number;
  lineCreditTotalAmount: number;
}

const RESOLVED_STATUS_IDS = new Set([5, 6]);

const handleQuery = async (): Promise<CommitteeCaseLogStatistics> => {
  const historicalCases = mockDb.cases.filter((item) =>
    RESOLVED_STATUS_IDS.has(item.dictamenStatus?.id ?? 0)
  );

  return mockDelay({
    count: historicalCases.length,
    totalAmount: historicalCases.reduce(
      (total, item) => total + item.totalAmount,
      0
    ),
    lineCreditTotalAmount: historicalCases
      .filter((item) => item.isLineCredit)
      .reduce((total, item) => total + item.totalAmount, 0),
  });
};

export function useGetCommitteeCaseStatistics() {
  return useQuery({
    queryKey: ["committee-cases-log-statistics"],
    queryFn: handleQuery,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
