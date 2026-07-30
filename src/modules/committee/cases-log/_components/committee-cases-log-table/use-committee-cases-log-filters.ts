import { useEffect, useState } from "react";
import { useSearchParams } from "@/hooks/use-search-params";

import { useDebounce } from "@/hooks/useDebounce";

import { ResolutionStatusId, SegmentType } from "../../_api/types";
import { LIMIT_PARAM, QUERY_PARAM, SEGMENT_PARAM, START_PARAM } from "./params";

/**
 * Manages URL search params for the cases log table filters.
 * Keeps filter state synchronized with the URL so it is shareable and persists on refresh.
 */
export function useCommitteeCasesLogFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Local search input state — updated immediately as the user types
  const [searchInput, setSearchInput] = useState(
    searchParams.get(QUERY_PARAM) ?? ""
  );
  // Debounced version used for API calls
  const debouncedSearch = useDebounce(searchInput);

  // Pagination: page start index and page size
  const start = Number(searchParams.get(START_PARAM) ?? "0");
  const limit = Number(searchParams.get(LIMIT_PARAM) ?? "10");

  // Segment filter: parses from URL, defaults to "all"
  const segmentParam = searchParams.get(SEGMENT_PARAM);
  const segment: SegmentType =
    segmentParam === null || segmentParam === "all"
      ? "all"
      : (Number(segmentParam) as ResolutionStatusId);

  /**
   * Syncs the debounced search value to the URL.
   * Resets pagination to page 0 whenever the search changes.
   */
  useEffect(() => {
    const currentQuery = searchParams.get(QUERY_PARAM) ?? "";
    if (debouncedSearch === currentQuery) return;

    setSearchParams(
      (currentSearchParams) => {
        if (!debouncedSearch) {
          currentSearchParams.delete(QUERY_PARAM);
        } else {
          currentSearchParams.set(QUERY_PARAM, debouncedSearch);
        }
        currentSearchParams.set(START_PARAM, "0");
        return currentSearchParams;
      },
      { replace: true }
    );
  }, [debouncedSearch, searchParams, setSearchParams]);

  /** Updates the resolution segment filter and resets pagination to page 0 */
  const setSegment = (key: SegmentType) => {
    setSearchParams((prev) => {
      if (key === "all") {
        prev.delete(SEGMENT_PARAM);
      } else {
        prev.set(SEGMENT_PARAM, String(key));
      }
      prev.set(START_PARAM, "0");
      return prev;
    });
  };

  return {
    searchInput,
    debouncedSearch,
    start,
    limit,
    segment,
    setSearchInput,
    setSegment,
  };
}
