import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeParticipantListItem } from "./types";

export interface GetCommitteeParticipantsParams {
  /** The committee participant ID to fetch */
  participantId: number;
}

const handleQuery = async (
  participantId: number
): Promise<CommitteeParticipantListItem> => {
  const participant = mockDb.participants.find(
    (item) => item.committeeParticipantId === participantId
  );
  if (!participant) {
    throw new Error(`Participante ${participantId} no encontrado`);
  }
  return mockDelay(participant, 200);
};

export function useGetCommitteeParticipantById({
  participantId,
}: GetCommitteeParticipantsParams) {
  return useQuery({
    queryKey: ["committee-participant", participantId],
    queryFn: () => handleQuery(participantId),
    enabled: participantId > 0,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
