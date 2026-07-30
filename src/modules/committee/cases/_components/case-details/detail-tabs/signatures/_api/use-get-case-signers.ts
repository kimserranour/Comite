import { useQuery } from "@tanstack/react-query";

import { mockDelay } from "@/modules/committee/_mock/delay";
import { buildMockCaseSigners } from "@/modules/committee/_mock/case-details";

import { CommitteeCaseSigners } from "./types";

export interface UseGetCommitteeCaseSignersProps {
  /** The committee case ID to fetch signers for */
  committeCaseId: string;
}

async function handleQuery(
  committeCaseId: string
): Promise<CommitteeCaseSigners> {
  return mockDelay(buildMockCaseSigners(Number(committeCaseId)));
}

export function useGetCommitteeCaseSigners({
  committeCaseId,
}: UseGetCommitteeCaseSignersProps) {
  return useQuery({
    queryKey: ["committee-case-signers", committeCaseId],
    queryFn: () => handleQuery(committeCaseId),
    enabled: !!committeCaseId,
    retry: 0,
  });
}
