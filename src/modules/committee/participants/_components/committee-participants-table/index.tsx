import { DataTable, DataTableContainer } from "@/components/ui/data-table";
import { AlertBanner } from "@/components/general/alert-banner";

import { useGetCommitteeParticipants } from "../../_api/use-get-committee-participants";
import { useCommitteeParticipantColumns } from "./columns";
import { CommitteeParticipantsFilters } from "./committee-participants-filters";
import { useCommitteeParticipantsFilters } from "./use-committee-participants-filters";

/**
 * Displays a filterable, paginated table of committee participants.
 * Supports search by name/email and filtering by participant type (internal/external).
 */
export function CommitteeParticipantsTable() {
  const columns = useCommitteeParticipantColumns();

  const {
    searchInput,
    setSearchInput,
    setSegment,
    debouncedSearch,
    start,
    limit,
    typeId,
  } = useCommitteeParticipantsFilters();

  // Fetches participants with search, type filter, and pagination
  const { data, isLoading, isError } = useGetCommitteeParticipants({
    search: debouncedSearch || undefined,
    // Pass undefined when "all" is selected to avoid filtering
    typeId: typeId === "all" ? undefined : typeId,
    start,
    limit,
  });

  const participants = data?.participants ?? [];
  const total = data?.total ?? 0;

  return (
    <DataTableContainer>
      {/* Informational banner explaining external participants */}
      <AlertBanner
        variant="info"
        message="Nota: Los participantes externos no son usuarios de la plataforma. Solo existen para participar en sesiones, firmar dictámenes o recibir evidencia por correo."
      />

      {/* Filter bar: search input + type segment pills */}
      <CommitteeParticipantsFilters
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        segment={typeId}
        onSegmentChange={setSegment}
      />

      {/* Participants table with pagination */}
      <DataTable
        data={participants}
        columns={columns}
        total={total}
        isLoading={isLoading}
        isError={isError}
      />
    </DataTableContainer>
  );
}
