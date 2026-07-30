/**
 * Removes a document from a committee case in the mock database.
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

interface DeleteCommitteeCaseDocumentParams {
  committeeCaseDocumentId: number;
  /** Parent case ID — used to invalidate the correct query keys */
  committeeCaseId: number;
}

const handleMutation = async ({
  committeeCaseDocumentId,
  committeeCaseId,
}: DeleteCommitteeCaseDocumentParams) => {
  mockDb.removeDocument(committeeCaseId, committeeCaseDocumentId);
  await mockDelay(null, 300);
};

export function useDeleteCommitteeCaseDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Documento eliminado correctamente." },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: [
          "committee-case-documents-infinite",
          variables.committeeCaseId,
        ],
      });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-details", variables.committeeCaseId],
      });
    },
  });
}
