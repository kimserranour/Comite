import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeParticipantsStatistics } from "./types";

const handleQuery = async (): Promise<CommitteeParticipantsStatistics> =>
  mockDelay({
    total: mockDb.participants.length,
    internal: mockDb.participants.filter((p) => p.type.id === 1).length,
    external: mockDb.participants.filter((p) => p.type.id === 2).length,
    active: mockDb.participants.filter((p) => p.isActive).length,
  });

export function useGetCommitteeParticipantsStatistics() {
  return useQuery({
    queryKey: ["committee-participants-statistics"],
    queryFn: handleQuery,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
