import { SessionParticipant } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { TYPE_LABELS } from "../_api/formatters";
import { ParticipantType } from "../_api/types";

// Props for the ParticipantsTable component
interface ParticipantsTableProps {
  // List of participants to display in the table
  participants: SessionParticipant[];
  // Optional callback to remove a participant by their ID
  onRemove?: (committeeParticipantId: number) => void;
}

/**
 * ParticipantsTable displays a list of session participants in a table.
 */
export function ParticipantsTable({
  participants,
  onRemove,
}: ParticipantsTableProps) {
  const TABLE_HEADER_CLASS = "bg-[#151920] hover:bg-[#151920]";
  const TABLE_HEAD_CLASS = "font-semibold text-[#E0E0E0]";

  return (
    <Table data-testid="participants-table">
      <TableHeader>
        <TableRow className={TABLE_HEADER_CLASS}>
          <TableHead className={TABLE_HEAD_CLASS}>Nombre</TableHead>
          <TableHead className={TABLE_HEAD_CLASS}>Rol</TableHead>
          <TableHead className={TABLE_HEAD_CLASS}>Tipo</TableHead>
          <TableHead className={TABLE_HEAD_CLASS}>Origen</TableHead>
          <TableHead className={TABLE_HEAD_CLASS}>Firma</TableHead>
          {onRemove && (
            <TableHead className={TABLE_HEAD_CLASS}>Acciones</TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {participants.length === 0 ? (
          <TableRow>
            <TableCell className="h-24 text-center">
              Agrega participantes de la lista
            </TableCell>
          </TableRow>
        ) : (
          participants.map((participant) => (
            <TableRow key={participant.committeeParticipantId}>
              <TableCell className="font-medium">{participant.name}</TableCell>
              <TableCell>
                {participant.role.name.charAt(0).toUpperCase() +
                  participant.role.name.slice(1)}
              </TableCell>
              <TableCell>
                {TYPE_LABELS[participant.type.name as ParticipantType]}
              </TableCell>
              <TableCell>
                <Badge
                  className={
                    participant.type.name === "asistente"
                      ? "border border-slate-300 bg-white text-xs text-slate-800"
                      : "border border-red-300 bg-white text-xs text-red-800"
                  }
                >
                  {participant.type.name === "asistente"
                    ? "Asistente"
                    : participant.type.name}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={participant.isSigner ? "default" : "outline"}
                  className={
                    participant.isSigner
                      ? "bg-sky-100 text-xs text-sky-800"
                      : "bg-slate-100 text-xs text-slate-800"
                  }
                >
                  {participant.isSigner ? "Sí" : "No"}
                </Badge>
              </TableCell>
              {onRemove && (
                <TableCell className="text-center">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onRemove(participant.committeeParticipantId)}
                    className="h-6 px-2 text-xs"
                  >
                    Quitar
                  </Button>
                </TableCell>
              )}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
