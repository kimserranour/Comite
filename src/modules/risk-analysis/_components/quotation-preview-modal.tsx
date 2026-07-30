"use client";

import { FileTextIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface QuotationPreviewModalProps {
  /** Quote being previewed */
  quoteId: number | null;
  open: boolean;
  onClose: () => void;
}

/**
 * PDF preview placeholder.
 *
 * The original modal renders the quotation PDF with @react-pdf/renderer.
 * PDF generation is out of scope for this demo, so the dialog explains that
 * instead of embedding a document.
 */
export function QuotationPreviewModal({
  quoteId,
  open,
  onClose,
}: QuotationPreviewModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Vista previa de cotización</DialogTitle>
          <DialogDescription>
            Cotización #{quoteId ?? "—"}
          </DialogDescription>
        </DialogHeader>
        <div className="text-muted-foreground flex flex-col items-center gap-3 rounded-md border border-dashed py-10 text-center">
          <FileTextIcon className="size-8 opacity-60" />
          <p className="max-w-xs text-sm">
            La generación de PDF no está incluida en esta demo con datos
            ficticios.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
