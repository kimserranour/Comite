import { SearchIcon } from "lucide-react";

import { DataTableFilters } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";

import { cn } from "@/helpers/cn";

import { SEGMENTS, SegmentType } from "./use-committee-participants-filters";

interface CommitteeParticipantsFiltersProps {
  /** Current search input text */
  searchInput: string;
  /** Callback when the search text changes */
  onSearchChange: (value: string) => void;
  /** Currently selected segment filter */
  segment: SegmentType;
  /** Callback when the segment filter changes */
  onSegmentChange: (key: SegmentType) => void;
}

/**
 * Filter controls for the committee participants table.
 * Includes a search input and pill-style segment filters for participant type.
 */
export function CommitteeParticipantsFilters({
  searchInput,
  onSearchChange,
  segment,
  onSegmentChange,
}: CommitteeParticipantsFiltersProps) {
  return (
    <DataTableFilters>
      {/* Search input: filters by participant name or email */}
      <div className="relative max-w-[360px] min-w-60 flex-1">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
        <Input
          placeholder="Buscar por nombre o correo..."
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          className="pl-8 text-sm"
        />
      </div>

      {/* Participant type segment pills: Todos, Internos, Externos */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-2xl bg-[#f3f3f3] p-1">
          {SEGMENTS.map((segmentOption) => (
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
