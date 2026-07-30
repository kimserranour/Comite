import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@/hooks/use-navigate";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

import { CreatedSession } from "./types";

const SESSION_TYPE_NAMES: Record<number, string> = {
  1: "En línea",
  2: "Virtual",
  3: "Presencial",
};

/** Creates a committee session in the mock database. */
const handleMutation = async (payload: CreatedSession): Promise<void> => {
  const committeeSessionId = mockDb.generateId();
  const folio = `SES-2026-${String(committeeSessionId).slice(-3)}`;

  mockDb.sessions = [
    {
      committeeSessionId,
      folio,
      type: {
        id: payload.Type.Id,
        name: SESSION_TYPE_NAMES[payload.Type.Id] ?? "Virtual",
      },
      isMayor: payload.IsMayor,
      scheduledAt: payload.ScheduledAt,
      caseCount: payload.CaseIds.length,
      participantCount: payload.Participants.length,
      status: { id: 1, name: "Programada" },
      emailsSent: true,
    },
    ...mockDb.sessions,
  ];

  mockDb.sessionCaseIds.set(committeeSessionId, payload.CaseIds);
  mockDb.sessionParticipantIds.set(
    committeeSessionId,
    payload.Participants.map((participant) => participant.CommitteeParticipantId)
  );

  // Attach the new session to each selected case
  payload.CaseIds.forEach((caseId) => {
    const committeeCase = mockDb.getCase(caseId);
    if (!committeeCase) return;
    committeeCase.session = { id: committeeSessionId, name: folio };
    committeeCase.dictamenStatus = {
      id: 2,
      name: "En sesión",
    } as typeof committeeCase.dictamenStatus;
  });

  await mockDelay(null, 600);
};

export function useCreateSession() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Sesión creada correctamente." },
    onSuccess: () => {
      navigate("/committee/sessions");
      queryClient.invalidateQueries({ queryKey: ["session"] });
      queryClient.invalidateQueries({ queryKey: ["committee-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["committee-cases"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-statistics"],
      });
    },
  });
}
