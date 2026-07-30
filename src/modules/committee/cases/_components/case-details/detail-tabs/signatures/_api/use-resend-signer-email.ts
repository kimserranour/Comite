import { useMutation } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";

interface ResendSignerEmailParams {
  committeeCaseId: number;
  /** Participant to notify; omit to resend to every signer */
  committeeParticipantId?: number;
}

async function handleResendSignerEmail(
  _params: ResendSignerEmailParams
): Promise<void> {
  await mockDelay(null, 500);
}

/**
 * Simulates resending the signature invitation email to one or all signers.
 */
export function useResendSignerEmail() {
  return useMutation({
    mutationFn: handleResendSignerEmail,
    meta: { successMessage: "Correo reenviado correctamente" },
  });
}
