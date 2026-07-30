import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

interface UpdateSessionStatusParams {
  committeeSessionId: number;
  /** The new status ID to set (1 = Programada, 2 = En curso, 3 = Finalizada) */
  statusId: number;
}

const SESSION_STATUS_NAMES: Record<number, string> = {
  1: "Programada",
  2: "En curso",
  3: "Finalizada",
};

/** Case status applied to every case in the session when it starts/ends. */
const SESSION_STATUS_TO_CASE_STATUS: Record<
  number,
  { id: number; name: string }
> = {
  2: { id: 2, name: "En sesión" },
  3: { id: 3, name: "Pendiente dictamen" },
};

async function handleUpdateSessionStatus({
  committeeSessionId,
  statusId,
}: UpdateSessionStatusParams): Promise<void> {
  const session = mockDb.getSession(committeeSessionId);
  if (session && SESSION_STATUS_NAMES[statusId]) {
    session.status = { id: statusId, name: SESSION_STATUS_NAMES[statusId] };
  }

  // Cascade the corresponding status onto the session's cases
  const caseStatus = SESSION_STATUS_TO_CASE_STATUS[statusId];
  if (caseStatus) {
    mockDb.cases
      .filter((item) => item.session?.id === committeeSessionId)
      .forEach((item) => {
        item.dictamenStatus =
          caseStatus as typeof item.dictamenStatus;
      });
  }

  await mockDelay(null, 500);
}

export function useUpdateCommitteeSessionStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleUpdateSessionStatus,
    onSuccess: (_, { committeeSessionId }) => {
      queryClient.invalidateQueries({
        queryKey: ["committee-session-detail", committeeSessionId],
      });
      queryClient.invalidateQueries({ queryKey: ["committee-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["committee-case-status"] });
      queryClient.invalidateQueries({ queryKey: ["committee-case-details"] });
      queryClient.invalidateQueries({ queryKey: ["committee-cases"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-statistics"],
      });
    },
    meta: { successMessage: "Sesión actualizada correctamente" },
  });
}
