import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { MOCK_PLATFORM_USERS } from "../../_mock/participants";
import { mockDb } from "../../_mock/store";
import { CommitteeParticipantListItem } from "./types";

export interface CreateCommitteeParticipantRequest {
  /** Existing user ID to invite */
  userId?: number;
  /** Full name of the participant (used when inviting an external person) */
  name?: string;
  /** Email of the participant (used when inviting an external person) */
  email?: string;
  /** Participant type ID (1 = Interno, 2 = Externo) */
  typeId: number;
  /** Role ID (Analista, Secretario, Dirección, etc.) */
  roleId: number;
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
  request: CreateCommitteeParticipantRequest
): Promise<{ CommitteeParticipantId: number }> => {
  const platformUser = MOCK_PLATFORM_USERS.find(
    (user) => user.id === request.userId
  );

  const committeeParticipantId = mockDb.generateId();
  const participant: CommitteeParticipantListItem = {
    committeeParticipantId,
    name: request.name ?? platformUser?.name ?? "Sin nombre",
    email: request.email ?? platformUser?.email ?? "",
    type: {
      id: request.typeId,
      name: request.typeId === 1 ? "Interno" : "Externo",
    },
    role: {
      id: request.roleId,
      name: ROLE_NAMES[request.roleId],
    } as CommitteeParticipantListItem["role"],
    isActive: true,
  };

  mockDb.participants = [participant, ...mockDb.participants];
  return mockDelay({ CommitteeParticipantId: committeeParticipantId }, 400);
};

export function useCreateCommitteeParticipant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Invitado agregado correctamente" },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] });
      queryClient.invalidateQueries({ queryKey: ["committee-participants"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-participants-statistics"],
      });
    },
  });
}
