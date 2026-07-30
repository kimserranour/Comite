import {
  TABLE_HEAD_CLASS,
  TABLE_HEADER_CLASS,
} from "@/modules/committee/_api/formatters";
import { SessionParticipant } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertBanner } from "@/components/general/alert-banner";

interface SessionParticipantsTabProps {
  participants: SessionParticipant[];
  isLoading?: boolean;
  isError?: boolean;
}

/**
 * Displays the list of participants assigned to a session.
 * Shows name, email, role, type, and whether the participant is a signer.
 */
export function SessionParticipantsTab({
  participants,
  isLoading,
  isError,
}: SessionParticipantsTabProps) {
  // Error state
  if (isError) {
    return (
      <AlertBanner
        variant="error"
        message="Error al cargar los participantes de la sesión."
        className="mt-4"
      />
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="mt-4 flex flex-col gap-6">
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  return (
    <div className="mt-4 flex flex-col gap-6">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Participantes</CardTitle>
          <CardDescription>
            Separación visible entre asistencia, evidencia y firma.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className={TABLE_HEADER_CLASS}>
                <TableHead className={TABLE_HEAD_CLASS}>Nombre</TableHead>
                <TableHead className={TABLE_HEAD_CLASS}>Rol</TableHead>
                <TableHead className={TABLE_HEAD_CLASS}>Tipo</TableHead>
                <TableHead className={TABLE_HEAD_CLASS}>Firma</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Empty state */}
              {participants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">
                    Sin participantes
                  </TableCell>
                </TableRow>
              ) : (
                participants.map((participant) => (
                  <TableRow key={participant.committeeParticipantId}>
                    {/* Name and email */}
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-foreground text-sm font-medium">
                          {participant.name}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {participant.email}
                        </span>
                      </div>
                    </TableCell>
                    {/* Role */}
                    <TableCell>
                      <span className="text-foreground text-sm">
                        {participant.role.name}
                      </span>
                    </TableCell>
                    {/* Type (Interno/Externo) */}
                    <TableCell>
                      <span className="text-foreground text-sm">
                        {participant.type.name}
                      </span>
                    </TableCell>
                    {/* Signer badge: sky blue for signers, gray for non-signers */}
                    <TableCell>
                      <Badge
                        variant={participant.isSigner ? "default" : "secondary"}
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
        </CardContent>
      </Card>
    </div>
  );
}
