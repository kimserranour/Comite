import type { Witness } from "@/modules/committee/cases/_components/case-details/detail-tabs/signatures/_api/types";

import { Badge } from "@/components/ui/badge";

interface WitnessItemProps {
  witness: Witness;
}

/** Renders a single witness card with name, role, and a "Solo evidencia" badge */
function WitnessItem({ witness }: WitnessItemProps) {
  return (
    <div className="flex flex-col gap-1.5 rounded-md border p-3">
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="truncate text-sm font-medium">{witness.name}</span>
          <span className="text-muted-foreground text-xs">
            {witness.role.name}
          </span>
        </div>
        {/* Static badge indicating witnesses only receive evidence */}
        <Badge variant="outline">Solo evidencia</Badge>
      </div>
    </div>
  );
}

interface WitnessesListProps {
  witnesses: Witness[];
}

/**
 * Displays the list of witnesses for the dictamen.
 * Witnesses receive a copy of the signed evidence but do not sign the document.
 */
export function WitnessesList({ witnesses }: WitnessesListProps) {
  const count = witnesses.length;

  // Returns null if no witnesses are present
  if (count === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold">Testigos ({count})</h3>

      <div className="flex flex-col gap-2">
        {witnesses.map((witness) => (
          <WitnessItem key={witness.committeeParticipantId} witness={witness} />
        ))}
      </div>
    </div>
  );
}
