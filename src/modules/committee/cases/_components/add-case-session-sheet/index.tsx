import { useState } from "react";
import { useAddCasesToCommitteeSession } from "@/modules/committee/sessions/_api/use-add-cases-to-committee-session";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetFooter } from "@/components/ui/sheet";
import { AlertBanner } from "@/components/general/alert-banner";

import { useCommitteeStore } from "../../stores/use-committee-store";
import { CaseAddSessionHeader } from "./add-cases-session-header";
import { AssignCommitteeSessionCombobox } from "./assign-committee-session-combobox";

interface Props {
  /** Controls whether the sheet is visible */
  isOpen: boolean;
  /** Callback fired when the sheet open state should change */
  onOpenChange: (open: boolean) => void;
}

/**
 * Sheet component for adding selected committee cases to a committee session.
 * Displays a combobox to select the target session and lists the cases being added.
 */
export function AddCaseToSessionSheet({ isOpen, onOpenChange }: Props) {
  const { selectedCases, setSelectedCases } = useCommitteeStore();
  // ID of the session selected in the combobox
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
    null
  );
  // Tracks if the user attempted to submit without selecting a session
  const [triedSubmit, setTriedSubmit] = useState(false);
  const addCasesMutation = useAddCasesToCommitteeSession();

  /**
   * Resets local state and closes the sheet.
   */
  function closeSheet() {
    setTriedSubmit(false);
    setSelectedSessionId(null);
    setSelectedCases([]);
    onOpenChange(false);
  }

  /**
   * Validates that a session is selected, then sends the cases to the backend.
   * On success, closes the sheet (query invalidation happens in the hook).
   */
  function handleAddToSession() {
    setTriedSubmit(true);
    if (!selectedSessionId) {
      return;
    }

    const caseIds = selectedCases.map((c) => c.committeeCaseId);

    addCasesMutation.mutate(
      {
        sessionId: Number(selectedSessionId),
        caseIds,
      },
      {
        onSuccess: () => {
          closeSheet();
        },
      }
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeSheet()}>
      <SheetContent
        side="right"
        className="flex h-full w-full flex-col p-0 sm:max-w-xl"
      >
        {/* Header showing the number of selected cases */}
        <CaseAddSessionHeader count={selectedCases.length} />

        <AlertBanner
          variant="info"
          message="Solo se pueden añadir casos a sesiones 'Programadas'."
          className="m-2"
        />

        {/* Scrollable content area — takes remaining space between header and footer */}
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4">
          {/* Session selector combobox */}
          <AssignCommitteeSessionCombobox onChange={setSelectedSessionId} />
          {/* Validation error when user tries to submit without selecting a session */}
          {triedSubmit && !selectedSessionId && (
            <p className="text-destructive mx-2 mt-1 text-xs">
              La sesión es requerida
            </p>
          )}
          <span className="text-muted-foreground text-xs">
            Casos seleccionados:
          </span>
          {/* List of cases being added to the session */}
          <div className="flex-1 overflow-y-auto">
            {selectedCases.map((committeeCase) => (
              <div
                key={committeeCase.committeeCaseId}
                className="m-2 rounded-lg border p-2"
              >
                <div>
                  <span className="text-xs font-medium">ID del caso: </span>
                  <span className="text-muted-foreground text-xs">
                    {committeeCase.folio}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-medium">Cliente: </span>
                  <span className="text-muted-foreground ml-2 text-xs">
                    {committeeCase.clientName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer with action buttons */}
        <SheetFooter className="border-t">
          <Button
            type="button"
            onClick={handleAddToSession}
            disabled={addCasesMutation.isPending}
          >
            {addCasesMutation.isPending ? "Agregando..." : "Agregar a sesión"}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
