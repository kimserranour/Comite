import {
  formatCurrency,
  formatDate,
} from "@/helpers/formatters";
import { CommitteeCaseListItem } from "@/modules/committee/cases/_api/types";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { resolutionStyles } from "../../_api/formatters";

export type CommitteeCasesLogColumnsProps = {
  onPreviewDictamen: (caseId: number) => void;
  onViewDetails: (caseId: number) => void;
  canRead: boolean;
};

/**
 * Factory that creates column definitions for the committee cases log table.
 * Accepts callbacks for the dictamen preview and case detail actions.
 */
export function createCommitteeCasesLogColumns({
  onPreviewDictamen,
  onViewDetails,
  canRead,
}: CommitteeCasesLogColumnsProps): ColumnDef<CommitteeCaseListItem>[] {
  const columns: ColumnDef<CommitteeCaseListItem>[] = [
    // Case folio / identifier
    {
      accessorKey: "folio",
      header: () => <div>Caso</div>,
      cell: ({ row }) => (
        <div className="text-center text-sm font-medium">
          {row.original.folio}
        </div>
      ),
    },

    // Client name
    {
      id: "client",
      header: () => <div>Cliente</div>,
      cell: ({ row }) => (
        <div className="text-left">
          <p className="font-medium">{row.original.clientName}</p>
        </div>
      ),
    },

    // Financing amount — right-aligned and formatted as currency
    {
      accessorKey: "financingValue",
      header: () => <div>Monto</div>,
      cell: ({ row }) => (
        <div className="text-right text-sm">
          {formatCurrency(row.original.financingValue)}
        </div>
      ),
    },

    // Final resolution badge — falls back to "--" when no resolution exists
    {
      accessorKey: "resolutionStatus",
      header: () => <div>Resolución final</div>,
      cell: ({ row }) => {
        const resolution = row.original.resolutionStatus;
        if (!resolution) {
          return <div className="text-center">—</div>;
        }
        return (
          <div className="flex justify-center">
            <Badge
              className={
                resolutionStyles[resolution.name] ?? "bg-gray-100 text-gray-800"
              }
              variant="outline"
            >
              {resolution.name}
            </Badge>
          </div>
        );
      },
    },

    // Dictamen status — clickable badge opens PDF preview
    {
      accessorKey: "dictamenStatus",
      header: () => <div>Dictamen</div>,
      cell: ({ row }) => (
        <div className="flex flex-row">
          <button
            type="button"
            onClick={() => onPreviewDictamen(row.original.committeeCaseId)}
            className="hover:bg-muted/50 flex cursor-pointer items-center gap-1 rounded-lg border p-2 text-xs font-medium transition-colors"
          >
            <FileText className="h-3 w-3" />
            v1
          </button>
        </div>
      ),
    },

    // Signature progress: "signedCount / totalSigners"
    {
      accessorKey: "signedCount",
      header: () => <div>Firmas</div>,
      cell: ({ row }) => (
        <div className="text-center">
          {row.original.signedCount}/{row.original.totalSigners}
        </div>
      ),
    },

    // Date the case received its final resolution
    {
      accessorKey: "resolvedAt",
      header: () => <div>Fecha resolución</div>,
      cell: ({ row }) => (
        <div className="text-left text-sm">
          {row.original.resolvedAt ? formatDate(row.original.resolvedAt) : "—"}
        </div>
      ),
    },

    // Delivery date — shows "Pendiente" if resolution exists but delivery hasn't occurred yet
    {
      accessorKey: "deliveredAt",
      header: () => <div>Fecha entrega</div>,
      cell: ({ row }) => {
        const deliveredAt = row.original.deliveredAt;
        const resolution = row.original.resolutionStatus;
        return (
          <div className="text-left text-sm">
            {deliveredAt
              ? formatDate(deliveredAt)
              : resolution
                ? "Pendiente"
                : "—"}
          </div>
        );
      },
    },

    // Action: opens the case detail view — only rendered if user has read permission
    ...(canRead
      ? [
          {
            id: "actions" as const,
            header: () => <div>Acción</div>,
            cell: ({ row }: { row: { original: CommitteeCaseListItem } }) => (
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={() => onViewDetails(row.original.committeeCaseId)}
                >
                  <Eye />
                  Ver detalle
                </Button>
              </div>
            ),
          },
        ]
      : []),
  ];

  return columns;
}
