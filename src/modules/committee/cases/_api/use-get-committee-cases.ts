/**
 * Paginated list of committee cases, served from the in-memory mock database.
 * Filtering, searching and pagination run locally to mirror the real endpoint.
 */
import { useQuery } from "@tanstack/react-query";

import { matchesSearch, mockDelay, paginate } from "../../_mock/delay";
import { mockDb } from "../../_mock/store";
import { CommitteeCaseListItem } from "./types";

export interface GetCommitteeCasesParams {
  search?: string;
  sesionValue?: string;
  isMayor?: string;
  typeIdValue?: string;
  hasSession?: boolean;
  statusID?: number;
  resolutionStatusId?: number;
  start: number;
  limit: number;
}

/** Maps the analysis type filter id used by the UI to its domain label. */
const TYPE_ID_TO_ANALYSIS_TYPE: Record<string, string> = {
  "1": "Tradicional",
  "2": "Ekatena",
};

function applyFilters(
  cases: CommitteeCaseListItem[],
  params: GetCommitteeCasesParams
): CommitteeCaseListItem[] {
  return cases.filter((committeeCase) => {
    if (
      params.search &&
      !matchesSearch(
        params.search,
        committeeCase.clientName,
        committeeCase.folio,
        committeeCase.analystName
      )
    ) {
      return false;
    }

    if (
      params.hasSession !== undefined &&
      Boolean(committeeCase.session) !== params.hasSession
    ) {
      return false;
    }

    if (params.isMayor !== undefined) {
      const isMayor = committeeCase.classification === "MAYOR";
      if (isMayor !== (params.isMayor === "true")) return false;
    }

    if (params.typeIdValue) {
      const expectedType = TYPE_ID_TO_ANALYSIS_TYPE[params.typeIdValue];
      if (expectedType && committeeCase.analysisType !== expectedType) {
        return false;
      }
    }

    if (
      params.statusID !== undefined &&
      committeeCase.dictamenStatus?.id !== params.statusID
    ) {
      return false;
    }

    if (
      params.resolutionStatusId !== undefined &&
      committeeCase.resolutionStatus?.id !== params.resolutionStatusId
    ) {
      return false;
    }

    return true;
  });
}

const handleQuery = async (
  params: GetCommitteeCasesParams
): Promise<{ cases: CommitteeCaseListItem[]; total: number }> => {
  const filtered = applyFilters(mockDb.cases, params);

  return mockDelay({
    total: filtered.length,
    cases: paginate(filtered, params.start, params.limit),
  });
};

/** Fetch paginated committee cases with optional filters */
export function useGetCommitteeCases(params: GetCommitteeCasesParams) {
  return useQuery({
    queryKey: ["committee-cases", params],
    queryFn: () => handleQuery(params),
    refetchOnWindowFocus: false,
    retry: 0,
  });
}
