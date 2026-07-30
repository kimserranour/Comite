"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/helpers/cn";

import type { AnalysisCaseQuote } from "../_api/types";
import { formatCurrency } from "../utils";
import { QuoteActionsMenu } from "./quote-actions-menu";

interface QuotesTableProps {
  quotes: AnalysisCaseQuote[];
  onOpenPdf: (quoteId: number) => void;
  onOpenDetails: (quoteId: number) => void;
}

const TABLE_HEADER_CLASS = "bg-[#151920] hover:bg-[#151920]";
const TABLE_HEAD_CLASS = "font-semibold text-[#E0E0E0]";

export function QuotesTable({
  quotes,
  onOpenPdf,
  onOpenDetails,
}: QuotesTableProps) {
  return (
    <div className="border-border bg-card rounded-md border p-5 shadow-sm">
      <h3 className="text-foreground mb-4 text-sm font-semibold">
        Cotizaciones vinculadas
      </h3>
      <div className="border-border overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className={TABLE_HEADER_CLASS}>
              <TableHead className={TABLE_HEAD_CLASS}>Folio</TableHead>
              <TableHead className={TABLE_HEAD_CLASS}>Producto</TableHead>
              <TableHead className={TABLE_HEAD_CLASS}>Plazo</TableHead>
              <TableHead className={cn(TABLE_HEAD_CLASS, "text-right")}>
                Monto
              </TableHead>
              <TableHead className="w-[60px]">
                <span className="sr-only">Ver</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quotes.map((quote) => (
              <TableRow key={quote.id} className="hover:bg-slate-50">
                <TableCell className="font-medium text-sky-600">
                  {quote.folio}
                </TableCell>
                <TableCell>{quote.productType}</TableCell>
                <TableCell className="text-muted-foreground">
                  {quote.term} meses
                </TableCell>
                <TableCell className="text-right font-medium tabular-nums">
                  {formatCurrency(quote.amount)}
                </TableCell>
                <TableCell>
                  <QuoteActionsMenu
                    quoteLabel={quote.folio}
                    onOpenPdf={() => onOpenPdf(quote.id)}
                    onOpenDetails={() => onOpenDetails(quote.id)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
