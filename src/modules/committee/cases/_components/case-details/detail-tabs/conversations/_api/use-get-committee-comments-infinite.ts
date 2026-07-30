/**
 * Infinite-paginated committee case comments, served from the mock database.
 */
import { useInfiniteQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

import { CommitteeCommentList } from "./types";

/** Number of comments fetched per page */
const PAGE_SIZE = 5;

export interface UseGetCommitteeCaseCommentsInfiniteOptions {
  committeeCaseId: number;
  enabled?: boolean;
}

interface HandleQueryParams {
  committeeCaseId: number;
  pageParam: number;
}

async function handleQuery({
  committeeCaseId,
  pageParam,
}: HandleQueryParams): Promise<CommitteeCommentList> {
  const allComments = mockDb.getComments(committeeCaseId);
  const page = allComments.slice(pageParam, pageParam + PAGE_SIZE);

  return mockDelay({
    total: allComments.length,
    comments: page.map((comment) => ({
      committeeCaseCommentId: comment.committeeCaseCommentId,
      comment: comment.message,
      createdAt: comment.createdAt,
      author: { id: 0, name: comment.createdBy },
      role: null,
      document: comment.fileName
        ? {
            committeeCaseDocumentId: comment.committeeCaseCommentId,
            fileName: comment.fileName,
            extension: comment.fileName.split(".").pop() ?? "",
            fileSize: 512_000,
            url: comment.fileUrl ?? "",
          }
        : null,
    })),
  });
}

export function useGetCommitteeCaseCommentsInfinite({
  committeeCaseId,
  enabled = true,
}: UseGetCommitteeCaseCommentsInfiniteOptions) {
  return useInfiniteQuery({
    queryKey: ["committee-case-comments-infinite", committeeCaseId],
    queryFn: ({ pageParam }) => handleQuery({ committeeCaseId, pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _allPages, currentPageParam) => {
      const loadedSoFar = (currentPageParam as number) + PAGE_SIZE;
      return loadedSoFar < lastPage.total ? loadedSoFar : null;
    },
    enabled: enabled && !!committeeCaseId,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
