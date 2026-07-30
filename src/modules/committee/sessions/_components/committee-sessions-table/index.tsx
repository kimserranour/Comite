import {
  moduleCommitteeId,
  moduleCommitteeSessionsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { formatDate } from "@/helpers/formatters";
import dayjs from "dayjs";
import { useSearchParams } from "@/hooks/use-search-params";

import { DataTable, DataTableContainer } from "@/components/ui/data-table";

import { useGetCommitteeSessionDetail } from "../../_api/use-get-committee-session-detail";
import { useGetSessions } from "../../_api/use-get-sessions";
import { useGetSessionsFiltersOptions } from "../../_api/use-get-sessions-filters";
import { useResendCommitteeSessionEmails } from "../../_api/use-resend-committee-session-emails";
import { SessionDetailsValues } from "../create-session/_api/types";
import { EmailPreviewSheet } from "../create-session/_components/email-preview-sheet";
import { EMAIL_PREVIEW_PARAM, sessionColumns } from "./columns";
import { CommitteeSessionsFilters } from "./committee-sessions-filters";
import { useCommitteeSessionsFilters } from "./use-committee-sessions-filters";

/**
 * Displays the committee sessions table with filters, pagination, and an email preview sheet.
 * Handles viewing, resending emails, and previewing session invitations.
 */
export function CommitteeSessionsTable() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeSessionsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  // Session ID to preview — set when the user clicks "Vista previa de correo"
  const emailPreviewId = searchParams.get(EMAIL_PREVIEW_PARAM);

  // Mutation hook for resending session invitation emails
  const resendEmails = useResendCommitteeSessionEmails();

  // Static filter options for type, size, and status
  const { typeOptions, sizeDataFilter, statusOptions } =
    useGetSessionsFiltersOptions();

  // Filter state from URL params (managed by useCommitteeSessionsFilters)
  const {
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
  } = useCommitteeSessionsFilters();

  // Converts "all" filter values to undefined so the API skips them
  function normalizeOptionalFilter(value: string) {
    return value !== "all" ? value : undefined;
  }

  // Builds the filter object for the sessions query
  const listFilters = {
    search: debouncedSearch || undefined,
    statusId: normalizeOptionalFilter(statusFilter),
    isMayor: normalizeOptionalFilter(sizeFilter),
    typeId: normalizeOptionalFilter(typeFilter),
    start,
    limit,
  } as const;

  // Fetches the sessions list with current filters and pagination
  const { data, isLoading, isError } = useGetSessions(listFilters);

  const sessions = data?.sessions ?? [];
  const total = data?.total ?? 0;

  // Fetches full session detail when email preview is open (to populate the preview sheet)
  const { data: sessionDetail, isLoading: isLoadingDetail } =
    useGetCommitteeSessionDetail({
      committeeSessionId: Number(emailPreviewId),
      enabled: !!emailPreviewId,
    });

  /** Opens the email preview sheet by setting the session ID in URL params */
  const handleEmailPreview = (committeeSessionId: number) => {
    setSearchParams((prev) => {
      prev.set(EMAIL_PREVIEW_PARAM, committeeSessionId.toString());
      return prev;
    });
  };

  /** Closes the email preview sheet by removing the param from URL */
  const handleEmailPreviewClose = () => {
    setSearchParams((prev) => {
      prev.delete(EMAIL_PREVIEW_PARAM);
      return prev;
    });
  };

  /** Triggers the resend-emails mutation for a given session */
  const handleResendEmails = (committeeSessionId: number) => {
    resendEmails.mutate({ committeeSessionId: Number(committeeSessionId) });
  };

  // Transforms session detail into the shape expected by EmailPreviewSheet
  const sessionDetailForPreview = (() => {
    if (!sessionDetail) return null;
    const values: SessionDetailsValues = {
      sessionType: sessionDetail.type.id,
      classification: sessionDetail.isMayor,
      date: formatDate(sessionDetail.scheduledAt),
      time: dayjs(sessionDetail.scheduledAt).format("hh:mm A"),
      meetingLink: sessionDetail.meetingLink ?? undefined,
      folio: sessionDetail.folio,
    };
    return values;
  })();

  return (
    <>
      <DataTableContainer>
        {/* Filter bar: search + type, size, and status dropdowns */}
        <CommitteeSessionsFilters
          searchInput={searchInput}
          typeFilter={typeFilter}
          sizeFilter={sizeFilter}
          statusFilter={statusFilter}
          typeOptions={typeOptions}
          sizeDataFilter={sizeDataFilter}
          statusOptions={statusOptions}
          onSearchChange={setSearchInput}
          onTypeChange={handleTypeChange}
          onSizeChange={handleSizeChange}
          onStatusChange={handleStatusChange}
        />

        {/* Sessions table with action menus */}
        <DataTable
          data={sessions}
          columns={sessionColumns({
            onEmailPreview: handleEmailPreview,
            onResendEmails: handleResendEmails,
            canWrite,
          })}
          total={total}
          isLoading={isLoading}
          isError={isError}
          emptyStateMessage="No se encontraron sesiones con los filtros seleccionados."
        />

        {/* Pagination summary: "Showing X of Y sessions" */}
        <div className="text-muted-foreground flex items-center justify-between px-1 pb-2 text-sm">
          <span>
            Mostrando {sessions.length} de {total} sesiones
          </span>
        </div>
      </DataTableContainer>

      {/* Email preview sheet — shows a preview of the session invitation email */}
      <EmailPreviewSheet
        isOpen={!!emailPreviewId && !isLoadingDetail}
        onOpenChange={(open) => {
          if (!open) handleEmailPreviewClose();
        }}
        sessionDetails={
          sessionDetailForPreview ?? {
            sessionType: 0,
            classification: false,
            date: "",
            time: "",
            folio: "Sin folio asignado",
          }
        }
        cases={sessionDetail?.cases ?? []}
        participants={sessionDetail?.participants ?? []}
      />
    </>
  );
}
