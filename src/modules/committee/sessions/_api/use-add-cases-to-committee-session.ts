import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

interface AddCasesToSessionRequest {
  sessionId: number;
  caseIds: number[];
}

async function handleAddCasesToSession(params: AddCasesToSessionRequest) {
  const session = mockDb.getSession(params.sessionId);
  if (!session) return null;

  const existing = mockDb.sessionCaseIds.get(params.sessionId) ?? [];
  const merged = Array.from(new Set([...existing, ...params.caseIds]));
  mockDb.sessionCaseIds.set(params.sessionId, merged);

  // Attach the session to each case and move it into "En sesión"
  params.caseIds.forEach((caseId) => {
    const committeeCase = mockDb.getCase(caseId);
    if (!committeeCase) return;
    committeeCase.session = { id: session.committeeSessionId, name: session.folio };
    committeeCase.dictamenStatus = {
      id: 2,
      name: "En sesión",
    } as typeof committeeCase.dictamenStatus;
  });

  session.caseCount += params.caseIds.length;

  return mockDelay(null, 500);
}

export function useAddCasesToCommitteeSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleAddCasesToSession,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["committee-cases"] });
      queryClient.invalidateQueries({ queryKey: ["committee-sessions"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-statistics"],
      });
      queryClient.invalidateQueries({
        queryKey: ["committee-session-detail", variables.sessionId],
      });
    },
    meta: { successMessage: "Casos agregados a la sesión correctamente" },
  });
}
