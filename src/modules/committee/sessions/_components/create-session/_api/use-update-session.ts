import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@/hooks/use-navigate";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

import { CreatedSession } from "./types";

interface UpdateSessionParams {
  committeeSessionId: number;
  payload: CreatedSession;
}

const SESSION_TYPE_NAMES: Record<number, string> = {
  1: "En línea",
  2: "Virtual",
  3: "Presencial",
};

const handleMutation = async ({
  committeeSessionId,
  payload,
}: UpdateSessionParams): Promise<void> => {
  const session = mockDb.getSession(committeeSessionId);

  if (session) {
    session.type = {
      id: payload.Type.Id,
      name: SESSION_TYPE_NAMES[payload.Type.Id] ?? session.type.name,
    };
    session.isMayor = payload.IsMayor;
    session.scheduledAt = payload.ScheduledAt;
    session.caseCount = payload.CaseIds.length;
    session.participantCount = payload.Participants.length;
  }

  mockDb.sessionCaseIds.set(committeeSessionId, payload.CaseIds);
  mockDb.sessionParticipantIds.set(
    committeeSessionId,
    payload.Participants.map((participant) => participant.CommitteeParticipantId)
  );

  await mockDelay(null, 600);
};

export function useUpdateSession() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Sesión actualizada correctamente." },
    onSuccess: (_, { committeeSessionId }) => {
      navigate("/committee/sessions");
      queryClient.invalidateQueries({ queryKey: ["session"] });
      queryClient.invalidateQueries({ queryKey: ["committee-sessions"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-session-detail", committeeSessionId],
      });
    },
  });
}
