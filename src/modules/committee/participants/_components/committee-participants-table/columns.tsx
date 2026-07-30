import {
  moduleCommitteeId,
  moduleCommitteeParticipantsId,
} from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { ColumnDef } from "@tanstack/react-table";
import { Pen, UserCheck, UserMinus } from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { Badge } from "@/components/ui/badge";
import { DataTableActionsMenu } from "@/components/ui/data-table";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

import { CommitteeParticipantListItem } from "../../_api/types";
import { useToggleCommitteeParticipant } from "../../_api/use-toggle-committee-participant";
import {
  EDIT_PARTICIPANT_ID_PARAM,
  EDIT_PARTICIPANT_OPEN_PARAM,
} from "../edit-participant-sheet";

/** Base column definitions shared by the participants table */
const BASE_COLUMNS: ColumnDef<CommitteeParticipantListItem>[] = [
  // Participant full name
  {
    id: "name",
    accessorFn: (row) => row.name,
    header: "Nombre",
    cell: ({ row }) => <span className="font-medium">{row.original.name}</span>,
  },

  // Email address
  {
    id: "email",
    accessorFn: (row) => row.email,
    header: "Correo",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.email}</span>
    ),
  },

  // Type badge: Internal (gray) vs. External (red)
  {
    id: "type",
    accessorFn: (row) => row.type,
    header: "Tipo",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className={
          row.original.type.id === 1
            ? "border border-slate-200 text-slate-700"
            : "border border-red-200 text-red-700"
        }
      >
        {row.original.type.name}
      </Badge>
    ),
  },

  // Role badge: capitalized label in a gray background
  {
    id: "role",
    accessorFn: (row) => row.role,
    header: "Rol",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className="border border-slate-200 bg-slate-50 capitalize"
      >
        {row.original.role.name}
      </Badge>
    ),
  },

  // Active status badge: green for active, gray for inactive
  {
    id: "status",
    accessorFn: (row) => row.isActive,
    header: "Estado",
    cell: ({ row }) => (
      <Badge
        className={
          row.original.isActive
            ? "border border-green-200 bg-green-50 text-green-700 hover:bg-green-50"
            : "border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-100"
        }
      >
        {row.original.isActive ? "Activo" : "Inactivo"}
      </Badge>
    ),
  },
];

/**
 * Extracted as a separate component because the `cell` callback is invoked during render.
 * Calling hooks directly inside `cell` would violate Rules of Hooks — hooks must be
 * called at the top level of a component, not inside a function/callback.
 * This wrapper component allows useSearchParams and useToggleCommitteeParticipant
 * to be called correctly at the top level.
 */
function ToggleActionsCell({ row }: { row: CommitteeParticipantListItem }) {
  const [, setSearchParams] = useSearchParams();
  const toggleMutation = useToggleCommitteeParticipant();
  const isActive = row.isActive;

  /** Opens the edit participant sheet via URL params */
  const handleEdit = () => {
    setSearchParams((prev) => {
      prev.set(EDIT_PARTICIPANT_OPEN_PARAM, "true");
      prev.set(EDIT_PARTICIPANT_ID_PARAM, String(row.committeeParticipantId));
      return prev;
    });
  };

  return (
    <div className="text-center">
      <DataTableActionsMenu>
        <DropdownMenuItem onClick={handleEdit}>
          <Pen />
          Editar
        </DropdownMenuItem>
        {/* Toggles active/inactive status; icon and label flip based on current state */}
        <DropdownMenuItem
          onClick={() => toggleMutation.mutate(row.committeeParticipantId)}
        >
          {isActive ? <UserMinus /> : <UserCheck />}
          {isActive ? "Inactivar" : "Activar"}
        </DropdownMenuItem>
      </DataTableActionsMenu>
    </div>
  );
}

/**
 * Returns the full column list for the committee participants table.
 * Includes base columns plus an actions column (only when canWrite is true).
 */
export function useCommitteeParticipantColumns(): ColumnDef<CommitteeParticipantListItem>[] {
  const { canWrite: canWriteParticipants } = useModulePermissions(
    moduleCommitteeParticipantsId
  );
  const { canWrite: canWriteCommittee } =
    useModulePermissions(moduleCommitteeId);

  const canWrite = canWriteParticipants && canWriteCommittee;

  const columns: ColumnDef<CommitteeParticipantListItem>[] = [...BASE_COLUMNS];

  if (canWrite) {
    columns.push({
      id: "actions",
      header: () => <div className="text-center">Acciones</div>,
      cell: ({ row }) => <ToggleActionsCell row={row.original} />,
    });
  }

  return columns;
}
