"use client";

import { FileText } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { DictamenPdfType } from "./pdf-placeholder";

interface DictamenPdfPlaceholderDialogProps {
  pdfType: DictamenPdfType | null;
  folio: string;
  open: boolean;
  onClose: () => void;
}

/**
 * Dialog counterpart of `DictamenPdfPlaceholder`, used where the original code
 * opened a preview of the generated dictamen PDF.
 */
export function DictamenPdfPlaceholderDialog({
  pdfType,
  folio,
  open,
  onClose,
}: DictamenPdfPlaceholderDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Dictamen de Comité</DialogTitle>
          <DialogDescription>
            {folio ? `dictamen-comite-${folio}.pdf` : "Dictamen"}
          </DialogDescription>
        </DialogHeader>
        <div className="text-muted-foreground flex flex-col items-center gap-3 rounded-md border border-dashed py-10 text-center">
          <FileText className="size-8 opacity-60" />
          <p className="max-w-xs text-sm">
            La generación del dictamen en PDF
            {pdfType ? ` (plantilla "${pdfType}")` : ""} no está incluida en
            esta demo con datos ficticios.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
