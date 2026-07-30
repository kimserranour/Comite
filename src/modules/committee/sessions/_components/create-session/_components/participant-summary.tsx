import { moduleCommitteeParticipantsId } from "@/modules/committee/_api/module-ids";
import { useModulePermissions } from "@/hooks/use-module-permissions";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ParticipantSummaryProps {
  attendeesCount: number;
  signersCount: number;
  witnessesCount: number;
  onAddGuest?: () => void;
}

export function ParticipantSummary({
  attendeesCount,
  signersCount,
  witnessesCount,
  onAddGuest,
}: ParticipantSummaryProps) {
  const { canWrite } = useModulePermissions(moduleCommitteeParticipantsId);

  return (
    <div className="rounded-lg border bg-white p-4 text-sm">
      <span>Resumen de participantes</span>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="text-muted-foreground flex flex-1 flex-wrap gap-2 sm:gap-4">
          {/* Attendees */}
          <div className="flex gap-2">
            <span>Asistentes:</span>
            <span> {attendeesCount}</span>
          </div>

          {/* Signers */}
          <div className="flex gap-2">
            <span>• Firmantes: </span>
            <span> {signersCount}</span>
          </div>

          {/* Witnesses */}
          <div className="flex gap-2">
            <span>• Testigos: </span>
            <span> {witnessesCount}</span>
          </div>
        </div>

        {/* Action button */}
        {canWrite && (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onAddGuest}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Agregar invitado</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
