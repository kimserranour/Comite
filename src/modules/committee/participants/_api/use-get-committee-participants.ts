import { useQuery } from "@tanstack/react-query";

import { matchesSearch, mockDelay, paginate } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeParticipantListItem } from "./types";

export interface GetCommitteeParticipantsParams {
  /** Optional search string to filter by name or email */
  search?: string;
  /** Optional participant type filter ID (1 = Interno, 2 = Externo) */
  typeId?: 1 | 2;
  start: number;
  limit: number;
  isActive?: boolean;
}

const handleQuery = async (
  params: GetCommitteeParticipantsParams
): Promise<{ participants: CommitteeParticipantListItem[]; total: number }> => {
  const filtered = mockDb.participants.filter((participant) => {
    if (
      params.search &&
      !matchesSearch(params.search, participant.name, participant.email)
    ) {
      return false;
    }
    if (params.typeId !== undefined && participant.type.id !== params.typeId) {
      return false;
    }
    if (
      params.isActive !== undefined &&
      participant.isActive !== params.isActive
    ) {
      return false;
    }
    return true;
  });

  return mockDelay({
    total: filtered.length,
    participants: paginate(filtered, params.start, params.limit),
  });
};

export function useGetCommitteeParticipants(
  params: GetCommitteeParticipantsParams
) {
  return useQuery({
    queryKey: ["committee-participants", params],
    queryFn: () => handleQuery(params),
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
