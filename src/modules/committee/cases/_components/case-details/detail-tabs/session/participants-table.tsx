import {
  TABLE_HEAD_CLASS,
  TABLE_HEADER_CLASS,
} from "@/modules/committee/_api/formatters";
import { Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { SessionParticipant } from "./_api/types";

interface ParticipantsTableProps {
  /** List of session participants to display */
  participants: SessionParticipant[];
}

/**
 * Displays a table of participants invited to the committee session.
 * Shows each participant's name, email, role, type (internal/external), and whether they are a signer.
 */
export function ParticipantsTable({ participants }: ParticipantsTableProps) {
  return (
    <div className="flex flex-col gap-3 rounded-md border p-6">
      {/* Section header with participant count */}
      <div className="flex items-center gap-3">
        <Users className="h-5 w-5" />
        <h2 className="text-foreground text-xl font-semibold">
          Participantes de la sesión ({participants.length})
        </h2>
      </div>

      <Table>
        <TableHeader>
          <TableRow className={TABLE_HEADER_CLASS}>
            <TableHead className={TABLE_HEAD_CLASS}>Nombre</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Correo</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Rol</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Tipo</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Firma</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Empty state when no participants have been added to the session */}
          {participants.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-muted-foreground text-center"
              >
                Sin participantes
              </TableCell>
            </TableRow>
          ) : (
            participants.map((participant) => (
              <TableRow key={participant.committeeParticipantId}>
                {/* Name with truncation to prevent layout overflow */}
                <TableCell>
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-sm font-medium">
                      {participant.name}
                    </span>
                  </div>
                </TableCell>

                {/* Email address */}
                <TableCell>
                  <span className="text-muted-foreground text-sm">
                    {participant.email}
                  </span>
                </TableCell>

                {/* Role: capitalized label from the API */}
                <TableCell>
                  <span className="text-sm capitalize">
                    {participant.role.name.toLowerCase()}
                  </span>
                </TableCell>

                {/* Type badge: external participants highlighted in red, internal in green */}
                <TableCell>
                  <Badge
                    className={
                      participant.type.name.toLowerCase() === "externo"
                        ? "border border-red-300 bg-white text-xs text-red-700"
                        : "border border-green-300 bg-white text-xs text-green-700"
                    }
                  >
                    {participant.type.name}
                  </Badge>
                </TableCell>

                {/* Signer badge: sky blue for signers, slate outline for non-signers */}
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
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
