"use client";

import { AlertTriangleIcon } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/helpers/cn";

import { AnalysisCaseCard } from "../_api/types";
import { formatCurrency } from "../utils";

const TABLE_HEADER_CLASS = "bg-[#151920] hover:bg-[#151920]";
const TABLE_HEAD_CLASS = "font-semibold text-[#E0E0E0]";

interface AnalysisCardsTableProps {
  cards: AnalysisCaseCard[];
  showStatus?: boolean;
}

export function AnalysisCardsTable({
  cards,
  showStatus = true,
}: AnalysisCardsTableProps) {
  return (
    <div className="border-border bg-card rounded-md border p-5 shadow-sm">
      <h3 className="text-foreground mb-4 text-sm font-semibold">
        Tarjetas de análisis
      </h3>
      <div className="border-border overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className={TABLE_HEADER_CLASS}>
              <TableHead className={TABLE_HEAD_CLASS}>Folio</TableHead>
              <TableHead className={TABLE_HEAD_CLASS}>Cliente</TableHead>
              <TableHead className={TABLE_HEAD_CLASS}>Tipo activo</TableHead>
              <TableHead className={cn(TABLE_HEAD_CLASS, "text-right")}>
                Monto
              </TableHead>
              {showStatus && (
                <TableHead className={TABLE_HEAD_CLASS}>Estado</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {cards.map((card) => (
              <TableRow key={card.id} className="hover:bg-slate-50">
                <TableCell className="font-medium text-sky-600">
                  {card.folio}
                </TableCell>
                <TableCell>{card.clientName}</TableCell>
                <TableCell>{card.assetType}</TableCell>
                <TableCell className="text-right font-medium tabular-nums">
                  {formatCurrency(card.amount)}
                </TableCell>
                {showStatus && (
                  <TableCell>
                    {card.hasWarning ? (
                      <div className="flex items-center gap-1 text-amber-600">
                        <AlertTriangleIcon className="h-3.5 w-3.5" />
                        <span className="text-xs">{card.status}</span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-xs">
                        {card.status}
                      </span>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
