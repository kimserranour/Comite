/**
 * Publishes a comment on a committee case into the mock database.
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

export interface CreateCommitteeCommentParams {
  CommitteeCaseId: number;
  Comment: string;
  Document?: {
    FileName: string;
    Url: string;
    FileSize: number;
  } | null;
}

const handleMutation = async (params: CreateCommitteeCommentParams) => {
  const committeeCaseCommentId = mockDb.generateId();

  mockDb.addComment(params.CommitteeCaseId, {
    committeeCaseCommentId,
    message: params.Comment,
    createdBy: "Tú",
    createdAt: new Date().toISOString(),
    fileName: params.Document?.FileName ?? null,
    fileUrl: params.Document?.Url ?? null,
  });

  return mockDelay({ CommitteeCaseCommentId: committeeCaseCommentId }, 300);
};

export function useCreateCommitteeComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["committee-create-comment"],
    mutationFn: handleMutation,
    meta: { successMessage: "Comentario publicado correctamente" },
    onSuccess: (_data, params) => {
      queryClient.invalidateQueries({
        queryKey: ["committee-case-comments-infinite", params.CommitteeCaseId],
      });
    },
  });
}
