/**
 * Full detail of a single committee case, built from the mock database.
 */
import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { buildMockCaseDetail } from "@/modules/committee/_mock/case-details";
import { mockDb } from "@/modules/committee/_mock/store";

import { CommitteeCaseDetail } from "./types";

export interface UseGetCaseDetailOptions {
  /** ID of the committee case to fetch */
  caseId: number;
  /** Whether the query should run (defaults to true). */
  enabled?: boolean;
}

/**
 * Fetch full detail for a single committee case by ID.
 * The query is disabled when caseId <= 0 to avoid unnecessary requests.
 */
export function useGetCaseDetail({ caseId }: UseGetCaseDetailOptions) {
  return useQuery({
    queryKey: ["committee-case-details", caseId],
    queryFn: async (): Promise<CommitteeCaseDetail> => {
      const detail = buildMockCaseDetail(caseId);
      if (!detail) throw new Error(`Caso ${caseId} no encontrado`);

      // Reflect status/resolution changes made through the demo mutations
      const current = mockDb.getCase(caseId);
      const resolutionComment =
        mockDb.resolutionComments.get(caseId) ?? detail.resolutionComment;

      return mockDelay({
        ...detail,
        dictamenStatus: current?.dictamenStatus ?? detail.dictamenStatus,
        resolutionStatus: current?.resolutionStatus ?? detail.resolutionStatus,
        session: current?.session ?? detail.session,
        resolutionComment,
        documentCount: mockDb.getDocuments(caseId).length,
      });
    },
    enabled: caseId > 0,
    retry: 0,
  });
}
