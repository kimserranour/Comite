import { useCallback, useState } from "react";
import { SessionParticipant } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import { CommitteeParticipantListItem } from "@/modules/committee/participants/_api/types";
import { useGetCommitteeParticipants } from "@/modules/committee/participants/_api/use-get-committee-participants";
import { Search, Users } from "lucide-react";

import { useDebounce } from "@/hooks/useDebounce";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { ParticipantType } from "../_api/types";
import { ParticipantsTable } from "./participants-table";

interface AttendeesAndSignersProps {
  // Current list of selected participants for this session
  participants: SessionParticipant[];
  // Callback to update the participants list
  onParticipantsChange: (participants: SessionParticipant[]) => void;
  // Validation error to display (e.g., at least one attendee required)
  error?: string | null;
}

export function AttendeesAndSigners({
  participants,
  onParticipantsChange,
  error,
}: AttendeesAndSignersProps) {
  // Local search filter for available participants
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  // Fetch all available participants from the system
  const { data: participantsData } = useGetCommitteeParticipants({
    start: 0,
    limit: 10,
    search: debouncedSearch,
    isActive: true,
  });

  const availableParticipants = participantsData?.participants ?? [];

  // Convert a CommitteeParticipantListItem (API) to SessionParticipant (domain)
  const toSessionParticipant = useCallback(
    (
      p: CommitteeParticipantListItem,
      type: ParticipantType
    ): SessionParticipant => ({
      committeeParticipantId: p.committeeParticipantId,
      name: p.name,
      email: p.email,
      role: { id: p.role.id, name: p.role.name },
      type: { id: type === "asistente" ? 1 : 2, name: type },
      isAssistant: type === "asistente" || type === "firmante",
      isSigner: false,
    }),
    []
  );

  // Add a new participant or update the type of an existing one
  // When changing type, isSigner is reset to false since it only applies to attendees
  const addOrUpdateParticipant = useCallback(
    (p: CommitteeParticipantListItem, type: ParticipantType) => {
      const existing = participants.find(
        (sp) => sp.committeeParticipantId === p.committeeParticipantId
      );
      if (existing) {
        // Update existing participant's type and reset isSigner flag
        onParticipantsChange(
          participants.map((sp) =>
            sp.committeeParticipantId === p.committeeParticipantId
              ? {
                  ...sp,
                  type: { id: type === "asistente" ? 1 : 2, name: type },
                  isAssistant: type === "asistente" || type === "firmante",
                  isSigner: false,
                }
              : sp
          )
        );
      } else {
        // Add new participant with the specified type
        onParticipantsChange([...participants, toSessionParticipant(p, type)]);
      }
    },
    [participants, onParticipantsChange, toSessionParticipant]
  );

  // Toggle the isSigner flag for a participant
  const toggleCanSign = useCallback(
    (committeeParticipantId: number) => {
      onParticipantsChange(
        participants.map((sp) =>
          sp.committeeParticipantId === committeeParticipantId
            ? { ...sp, isSigner: !sp.isSigner }
            : sp
        )
      );
    },
    [participants, onParticipantsChange]
  );

  // Remove a participant from the session
  const removeParticipant = useCallback(
    (committeeParticipantId: number) => {
      onParticipantsChange(
        participants.filter(
          (sp) => sp.committeeParticipantId !== committeeParticipantId
        )
      );
    },
    [participants, onParticipantsChange]
  );

  // Helper to check if a participant from the available list is already selected
  const getSelectedParticipant = (committeeParticipantId: number) =>
    participants.find(
      (sp) => sp.committeeParticipantId === committeeParticipantId
    );

  return (
    // Main container with border and white background
    <div className="rounded-lg border bg-white">
      {/* Section header with icon and description */}
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <Users className="h-5 w-5" />
        <div>
          <h3 className="text-lg font-medium">Asistentes y firmantes</h3>
          <p className="text-muted-foreground text-sm">
            Primero define el tipo de asistencia. Después marca si además debe
            firmar.
          </p>
        </div>
      </div>

      <div className="p-4">
        {/* Search input to filter available participants */}
        <div className="relative mb-3">
          <Search className="text-muted-foreground absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2" />
          <Input
            placeholder="Buscar por nombre o correo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 pl-8 text-xs"
          />
        </div>

        {/* List of available participants with action buttons */}
        <div className="mb-6 flex max-h-[300px] flex-col gap-2 overflow-y-auto pr-4">
          {availableParticipants.map((p) => {
            // Check if this participant is already selected
            const selected = getSelectedParticipant(p.committeeParticipantId);
            const isAsistente = selected?.type.name === "asistente";
            const isTestigo = selected?.type.name === "testigo";
            const canSign = selected?.isSigner ?? false;

            return (
              <div
                key={p.committeeParticipantId}
                className="flex items-center justify-between rounded-md border p-3"
              >
                {/* Participant info: name, email, role */}
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {p.name}
                      {/* Show "Externo" badge for external participants */}
                      {p.type.name === "Externo" && (
                        <Badge className="ml-2 border border-red-300 bg-white text-xs text-red-800">
                          Externo
                        </Badge>
                      )}
                    </p>
                    <p className="text-muted-foreground truncate text-sm">
                      {p.email}
                    </p>
                    {/* Role formatted with capitalize first letter */}
                    <p className="text-muted-foreground text-xs">
                      {p.role.name}
                    </p>
                  </div>
                </div>

                {/* Action buttons: Asistente, Testigo, Marcar firma */}
                <div className="ml-3 flex shrink-0 items-center gap-1">
                  {/* Asistente button — filled when participant is an attendee */}
                  <Button
                    type="button"
                    variant={isAsistente ? "default" : "outline"}
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={() => addOrUpdateParticipant(p, "asistente")}
                  >
                    Asistente
                  </Button>

                  {/* Testigo button — filled when participant is a witness */}
                  <Button
                    type="button"
                    variant={isTestigo ? "default" : "outline"}
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={() => addOrUpdateParticipant(p, "testigo")}
                  >
                    Testigo
                  </Button>

                  {/* Signer toggle — only active for attendees, not witnesses */}
                  <Button
                    type="button"
                    variant={
                      isAsistente
                        ? canSign
                          ? "default"
                          : "outline"
                        : "outline"
                    }
                    size="sm"
                    className="h-6 px-2 text-xs"
                    disabled={!isAsistente}
                    onClick={() => {
                      // Auto-add as attendee if not yet selected, otherwise toggle signer
                      if (!selected) {
                        addOrUpdateParticipant(p, "asistente");
                      } else {
                        toggleCanSign(p.committeeParticipantId);
                      }
                    }}
                  >
                    {canSign ? "Firmante" : "Marcar firma"}
                  </Button>
                </div>
              </div>
            );
          })}
          {/* Empty state when no participants match the search */}
          {availableParticipants.length === 0 && (
            <p className="text-muted-foreground py-4 text-center text-xs">
              No hay participantes disponibles
            </p>
          )}
        </div>

        {/* Table showing currently selected participants */}
        <ParticipantsTable
          participants={participants}
          onRemove={removeParticipant}
        />
        {/* Display validation error if any */}
        {error && <p className="text-destructive px-4 py-2 text-xs">{error}</p>}
      </div>
    </div>
  );
}
