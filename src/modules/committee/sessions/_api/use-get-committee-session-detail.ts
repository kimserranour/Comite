import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "../../_mock/delay";
import { buildMockSessionDetail } from "../../_mock/sessions";
import { mockDb } from "../../_mock/store";
import { Session } from "../../cases/_components/case-details/detail-tabs/session/_api/types";

export interface UseGetCommitteeSessionDetailOptions {
  committeeSessionId: number;
  enabled?: boolean;
}

/**
 * Full detail of a committee session: participants, cases and statistics.
 */
export function useGetCommitteeSessionDetail({
  committeeSessionId,
  enabled = true,
}: UseGetCommitteeSessionDetailOptions) {
  return useQuery({
    queryKey: ["committee-session-detail", committeeSessionId],
    queryFn: async (): Promise<Session> => {
      const detail = buildMockSessionDetail(committeeSessionId);
      if (!detail) {
        throw new Error(`Sesión ${committeeSessionId} no encontrada`);
      }

      // Include cases attached through the demo's "add to session" flow
      const addedCaseIds = mockDb.sessionCaseIds.get(committeeSessionId) ?? [];
      const addedCases = addedCaseIds
        .map((caseId) => mockDb.getCase(caseId))
        .filter((committeeCase) => committeeCase !== undefined)
        .map((committeeCase) => ({
          committeeCaseId: committeeCase!.committeeCaseId,
          folio: committeeCase!.folio,
          clientName: committeeCase!.clientName,
          scope: committeeCase!.scope,
          totalAmount: committeeCase!.totalAmount,
          financingValue: committeeCase!.financingValue,
        }));

      const cases = [...detail.cases, ...addedCases];
      const current = mockDb.getSession(committeeSessionId);

      return mockDelay({
        ...detail,
        status: current?.status ?? detail.status,
        emailsSent: current?.emailsSent ?? detail.emailsSent,
        cases,
        statistics: { ...detail.statistics, caseCount: cases.length },
      });
    },
    enabled: enabled && committeeSessionId > 0,
    retry: 0,
  });
}
