import { useEffect, useState } from "react";
import { useSearchParams } from "@/hooks/use-search-params";

import { useDebounce } from "@/hooks/useDebounce";

import {
  LIMIT_PARAM,
  SEARCH_PARAM,
  SIZE_PARAM,
  START_PARAM,
  STATUS_PARAM,
  TYPE_PARAM,
} from "./params";

/**
 * Manages URL search params for the committee sessions table filters.
 * Keeps filter state synchronized with the URL so it is shareable and persists on refresh.
 */
export function useCommitteeSessionsFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Local search input — updated immediately as the user types
  const [searchInput, setSearchInput] = useState(
    searchParams.get(SEARCH_PARAM) ?? ""
  );
  // Debounced version used for API calls
  const debouncedSearch = useDebounce(searchInput);

  // Parse current filter values from URL params, defaulting to "all"
  const typeFilter = searchParams.get(TYPE_PARAM) ?? "all";
  const sizeFilter = searchParams.get(SIZE_PARAM) ?? "all";
  const statusFilter = searchParams.get(STATUS_PARAM) ?? "all";

  // Pagination: page start index and page size
  const start = Number(searchParams.get(START_PARAM) ?? "0");
  const limit = Number(searchParams.get(LIMIT_PARAM) ?? "10");

  /**
   * Syncs the debounced search value to the URL.
   * Resets pagination to page 0 whenever the search changes.
   */
  useEffect(() => {
    const currentQuery = searchParams.get(SEARCH_PARAM) ?? "";
    if (debouncedSearch === currentQuery) return;

    setSearchParams(
      (currentSearchParams) => {
        if (!debouncedSearch) {
          currentSearchParams.delete(SEARCH_PARAM);
        } else {
          currentSearchParams.set(SEARCH_PARAM, debouncedSearch);
        }
        currentSearchParams.set(START_PARAM, "0");
        return currentSearchParams;
      },
      { replace: true }
    );
  }, [debouncedSearch, searchParams, setSearchParams]);

  /** Updates the session type filter and resets pagination to page 0 */
  function handleTypeChange(value: string) {
    setSearchParams((currentSearchParams) => {
      if (value === "all") currentSearchParams.delete(TYPE_PARAM);
      else currentSearchParams.set(TYPE_PARAM, value);
      currentSearchParams.set(START_PARAM, "0");
      return currentSearchParams;
    });
  }

  /** Updates the case size filter and resets pagination to page 0 */
  function handleSizeChange(value: string) {
    setSearchParams((currentSearchParams) => {
      if (value === "all") currentSearchParams.delete(SIZE_PARAM);
      else currentSearchParams.set(SIZE_PARAM, value);
      currentSearchParams.set(START_PARAM, "0");
      return currentSearchParams;
    });
  }

  /** Updates the session status filter and resets pagination to page 0 */
  function handleStatusChange(value: string) {
    setSearchParams((currentSearchParams) => {
      if (value === "all") currentSearchParams.delete(STATUS_PARAM);
      else currentSearchParams.set(STATUS_PARAM, value);
      currentSearchParams.set(START_PARAM, "0");
      return currentSearchParams;
    });
  }

  return {
    searchInput,
    debouncedSearch,
    start,
    limit,
    typeFilter,
    sizeFilter,
    statusFilter,
    setSearchInput,
    handleTypeChange,
    handleSizeChange,
    handleStatusChange,
  };
}
