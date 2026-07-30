import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";

interface ResendEmailsParams {
  committeeSessionId: number;
}

async function handleResendEmails({
  committeeSessionId,
}: ResendEmailsParams): Promise<void> {
  const session = mockDb.getSession(committeeSessionId);
  if (session) session.emailsSent = true;

  await mockDelay(null, 600);
}

/**
 * Simulates resending the session invitation emails to every participant.
 */
export function useResendCommitteeSessionEmails() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleResendEmails,
    onSuccess: (_, { committeeSessionId }) => {
      queryClient.invalidateQueries({ queryKey: ["committee-sessions"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-session-detail", committeeSessionId],
      });
    },
    meta: { successMessage: "Correos reenviados correctamente" },
  });
}
