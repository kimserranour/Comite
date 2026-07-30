import { useMemo, useState } from "react";
import { moduleCommitteeCasesId } from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { useNavigate } from "@/hooks/use-navigate";

import { DataTable, DataTableContainer } from "@/components/ui/data-table";

import { useGetCommitteeCases } from "../../../cases/_api/use-get-committee-cases";
import { useGetCaseDetail } from "../../../cases/_components/case-details/_api/use-get-case-detail";
import { getDictamenPdfType } from "../../../cases/_components/case-details/detail-tabs/dictamen/_api/mappers";
import { DictamenPdfPlaceholderDialog } from "../../../cases/_components/case-details/detail-tabs/dictamen/_api/pdf-placeholder-dialog";
import { createCommitteeCasesLogColumns } from "./columns";
import { CommitteeCasesLogFilters } from "./committee-cases-log-filters";
import { useCommitteeCasesLogFilters } from "./use-committee-cases-log-filters";

/** Status ID for "Entregado" (6) — historical log only shows delivered cases */
const DELIVERED_STATUS_ID = 6;

/**
 * Table of historical committee cases.
 * Displays cases that have been delivered, filtered by resolution status
 * (authorized, rejected, conditioned, cancelled, etc.).
 */
export function CommitteeCasesLogTable() {
  const navigate = useNavigate();
  const { canRead } = useModulePermissions(moduleCommitteeCasesId);
  const { debouncedSearch, setSearchInput, segment, setSegment, start, limit } =
    useCommitteeCasesLogFilters();

  // Dialog state for dictamen PDF preview
  const [previewCaseId, setPreviewCaseId] = useState<number | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Fetch case detail for PDF generation
  const { data: caseDetail } = useGetCaseDetail({
    caseId: previewCaseId ?? 0,
    enabled: previewCaseId !== null,
  });

  const pdfType = useMemo(() => {
    if (!caseDetail) return "rejected";
    return getDictamenPdfType(
      caseDetail.classification,
      caseDetail.resolutionStatus?.id ?? null
    );
  }, [caseDetail]);

  const shouldRenderPreview = previewCaseId !== null;

  // Fetches delivered cases (statusId 6), optionally filtered by resolution status
  const casesQuery = useGetCommitteeCases({
    search: debouncedSearch || undefined,
    start,
    limit,
    statusID: DELIVERED_STATUS_ID,
    resolutionStatusId: segment === "all" ? undefined : segment,
  });

  const cases = casesQuery.data?.cases ?? [];
  const total = casesQuery.data?.total ?? 0;
  const isLoading = casesQuery.isLoading;
  const isError = casesQuery.isError;

  const handlePreviewDictamen = (caseId: number) => {
    setPreviewCaseId(caseId);
    setIsPreviewOpen(true);
  };

  const handleViewDetails = (caseId: number) => {
    navigate("/committee/cases/" + caseId + "?back=2");
  };

  const columns = useMemo(
    () =>
      createCommitteeCasesLogColumns({
        onPreviewDictamen: handlePreviewDictamen,
        onViewDetails: handleViewDetails,
        canRead,
      }),
    [canRead]
  );

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setPreviewCaseId(null);
  };

  return (
    <DataTableContainer>
      {/* Filter bar: search input + resolution status segment pills */}
      <CommitteeCasesLogFilters
        searchInput={debouncedSearch}
        onSearchChange={setSearchInput}
        segment={segment}
        onSegmentChange={setSegment}
      />

      {/* Historical cases table */}
      <DataTable
        data={cases}
        columns={columns}
        total={total}
        isLoading={isLoading}
        isError={isError}
        emptyStateMessage="No se encontraron casos en el histórico con los filtros seleccionados."
      />

      {/* PDF preview dialog */}
      {shouldRenderPreview && (
        <DictamenPdfPlaceholderDialog
          pdfType={pdfType}
          folio={caseDetail?.folio ?? ""}
          open={isPreviewOpen}
          onClose={handleClosePreview}
        />
      )}
    </DataTableContainer>
  );
}
