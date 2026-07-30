/**
 * Provides static filter option lists for the Committee Cases table.
 * These are hardcoded options — no API call needed.
 */
import { sizeDataFilter } from "@/modules/committee/_api/filter-options";
import { FilterOption } from "@/modules/committee/_api/types";

/** Returns filter option arrays used in the Committee Cases table filters */
export function useGetFiltersOptions() {
  /** Filter options for "has session" — all, without session, with session */
  const hasSessionDataFilter: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Sin sesión", value: "false" },
    { label: "Con sesión", value: "true" },
  ];

  /** Filter options for analysis type — all, Tradicional, Ekatena */
  const typeIdDataFilter: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Tradicional", value: "1" },
    { label: "Ekatena", value: "2" },
  ];

  return {
    hasSessionDataFilter,
    sizeDataFilter,
    typeIdDataFilter,
  };
}
