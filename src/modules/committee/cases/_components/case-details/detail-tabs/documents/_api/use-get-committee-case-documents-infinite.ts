/**
 * Infinite-paginated committee case documents, served from the mock database.
 */
import { useInfiniteQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { mockDb } from "@/modules/committee/_mock/store";

import { CommitteeDocumentList } from "./types";

/** Number of documents fetched per page */
const PAGE_SIZE = 5;

export interface UseGetCommitteeCaseDocumentsInfiniteOptions {
  committeeCaseId: number;
  /** Filter by documents attached via comments (vs. directly to the case) */
  byComment?: boolean;
  enabled?: boolean;
}

interface HandleQueryParams {
  committeeCaseId: number;
  byComment: boolean;
  pageParam: number;
}

async function handleQuery({
  committeeCaseId,
  byComment,
  pageParam,
}: HandleQueryParams): Promise<CommitteeDocumentList> {
  const matching = mockDb
    .getDocuments(committeeCaseId)
    .filter((document) => document.fromConversation === byComment);

  const page = matching.slice(pageParam, pageParam + PAGE_SIZE);

  return mockDelay({
    total: matching.length,
    documents: page.map((document) => ({
      committeeCaseDocumentId: document.committeeCaseDocumentId,
      documentId: document.committeeCaseDocumentId,
      fileName: document.fileName,
      extension: document.fileName.split(".").pop() ?? "",
      fileSize: document.sizeInBytes,
      uploadDate: document.uploadedAt,
      uploadedBy: { id: 0, name: document.uploadedBy },
      url: document.fileUrl,
      label: document.fromConversation
        ? ("Información adicional" as const)
        : ("Comité" as const),
      byComment: document.fromConversation,
    })),
  });
}

export function useGetCommitteeCaseDocumentsInfinite({
  committeeCaseId,
  byComment = false,
  enabled = true,
}: UseGetCommitteeCaseDocumentsInfiniteOptions) {
  return useInfiniteQuery({
    queryKey: ["committee-case-documents-infinite", committeeCaseId, byComment],
    queryFn: ({ pageParam }) =>
      handleQuery({ committeeCaseId, byComment, pageParam }),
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
