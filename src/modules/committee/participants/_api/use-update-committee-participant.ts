import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeParticipantListItem } from "./types";

export interface UpdateCommitteeParticipantRequest {
  committeeParticipantId: number;
  /** New role ID (Analista, Secretario, etc.) */
  roleId: number;
  name?: string;
  email?: string;
}

const ROLE_NAMES: Record<number, string> = {
  1: "Analista",
  2: "Secretario",
  3: "Dirección",
  4: "Consejero Interno",
  5: "Consejero Externo",
  6: "Presidente",
};

const handleMutation = async (
  request: UpdateCommitteeParticipantRequest
): Promise<void> => {
  const participant = mockDb.participants.find(
    (item) => item.committeeParticipantId === request.committeeParticipantId
  );

  if (participant) {
    participant.role = {
      id: request.roleId,
      name: ROLE_NAMES[request.roleId],
    } as CommitteeParticipantListItem["role"];
    if (request.name) participant.name = request.name;
    if (request.email) participant.email = request.email;
  }

  await mockDelay(null, 400);
};

export function useUpdateCommitteeParticipant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Participante actualizado correctamente" },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["committee-participants"] });
      queryClient.invalidateQueries({ queryKey: ["committee-participant"] });
    },
  });
}
