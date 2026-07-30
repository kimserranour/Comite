import { useEffect, useMemo } from "react";
import {
  moduleCommitteeId,
  moduleCommitteeSessionsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { useGetCommitteeCases } from "@/modules/committee/cases/_api/use-get-committee-cases";

import { DataTable, DataTableContainer } from "@/components/ui/data-table";

import { useGetFiltersOptions } from "../../_api/use-get-data-filters";
import { useCommitteeStore } from "../../stores/use-committee-store";
import { getCommitteeCaseColumns } from "./columns";
import { CommitteeCasesFilters } from "./committee-cases-filters";
import { useCommitteeCasesFilters } from "./use-committee-cases-filters";

/**
 * Converts "all" to undefined; passes any other value through unchanged.
 * Used for optional filters that should not be sent to the API when set to "all".
 */
function normalizeOptionalFilter(value: string) {
  return value !== "all" ? value : undefined;
}

/**
 * Converts the session filter string to a boolean or undefined.
 * "all" → undefined (no filter), "true" → true, "false" → false.
 */
function normalizeBooleanFilter(value: string): boolean | undefined {
  if (value === "all") return undefined;
  return value === "true";
}

/**
 * Main committee cases table component.
 * Displays a paginated, filterable list of committee cases with row selection
 * persisted in a global Zustand store.
 */
export function CommitteeCasesTable() {
  const {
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
  } = useCommitteeCasesFilters();

  // Builds the filter object passed to the API
  const listFilters = {
    search: debouncedSearch || undefined,
    hasSession: normalizeBooleanFilter(hasSessionFilter),
    isMayor: normalizeOptionalFilter(sizeFilter),
    typeIdValue: normalizeOptionalFilter(typeIdFilter),
    start,
    limit,
  } as const;

  const { data, isLoading, isError } = useGetCommitteeCases(listFilters);

  // Static filter options fetched from the backend (session, size, type)
  const { hasSessionDataFilter, sizeDataFilter, typeIdDataFilter } =
    useGetFiltersOptions();

  // Global row selection state shared across the module
  const { selectedCases, setSelectedCases } = useCommitteeStore();

  const cases = data?.cases ?? [];
  const total = data?.total ?? 0;

  // Extracts case IDs from the globally stored selection
  const selectedCaseIds = selectedCases.map((c) => c.committeeCaseId);

  // Converts the ID array into the rowSelection format expected by TanStack Table
  // { "101": true, "102": true, ... }
  const rowSelection = selectedCaseIds.reduce<Record<string, boolean>>(
    (acc, id) => {
      acc[String(id)] = true;
      return acc;
    },
    {}
  );

  /**
   * Handles row selection changes triggered by the table's checkbox column.
   * Only cases without an assigned session ("eligible" cases) are kept in selection.
   * This prevents batching cases that are already assigned to a session.
   */
  const onRowSelectionChange = (
    updaterOrValue:
      | Record<string, boolean>
      | ((old: Record<string, boolean>) => Record<string, boolean>)
  ) => {
    const selection =
      typeof updaterOrValue === "function"
        ? updaterOrValue(rowSelection)
        : updaterOrValue;

    // Picks up only the IDs where the checkbox is checked
    const activeIds = Object.keys(selection)
      .filter((key) => selection[key])
      .map((id) => Number(id));

    // Retains only cases without an assigned session — session-assigned cases cannot be batched
    const eligibleSelected = cases.filter(
      (c) => activeIds.includes(c.committeeCaseId) && !c.session
    );

    setSelectedCases(eligibleSelected);
  };

  // Clear selection when leaving the view
  useEffect(() => {
    return () => setSelectedCases([]);
  }, [setSelectedCases]);

  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeSessionsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  // Both permissions are required to show the checkbox column
  const canWrite = canWriteSessions && canWriteCommittee;

  const columns = useMemo(() => getCommitteeCaseColumns(canWrite), [canWrite]);

  return (
    <DataTableContainer>
      {/* Filter bar: search input + session, size, and type dropdowns */}
      <CommitteeCasesFilters
        hasSessionFilter={hasSessionFilter}
        sizeFilter={sizeFilter}
        typeIdFilter={typeIdFilter}
        searchInput={searchInput}
        hasSessionOptions={hasSessionDataFilter}
        sizeOptions={sizeDataFilter}
        typeIdOptions={typeIdDataFilter}
        onSearchChange={setSearchInput}
        onHasSessionChange={handleHasSessionChange}
        onSizeChange={handleSizeChange}
        onTypeIdChange={handleTypeIdChange}
      />

      {/* Main data table with row selection and pagination */}
      <DataTable
        data={cases}
        columns={columns}
        total={total}
        isLoading={isLoading}
        isError={isError}
        emptyStateMessage="No se encontraron casos en comité con los filtros seleccionados."
        state={{ rowSelection }}
        onRowSelectionChange={onRowSelectionChange}
        getRowId={(row) => String(row.committeeCaseId)}
      />

      {/* Pagination summary: "Showing X of Y cases" */}
      <div className="text-muted-foreground flex items-center justify-between px-1 pb-2 text-sm">
        <span>
          Mostrando {cases.length} de {total} casos en comité
        </span>
      </div>
    </DataTableContainer>
  );
}
