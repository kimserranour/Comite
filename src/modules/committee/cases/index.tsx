import { useState } from "react";
import {
  moduleCommitteeId,
  moduleCommitteeSessionsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { FolderPlus, PlusIcon } from "lucide-react";
import { useNavigate } from "@/hooks/use-navigate";

import { Button } from "@/components/ui/button";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { PageHeader } from "@/components/dashboard/page-header";

import { CASE_STATUS_LABELS, KPI_STATUS_ACCENT } from "../_api/formatters";
import { useGetCommitteeCaseStatistics } from "./_api/use-get-committe-case-statistics";
import { AddCaseToSessionSheet } from "./_components/add-case-session-sheet";
import { CommitteeCasesTable } from "./_components/committee-cases-table";
import { useCommitteeStore } from "./stores/use-committee-store";

/**
 * Main page for the Committee Cases module.
 * Displays a header with action buttons, KPI cards for case status counts,
 * the committee cases table, and a sheet for batch-adding cases to a session.
 */
export function CommitteeCases() {
  const navigate = useNavigate();
  const { data: stats } = useGetCommitteeCaseStatistics();

  // Controls the "Add to session" sheet open/closed state
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Reads the currently selected cases from the global Zustand store
  const { selectedCases } = useCommitteeStore();

  const { canWrite: canWriteSessions } = useModulePermissions(
    moduleCommitteeSessionsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteSessions && canWriteCommittee;

  const handleOpenSheetChange = (open: boolean) => {
    setIsSheetOpen(open);
  };

  return (
    <div className="flex h-full flex-col gap-5 p-6">
      {/* Page header: title, description, and action buttons */}
      <PageHeader
        title="Casos en Comité"
        description="Gestión de casos y resoluciones del comité."
        actions={
          <>
            {/*
              "Add to session" button — only visible when one or more cases are selected.
              Shows the count of selected cases.
            */}
            {selectedCases.length > 0 && canWrite && (
              <Button
                variant="outline"
                size="sm"
                className="ml-auto gap-2 text-xs"
                onClick={() => setIsSheetOpen(true)}
              >
                <FolderPlus />
                Agregar a sesión ({selectedCases.length})
              </Button>
            )}

            {/* Button to create a new committee session */}

            {canWrite && (
              <Button
                onClick={() => navigate("/committee/sessions/create")}
              >
                <PlusIcon />
                Crear sesión
              </Button>
            )}
          </>
        }
      />

      {/* KPI row: counts for each case status across the workflow */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
        {/* Pending session count */}
        <KpiCard
          label={CASE_STATUS_LABELS["PENDING"]}
          value={stats?.pendingSessionCount ?? 0}
          accent={KPI_STATUS_ACCENT["PENDING"]}
        />
        {/* In session count */}
        <KpiCard
          label={CASE_STATUS_LABELS["SESION"]}
          value={stats?.inSessionCount ?? 0}
          accent={KPI_STATUS_ACCENT["SESION"]}
        />
        {/* Pending resolution count */}
        <KpiCard
          label={CASE_STATUS_LABELS["RESOLUTION"]}
          value={stats?.pendingResolutionCount ?? 0}
          accent={KPI_STATUS_ACCENT["RESOLUTION"]}
        />
        {/* In signing process count */}
        <KpiCard
          label={CASE_STATUS_LABELS["SIGNATURE"]}
          value={stats?.inSigningCount ?? 0}
          accent={KPI_STATUS_ACCENT["SIGNATURE"]}
        />
        {/* Resolved count */}
        <KpiCard
          label={CASE_STATUS_LABELS["RESOLVED"]}
          value={stats?.resolvedCount ?? 0}
          accent={KPI_STATUS_ACCENT["RESOLVED"]}
        />
        {/* Delivered count */}
        <KpiCard
          label={CASE_STATUS_LABELS["DELIVERED"]}
          value={stats?.deliveredCount ?? 0}
          accent={KPI_STATUS_ACCENT["DELIVERED"]}
        />
      </div>

      {/* Main table: filterable, paginated list of committee cases */}
      <CommitteeCasesTable />

      {/* Sheet for batch-adding selected cases to an existing committee session */}
      <AddCaseToSessionSheet
        isOpen={isSheetOpen}
        onOpenChange={handleOpenSheetChange}
      />
    </div>
  );
}
