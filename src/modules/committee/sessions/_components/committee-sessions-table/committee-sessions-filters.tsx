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

interface CommitteeSessionsFiltersProps {
  /** Currently selected session type filter */
  typeFilter: string;
  /** Currently selected case size filter */
  sizeFilter: string;
  /** Currently selected session status filter */
  statusFilter: string;
  /** Current search input text */
  searchInput: string;
  /** Type filter dropdown options */
  typeOptions: FilterOption[];
  /** Size filter dropdown options */
  sizeDataFilter: FilterOption[];
  /** Status filter dropdown options */
  statusOptions: FilterOption[];
  /** Callback when search text changes */
  onSearchChange: (value: string) => void;
  /** Callback when type filter changes */
  onTypeChange: (value: string) => void;
  /** Callback when size filter changes */
  onSizeChange: (value: string) => void;
  /** Callback when status filter changes */
  onStatusChange: (value: string) => void;
}

/**
 * Filter controls for the committee sessions table.
 * Includes a search input and three dropdown filters: type, size, and status.
 */
export function CommitteeSessionsFilters({
  typeFilter,
  sizeFilter,
  statusFilter,
  searchInput,
  typeOptions,
  sizeDataFilter,
  statusOptions,
  onSearchChange,
  onTypeChange,
  onSizeChange,
  onStatusChange,
}: CommitteeSessionsFiltersProps) {
  return (
    <DataTableFilters>
      {/* Search input: filters by folio, client, or package */}
      <div className="relative max-w-[360px] min-w-60 flex-1">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
        <Input
          placeholder="Buscar por folio, cliente o paquete..."
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          className="pl-8 text-sm"
        />
      </div>

      {/* Session type filter: Todos, En línea, Virtual, Presencial */}
      <Select value={typeFilter} onValueChange={onTypeChange}>
        <SelectTrigger className="w-[180px] text-sm">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          {typeOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Case size filter: Todos, Mayor, Menor */}
      <Select value={sizeFilter} onValueChange={onSizeChange}>
        <SelectTrigger className="w-[180px] text-sm">
          <SelectValue placeholder="Tamaño" />
        </SelectTrigger>
        <SelectContent>
          {sizeDataFilter.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Session status filter: Todos, Programada, En curso, Finalizada */}
      <Select value={statusFilter} onValueChange={onStatusChange}>
        <SelectTrigger className="w-[180px] text-sm">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          {statusOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </DataTableFilters>
  );
}
