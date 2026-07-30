import { sizeDataFilter } from "@/modules/committee/_api/filter-options";
import { FilterOption } from "@/modules/committee/_api/types";

/**
 * Returns the static filter options for the sessions table.
 * Includes session type, size, and status filter dropdown options.
 */
export function useGetSessionsFiltersOptions() {
  /** Session type filter options */
  const typeOptions: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "En línea", value: "1" },
    { label: "Virtual", value: "2" },
    { label: "Presencial", value: "3" },
  ];

  /** Session status filter options */
  const statusOptions: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Programada", value: "1" },
    { label: "En curso", value: "2" },
    { label: "Finalizada", value: "3" },
  ];

  return {
    typeOptions,
    sizeDataFilter,
    statusOptions,
  };
}
