/**
 * Registers an uploaded document with a committee case in the mock database.
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

interface CreateCommitteeCaseDocumentParams {
  committeeCaseId: number;
  blobUrl: string;
  blobName: string;
  fileSizeBytes: number;
}

const handleMutation = async (params: CreateCommitteeCaseDocumentParams) => {
  const committeeCaseDocumentId = mockDb.generateId();

  mockDb.addDocument(params.committeeCaseId, {
    committeeCaseDocumentId,
    fileName: params.blobName,
    fileUrl: params.blobUrl,
    uploadedBy: "Tú",
    uploadedAt: new Date().toISOString(),
    sizeInBytes: params.fileSizeBytes,
    fromConversation: false,
  });

  return mockDelay({ committeeCaseDocumentId }, 300);
};

export function useCreateCommitteeCaseDocument(committeeCaseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: handleMutation,
    meta: { successMessage: "Documento cargado correctamente." },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["committee-case-documents-infinite", committeeCaseId],
      });
      queryClient.invalidateQueries({
        queryKey: ["committee-case-details", committeeCaseId],
      });
    },
  });
}
