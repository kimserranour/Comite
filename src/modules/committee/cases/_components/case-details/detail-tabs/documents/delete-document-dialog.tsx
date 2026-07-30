/**
 * Confirmation dialog for deleting a document.
 * Displays the filename in the message and provides cancel/confirm actions.
 */
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DeleteDocumentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Name of the file to be deleted — shown in the confirmation message */
  fileName: string;
  /** Called when the user confirms deletion */
  onConfirm: () => void;
  /** Whether the deletion is in progress — disables the confirm button */
  isPending?: boolean;
}

export function DeleteDocumentDialog({
  open,
  onOpenChange,
  fileName,
  onConfirm,
  isPending,
}: DeleteDocumentDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Eliminar documento</DialogTitle>
          <DialogDescription>
            ¿Estás seguro de que deseas eliminar el documento &quot;
            {fileName}&quot;? Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          {/* Cancel — closes the dialog without taking action */}
          <Button
            variant="outline"
            type="button"
            onClick={() => onOpenChange(false)}
          >
            Cancelar
          </Button>
          {/* Confirm — triggers the delete action */}
          <Button
            type="button"
            variant="destructive"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
