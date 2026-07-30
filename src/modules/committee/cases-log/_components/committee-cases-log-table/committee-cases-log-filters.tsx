import { SearchIcon } from "lucide-react";

import { DataTableFilters } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

import { cn } from "@/helpers/cn";

import { RESOLUTION_SEGMENTS } from "../../_api/formatters";
import { SegmentType } from "../../_api/types";

interface CommitteeCasesLogFiltersProps {
  /** Current search input text */
  searchInput: string;
  /** Callback when the search text changes */
  onSearchChange: (value: string) => void;
  /** Currently selected segment filter key */
  segment: SegmentType;
  /** Callback when the segment filter changes */
  onSegmentChange: (key: SegmentType) => void;
}

/**
 * Filter controls for the cases log table.
 * Includes a search input and a pill-style segment filter for resolution status.
 */
export function CommitteeCasesLogFilters({
  searchInput,
  onSearchChange,
  segment,
  onSegmentChange,
}: CommitteeCasesLogFiltersProps) {
  return (
    <DataTableFilters>
      {/* Search input: filters by client name, group, or case ID */}
      <div className="relative max-w-[360px] min-w-60 flex-1">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
        <Input
          placeholder="Buscar por cliente, grupo o ID..."
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          className="pl-8 text-sm"
        />
      </div>

      {/* Resolution status segment pills: Todos, Autorizados, No autorizados, Rechazados, Condicionados, Cancelados */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-2xl bg-[#f3f3f3] p-1">
          {RESOLUTION_SEGMENTS.map((segmentOption) => (
            <button
              key={segmentOption.key}
              type="button"
              onClick={() => onSegmentChange(segmentOption.key)}
              className={cn(
                "rounded-xl px-4 py-1.5 text-sm font-medium transition-all",
                segment === segmentOption.key
                  ? "text-foreground bg-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {segmentOption.label}
            </button>
          ))}
        </div>
      </div>
    </DataTableFilters>
  );
}
