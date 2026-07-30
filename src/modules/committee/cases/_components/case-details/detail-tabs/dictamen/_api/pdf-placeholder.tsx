"use client";

import { FileText } from "lucide-react";

import { Button } from "@/components/ui/button";

export type DictamenPdfType =
  | "minor"
  | "majority"
  | "rejected"
  | "rejected-signed";

/** Human readable label for each dictamen template. */
const PDF_TYPE_LABELS: Record<DictamenPdfType, string> = {
  minor: "Dictamen de comité menor",
  majority: "Dictamen de comité mayor",
  rejected: "Dictamen de rechazo",
  "rejected-signed": "Dictamen de rechazo firmado",
};

interface DictamenPdfPlaceholderProps {
  /** Template that would be rendered for this case */
  pdfType: DictamenPdfType | null;
  /** Case folio, used to build the file name */
  folio: string;
}

/**
 * Stands in for the generated dictamen PDF.
 *
 * The original component renders one of four @react-pdf/renderer templates and
 * exposes preview/download actions. PDF generation is intentionally out of
 * scope for this demo, so the card keeps the same shape and states why the
 * actions are unavailable.
 */
export function DictamenPdfPlaceholder({
  pdfType,
  folio,
}: DictamenPdfPlaceholderProps) {
  return (
    <div className="bg-muted/30 flex flex-col items-center gap-4 rounded-lg border p-6">
      <FileText className="h-10 w-10 text-gray-300" />
      <div className="flex flex-col items-center text-center">
        <span className="text-sm font-medium">
          dictamen-comite-{folio}.pdf
        </span>
        <span className="text-muted-foreground text-xs">
          {pdfType ? PDF_TYPE_LABELS[pdfType] : "Dictamen"} — la generación de
          PDF no está incluida en esta demo.
        </span>
      </div>
      <div className="flex gap-3">
        <Button type="button" variant="outline" disabled>
          Ver PDF
        </Button>
        <Button type="button" variant="outline" disabled>
          Descargar PDF
        </Button>
      </div>
    </div>
  );
}
