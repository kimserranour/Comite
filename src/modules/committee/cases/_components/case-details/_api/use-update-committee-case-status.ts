/**
 * Moves a committee case to another status in the mock database.
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

/** Numeric IDs for each committee case status — used when transitioning states */
export const COMMITTEE_STATUS_IDS = {
  PENDIENTE_DE_SESION: 1,
  EN_SESION: 2,
  PENDIENTE_DICTAMEN: 3,
  EN_FIRMA: 4,
  RESUELTO: 5,
  ENTREGADO: 6,
} as const;

/** Union type derived from the values of COMMITTEE_STATUS_IDS */
export type CommitteeStatusId =
  (typeof COMMITTEE_STATUS_IDS)[keyof typeof COMMITTEE_STATUS_IDS];

const STATUS_NAMES: Record<number, string> = {
  1: "Pendiente de sesión",
  2: "En sesión",
  3: "Pendiente dictamen",
  4: "En firma",
  5: "Resuelto",
  6: "Entregado",
};

export interface UseUpdateCommitteeCaseStatusOptions {
  /** ID of the committee case to update */
  committeeCaseId: number;
  /** Target status ID to transition to */
  statusId: CommitteeStatusId;
}

export function useUpdateCommitteeCaseStatus({
  committeeCaseId,
  statusId,
}: UseUpdateCommitteeCaseStatusOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const committeeCase = mockDb.getCase(committeeCaseId);
      if (committeeCase) {
        committeeCase.dictamenStatus = {
          id: statusId,
          name: STATUS_NAMES[statusId],
        } as typeof committeeCase.dictamenStatus;

        if (statusId === COMMITTEE_STATUS_IDS.ENTREGADO) {
          committeeCase.deliveredAt = new Date().toISOString();
        }
      }
      await mockDelay(null, 500);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["committee-case-details", committeeCaseId],
      });
      queryClient.invalidateQueries({ queryKey: ["committee-case-status"] });
      queryClient.invalidateQueries({ queryKey: ["committee-cases"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-statistics"],
      });
    },
    meta: {
      successMessage: "Estatus del caso actualizado correctamente",
    },
  });
}
