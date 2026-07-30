import { useMemo, useState } from "react";
import { useGetCommitteeCases } from "@/modules/committee/cases/_api/use-get-committee-cases";
import { SessionCase } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import { Search } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { useDebounce } from "@/hooks/useDebounce";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

import { useCreateSessionStore } from "../../_stores/create-session-store";
import { sessionCasesColumns } from "./columns";

/**
 * SessionCasesTable - Displays a searchable, selectable table of cases for the session.
 * Row selection is synced bidirectionally with the create-session Zustand store.
 * Uses server-side search via useGetCommitteeCases.
 */
export function SessionCasesTable() {
  const [searchParams] = useSearchParams();
  const start = Number(searchParams.get("start") ?? "0");
  const limit = Number(searchParams.get("limit") ?? "10");

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const { sessionCases, selectedCases, setSelectedCases } =
    useCreateSessionStore();

  const { data, isLoading, isError } = useGetCommitteeCases({
    search: debouncedSearch,
    hasSession: false,
    start,
    limit,
  });

  // Map API cases to SessionCase type (fresh from server)
  const freshCases = (data?.cases ?? []).map(
    (c): SessionCase => ({
      committeeCaseId: c.committeeCaseId,
      folio: c.folio,
      clientName: c.clientName,
      scope: c.scope,
      totalAmount: c.totalAmount,
      financingValue: c.financingValue,
    })
  );

  // Merge session cases (from store) with fresh API cases (no duplicates)
  const sessionIds = new Set(sessionCases.map((c) => c.committeeCaseId));
  const newCases = freshCases.filter((c) => !sessionIds.has(c.committeeCaseId));
  const cases = [...sessionCases, ...newCases];

  // Build a lookup map of selected case IDs for row selection state
  const rowSelection = selectedCases.reduce<Record<string, boolean>>(
    (acc: Record<string, boolean>, c) => {
      acc[c.committeeCaseId] = true;
      return acc;
    },
    {}
  );

  /**
   * Syncs TanStack Table row selection changes back to the Zustand store.
   * selectedCases = (selectedCases ∩ activeIds) + (newCases ∩ activeIds)
   * This means: session cases can be deselected (removed), and new cases can be selected.
   */
  const setRowSelection = (
    updaterOrValue:
      | Record<string, boolean>
      | ((old: Record<string, boolean>) => Record<string, boolean>)
  ) => {
    const selection =
      typeof updaterOrValue === "function"
        ? updaterOrValue(rowSelection)
        : updaterOrValue;
    const activeIds = Object.keys(selection)
      .filter((key) => selection[key])
      .map((id) => Number(id));

    const selected = cases.filter((c) => activeIds.includes(c.committeeCaseId));
    setSelectedCases(selected);
  };

  // Memoize columns to avoid re-creating on every render
  const columns = useMemo(() => sessionCasesColumns, []);

  return (
    <div className="rounded-lg border bg-white">
      {/* Table header: title + search input */}
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <h3 className="text-lg font-medium">Casos a revisar</h3>
          <p className="text-muted-foreground text-xs">
            Solo se muestran casos pendientes de sesión en la clasificación
            seleccionada.
          </p>
        </div>
        {/* Search by case ID or client name */}
        <div className="relative">
          <Search className="text-muted-foreground absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2" />
          <Input
            placeholder="Buscar caso..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 w-40 pl-8 text-xs"
          />
        </div>
      </div>

      {/* DataTable with row selection synced to store */}
      <div className="p-4">
        <DataTable
          data={cases}
          columns={columns}
          total={data?.total ?? 0}
          isLoading={isLoading}
          isError={isError}
          emptyStateMessage="No hay casos seleccionados para esta sesión."
          getRowId={(row) => String(row.committeeCaseId)}
          state={{ rowSelection }}
          onRowSelectionChange={setRowSelection}
        />
      </div>
    </div>
  );
}
