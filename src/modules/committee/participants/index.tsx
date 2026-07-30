import {
  moduleCommitteeId,
  moduleCommitteeParticipantsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import {
  FinanceCard,
  FinanceCardDescription,
  FinanceCardHeader,
  FinanceCardIcon,
  FinanceCards,
  FinanceCardTitle,
} from "@/components/dashboard/finance-card";
import { Building, Plus, User, UsersIcon } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";

import { useGetCommitteeParticipantsStatistics } from "./_api/use-get-committee-participants-statistics";
import {
  ADD_PARTICIPANT_PARAM,
  AddParticipantSheet,
} from "./_components/add-participant-sheet";
import { CommitteeParticipantsTable } from "./_components/committee-participants-table";
import {
  EDIT_PARTICIPANT_OPEN_PARAM,
  EditParticipantDialog,
} from "./_components/edit-participant-sheet";

/**
 * Main page for the Committee Participants module.
 * Displays a header with an "Add participant" button, KPI cards showing participant statistics,
 * the participants table, and the add/edit sheets.
 */
export function CommitteeParticipants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: stats } = useGetCommitteeParticipantsStatistics();
  const { canWrite: canWriteParticipants } = useModulePermissions(
    moduleCommitteeParticipantsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteParticipants && canWriteCommittee;

  /** Opens the add participant sheet via URL param */
  const handleOpenAddParticipant = () => {
    setSearchParams((prev) => {
      prev.set(ADD_PARTICIPANT_PARAM, "true");
      return prev;
    });
  };

  // Checks whether the edit participant sheet is open (used to render it conditionally)
  const editParticipantOpen = !!searchParams.get(EDIT_PARTICIPANT_OPEN_PARAM);

  return (
    <>
      {/* Page header: title, description, and "Add participant" button */}
      <PageHeader
        title="Catálogo de participantes"
        description="Gestiona los participantes disponibles para sesiones y firmas"
        actions={
          canWrite && (
            <Button onClick={handleOpenAddParticipant}>
              <Plus />
              Agregar participante
            </Button>
          )
        }
      />

      {/* KPI cards: total, internal, external, and active participant counts */}
      <FinanceCards>
        {/* Total participants */}
        <FinanceCard>
          <FinanceCardIcon
            icon={UsersIcon}
            bg="bg-blue-100"
            fg="text-blue-600"
          />
          <FinanceCardHeader>
            <FinanceCardDescription>Total</FinanceCardDescription>
            <FinanceCardTitle>{stats?.total}</FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Internal (platform) participants */}
        <FinanceCard>
          <FinanceCardIcon icon={User} bg="bg-green-100" fg="text-green-600" />
          <FinanceCardHeader>
            <FinanceCardDescription>Internos</FinanceCardDescription>
            <FinanceCardTitle>{stats?.internal}</FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* External participants */}
        <FinanceCard>
          <FinanceCardIcon
            icon={Building}
            bg="bg-orange-100"
            fg="text-orange-600"
          />
          <FinanceCardHeader>
            <FinanceCardDescription>Externos</FinanceCardDescription>
            <FinanceCardTitle>{stats?.external}</FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>

        {/* Active participants */}
        <FinanceCard>
          <FinanceCardIcon
            icon={UsersIcon}
            bg="bg-purple-100"
            fg="text-purple-600"
          />
          <FinanceCardHeader>
            <FinanceCardDescription>Activos</FinanceCardDescription>
            <FinanceCardTitle>{stats?.active}</FinanceCardTitle>
          </FinanceCardHeader>
        </FinanceCard>
      </FinanceCards>

      {/* Filterable, paginated participants table */}
      <CommitteeParticipantsTable />

      {/* Sheet for adding a new participant (search or create external) */}
      <AddParticipantSheet />

      {/* Sheet for editing an existing participant — only mounted when open */}
      {editParticipantOpen && <EditParticipantDialog />}
    </>
  );
}
