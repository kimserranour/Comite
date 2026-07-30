import { FilterOption } from "@/modules/committee/_api/types";
import { SearchIcon } from "lucide-react";

import { DataTableFilters } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CommitteeCasesFiltersProps {
  /** Currently selected session filter value */
  hasSessionFilter: string;
  /** Currently selected case size filter value (Mayor/Menor) */
  sizeFilter: string;
  /** Currently selected analysis type filter value */
  typeIdFilter: string;
  /** Current search input text */
  searchInput: string;
  /** Options for the session filter (e.g., "Todas", "Con sesión", "Sin sesión") */
  hasSessionOptions: FilterOption[];
  /** Options for the size filter (e.g., "Mayor", "Menor") */
  sizeOptions: FilterOption[];
  /** Options for the analysis type filter */
  typeIdOptions: FilterOption[];
  /** Callback when the search text changes */
  onSearchChange: (value: string) => void;
  /** Callback when the session filter changes */
  onHasSessionChange: (value: string) => void;
  /** Callback when the size filter changes */
  onSizeChange: (value: string) => void;
  /** Callback when the type filter changes */
  onTypeIdChange: (value: string) => void;
}

/**
 * Filter controls for the committee cases table.
 * Includes a search input and three dropdown filters: session, size, and analysis type.
 */
export function CommitteeCasesFilters({
  hasSessionFilter,
  sizeFilter,
  typeIdFilter,
  searchInput,
  hasSessionOptions,
  sizeOptions,
  typeIdOptions,
  onSearchChange,
  onHasSessionChange,
  onSizeChange,
  onTypeIdChange,
}: CommitteeCasesFiltersProps) {
  return (
    <DataTableFilters>
      {/* Search input: filters by client name, group or folio */}
      <div className="relative max-w-[360px] min-w-60 flex-1">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
        <Input
          placeholder="Buscar por cliente, grupo, caso..."
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          className="pl-8 text-sm"
        />
      </div>

      {/* Session filter: filter cases by whether they have an assigned session */}
      <Select value={hasSessionFilter} onValueChange={onHasSessionChange}>
        <SelectTrigger className="w-[180px] text-sm">
          <SelectValue placeholder="Sesión" />
        </SelectTrigger>
        <SelectContent>
          {hasSessionOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Size filter: Mayor vs. Menor classification */}
      <Select value={sizeFilter} onValueChange={onSizeChange}>
        <SelectTrigger className="w-[180px] text-sm">
          <SelectValue placeholder="Tamaño" />
        </SelectTrigger>
        <SelectContent>
          {sizeOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Analysis type filter: Ekatena vs. other types */}
      <Select value={typeIdFilter} onValueChange={onTypeIdChange}>
        <SelectTrigger className="w-[180px] text-sm">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          {typeIdOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </DataTableFilters>
  );
}
