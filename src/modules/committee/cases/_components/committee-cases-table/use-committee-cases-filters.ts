import { useEffect, useState } from "react";
import { useSearchParams } from "@/hooks/use-search-params";

import { useDebounce } from "@/hooks/useDebounce";

import {
  HAS_SESSION_PARAM,
  LIMIT_PARAM,
  QUERY_PARAM,
  SIZE_PARAM,
  START_PARAM,
  TYPE_PARAM,
} from "./params";

/**
 * Manages URL search params for the committee cases table filters.
 * Keeps filter state synchronized with the URL so it is shareable and persists on refresh.
 * Debounces the search input to avoid excessive URL updates while the user types.
 */
export function useCommitteeCasesFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Local search input state — updated immediately as the user types
  const [searchInput, setSearchInput] = useState(
    searchParams.get(QUERY_PARAM) ?? ""
  );
  // Debounced version used for API calls (avoids a request on every keystroke)
  const debouncedSearch = useDebounce(searchInput);

  // Parse current filter values from URL params, defaulting to "all"
  const hasSessionFilter = searchParams.get(HAS_SESSION_PARAM) ?? "all";
  const sizeFilter = searchParams.get(SIZE_PARAM) ?? "all";
  const typeIdFilter = searchParams.get(TYPE_PARAM) ?? "all";

  // Pagination: page start index and page size
  const start = Number(searchParams.get(START_PARAM) ?? "0");
  const limit = Number(searchParams.get(LIMIT_PARAM) ?? "10");

  /**
   * Syncs the debounced search value to the URL.
   * Runs whenever debouncedSearch changes.
   * Resets pagination to page 0 when a search is applied.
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
        // Reset to first page whenever search changes
        currentSearchParams.set(START_PARAM, "0");
        return currentSearchParams;
      },
      { replace: true }
    );
  }, [debouncedSearch, searchParams, setSearchParams]);

  /** Updates the session filter and resets pagination to page 0 */
  function handleHasSessionChange(value: string) {
    setSearchParams((currentSearchParams) => {
      if (value === "all") currentSearchParams.delete(HAS_SESSION_PARAM);
      else currentSearchParams.set(HAS_SESSION_PARAM, value);
      currentSearchParams.set(START_PARAM, "0");
      return currentSearchParams;
    });
  }

  /** Updates the case size filter (Mayor/Menor) and resets pagination to page 0 */
  function handleSizeChange(value: string) {
    setSearchParams((currentSearchParams) => {
      if (value === "all") currentSearchParams.delete(SIZE_PARAM);
      else currentSearchParams.set(SIZE_PARAM, value);
      currentSearchParams.set(START_PARAM, "0");
      return currentSearchParams;
    });
  }

  /** Updates the analysis type filter and resets pagination to page 0 */
  function handleTypeIdChange(value: string) {
    setSearchParams((currentSearchParams) => {
      if (value === "all") currentSearchParams.delete(TYPE_PARAM);
      else currentSearchParams.set(TYPE_PARAM, value);
      currentSearchParams.set(START_PARAM, "0");
      return currentSearchParams;
    });
  }

  return {
    searchInput,
    debouncedSearch,
    start,
    limit,
    hasSessionFilter,
    sizeFilter,
    typeIdFilter,
    setSearchInput,
    handleHasSessionChange,
    handleSizeChange,
    handleTypeIdChange,
  };
}
