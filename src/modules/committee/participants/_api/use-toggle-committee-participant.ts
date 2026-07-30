import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

const handleMutation = async (
  committeeParticipantId: number
): Promise<void> => {
  const participant = mockDb.participants.find(
    (item) => item.committeeParticipantId === committeeParticipantId
  );
  if (participant) participant.isActive = !participant.isActive;

  await mockDelay(null, 300);
};

export function useToggleCommitteeParticipant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Estado actualizado correctamente" },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["committee-participants"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-participants-statistics"],
      });
    },
  });
}
