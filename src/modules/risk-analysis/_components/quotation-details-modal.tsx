"use client";

import { FileTextIcon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface QuotationDetailsModalProps {
  open: boolean;
  quoteId: number;
  onClose: () => void;
}

/**
 * Quotation detail placeholder.
 *
 * The original dialog loads the full quotation from the quoting service, which
 * is outside the scope of this Committee-only demo.
 */
export function QuotationDetailsModal({
  open,
  quoteId,
  onClose,
}: QuotationDetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Detalle de cotización</DialogTitle>
          <DialogDescription>Cotización #{quoteId}</DialogDescription>
        </DialogHeader>
        <div className="text-muted-foreground flex flex-col items-center gap-3 rounded-md border border-dashed py-10 text-center">
          <FileTextIcon className="size-8 opacity-60" />
          <p className="max-w-xs text-sm">
            El detalle completo de cotizaciones pertenece al módulo de
            Cotizador, no incluido en esta demo.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
