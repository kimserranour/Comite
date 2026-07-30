import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeCaseStatus } from "./types";

const handleQuery = async (
  committeeCaseId: number
): Promise<CommitteeCaseStatus> => {
  const committeeCase = mockDb.getCase(committeeCaseId);
  const dictamenStatus = committeeCase?.dictamenStatus ?? {
    id: 1,
    name: "Pendiente de sesión",
  };

  return mockDelay({ dictamenStatus }, 200);
};

export function useGetCommitteeCaseStatus(committeeCaseId: number) {
  return useQuery({
    queryKey: ["committee-case-status", committeeCaseId],
    queryFn: () => handleQuery(committeeCaseId),
    enabled: !!committeeCaseId,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
