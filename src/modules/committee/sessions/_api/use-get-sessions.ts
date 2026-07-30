import { useQuery } from "@tanstack/react-query";

import { CommitteeSession } from "@/modules/committee/_api/types";

import { matchesSearch, mockDelay, paginate } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

export interface GetSessionsParams {
  /** Optional search string to filter by folio */
  search?: string;
  /** Optional session type ID filter ("1", "2", "3") */
  typeId?: string;
  /** Optional case size filter ("true" for Mayor, "false" for Menor) */
  isMayor?: string;
  /** Optional session status ID filter ("1", "2", "3") */
  statusId?: string;
  start: number;
  limit: number;
}

function applyFilters(
  sessions: CommitteeSession[],
  params: GetSessionsParams
): CommitteeSession[] {
  return sessions.filter((session) => {
    if (params.search && !matchesSearch(params.search, session.folio)) {
      return false;
    }
    if (params.typeId && String(session.type.id) !== params.typeId) {
      return false;
    }
    if (params.isMayor && String(session.isMayor) !== params.isMayor) {
      return false;
    }
    if (params.statusId && String(session.status.id) !== params.statusId) {
      return false;
    }
    return true;
  });
}

async function handleQuery(params: GetSessionsParams) {
  const filtered = applyFilters(mockDb.sessions, params);

  return mockDelay({
    sessions: paginate(filtered, params.start, params.limit),
    total: filtered.length,
  });
}

/**
 * Paginated, filterable list of committee sessions from the mock database.
 */
export function useGetSessions(params: GetSessionsParams) {
  return useQuery({
    queryKey: ["committee-sessions", params],
    queryFn: () => handleQuery(params),
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
