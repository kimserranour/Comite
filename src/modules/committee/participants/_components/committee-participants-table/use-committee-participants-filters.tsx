import { useEffect, useState } from "react";
import { useSearchParams } from "@/hooks/use-search-params";

import { useDebounce } from "@/hooks/useDebounce";

import { LIMIT_PARAM, QUERY_PARAM, SEGMENT_PARAM, START_PARAM } from "./params";

/** Segment filter type: "all", 1 (Internos), or 2 (Externos) */
export type SegmentType = "all" | 1 | 2;

/** Segment filter options for the participant type dropdown */
export const SEGMENTS: { key: SegmentType; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: 1, label: "Internos" },
  { key: 2, label: "Externos" },
];

/**
 * Manages URL search params for the committee participants table filters.
 * Keeps filter state synchronized with the URL so it is shareable and persists on refresh.
 */
export function useCommitteeParticipantsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Local search input — updated immediately as the user types
  const [searchInput, setSearchInput] = useState(
    searchParams.get(QUERY_PARAM) ?? ""
  );
  // Debounced version used for API calls
  const debouncedSearch = useDebounce(searchInput);

  // Pagination: page start index and page size
  const start = Number(searchParams.get(START_PARAM) ?? "0");
  const limit = Number(searchParams.get(LIMIT_PARAM) ?? "10");

  // Type segment: parses from URL, defaults to "all"; 1 = Internos, 2 = Externos
  const segmentParam = searchParams.get(SEGMENT_PARAM);
  const typeId: SegmentType =
    segmentParam === null || segmentParam === "all"
      ? "all"
      : (Number(segmentParam) as 1 | 2);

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

  /** Updates the type segment filter and resets pagination to page 0 */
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
    typeId,
    setSearchInput,
    setSegment,
  };
}
