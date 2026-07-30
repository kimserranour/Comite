/**
 * Registers a committee case resolution in the mock database.
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

export interface UpdateCaseResolutionRequest {
  committeeCaseId: number;
  /** Resolution status ID as a string, matching the select value */
  resolution: string;
  /** Optional comment explaining the resolution */
  comment: string;
}

const RESOLUTION_NAMES: Record<number, string> = {
  1: "Autorizado",
  2: "No autorizado",
  3: "Rechazado",
  4: "Condicionado",
  5: "Cancelado",
};

const handleMutation = async (
  request: UpdateCaseResolutionRequest
): Promise<void> => {
  const committeeCase = mockDb.getCase(request.committeeCaseId);
  const resolutionId = Number(request.resolution);

  if (committeeCase && RESOLUTION_NAMES[resolutionId]) {
    committeeCase.resolutionStatus = {
      id: resolutionId,
      name: RESOLUTION_NAMES[resolutionId],
    } as typeof committeeCase.resolutionStatus;

    // Registering a resolution moves the case into the signing stage
    committeeCase.dictamenStatus = { id: 4, name: "En firma" } as typeof committeeCase.dictamenStatus;
    committeeCase.totalSigners = committeeCase.totalSigners || 4;
  }

  mockDb.resolutionComments.set(request.committeeCaseId, request.comment);
  await mockDelay(null, 500);
};

export function useUpdateCaseResolution() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMutation,
    onSuccess: (_data, { committeeCaseId }) => {
      queryClient.invalidateQueries({
        queryKey: ["committee-case-details", committeeCaseId],
      });
      queryClient.invalidateQueries({ queryKey: ["committee-case-status"] });
      queryClient.invalidateQueries({ queryKey: ["committee-cases"] });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-statistics"],
      });
    },
    meta: { successMessage: "Resolución guardada correctamente" },
  });
}
