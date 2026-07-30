import {
  TABLE_HEAD_CLASS,
  TABLE_HEADER_CLASS,
} from "@/modules/committee/_api/formatters";
import { Users } from "lucide-react";
import { useParams } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useGetCaseDetail } from "../../_api/use-get-case-detail";
import { labels, variants } from "./_api/formatters";

/**
 * Displays a table of participants assigned to the committee case.
 * Shows name, email, role, type (internal/external), and participation role (signer/witness/assistant).
 */
export function ParticipantsTable() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data: caseDetail } = useGetCaseDetail({
    caseId: Number(caseId) || 0,
  });

  // Falls back to an empty array if participants is undefined
  const participants = caseDetail?.participants || [];

  /**
   * Determines the participation badge based on the participant's flags.
   * Priority: signer > assistant > witness (default).
   */
  const getParticipationBadge = (
    participant: (typeof participants)[number]
  ) => {
    let role = "testigo"; // default role
    if (participant.isSigner) {
      role = "firmante";
    } else if (participant.isAssistant) {
      role = "asistente";
    }
    return (
      <Badge
        className={`${variants[role as keyof typeof variants]} border text-xs`}
      >
        {labels[role as keyof typeof labels]}
      </Badge>
    );
  };

  return (
    <div className="flex flex-col gap-4 rounded-md border p-4">
      {/* Section header with participant count */}
      <div className="flex items-center gap-2">
        <Users className="h-5 w-5" />
        <h3 className="text-lg font-semibold">
          Participantes ({participants.length})
        </h3>
      </div>

      <Table>
        <TableHeader>
          <TableRow className={TABLE_HEADER_CLASS}>
            <TableHead className={TABLE_HEAD_CLASS}>Nombre</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Correo</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Rol</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Tipo</TableHead>
            <TableHead className={TABLE_HEAD_CLASS}>Participación</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {participants.map((participant, index) => (
            <TableRow key={index}>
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

              {/* Role (functional role, e.g., Director, Analyst) */}
              <TableCell>
                <span className="text-sm capitalize">
                  {participant.role.name}
                </span>
              </TableCell>

              {/* Type badge: external (red) vs. internal (green) */}
              <TableCell>
                <Badge
                  className={
                    participant.type.name === "externo"
                      ? "border border-red-300 bg-white text-xs text-red-700"
                      : "border border-green-300 bg-white text-xs text-green-700"
                  }
                >
                  {participant.type.name === "externo" ? "Externo" : "Interno"}
                </Badge>
              </TableCell>

              {/* Participation badge: signer, assistant, or witness */}
              <TableCell>{getParticipationBadge(participant)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
