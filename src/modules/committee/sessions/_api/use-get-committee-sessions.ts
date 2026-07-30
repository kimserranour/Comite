import { useQuery } from "@tanstack/react-query";

import { CommitteeSession } from "@/modules/committee/_api/types";

import { matchesSearch, mockDelay, paginate } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

export interface GetCommitteeSessionsParams {
  search?: string;
  start: number;
  limit: number;
  enabled?: boolean;
}

const handleQuery = async (
  params: GetCommitteeSessionsParams
): Promise<{ sessions: CommitteeSession[]; total: number }> => {
  const filtered = mockDb.sessions.filter((session) =>
    params.search ? matchesSearch(params.search, session.folio) : true
  );

  return mockDelay({
    total: filtered.length,
    sessions: paginate(filtered, params.start, params.limit),
  });
};

export function useGetCommitteeSessions(params: GetCommitteeSessionsParams) {
  return useQuery({
    queryKey: ["committee-sessions", params],
    queryFn: () => handleQuery(params),
    refetchOnWindowFocus: false,
    retry: 0,
    enabled: params.enabled,
  });
}
