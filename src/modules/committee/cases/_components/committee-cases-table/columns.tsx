import { formatCurrency } from "@/helpers/formatters";
import { ColumnDef } from "@tanstack/react-table";
import { useNavigate } from "@/hooks/use-navigate";

import { DataTableActionsMenu } from "@/components/ui/data-table";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

import { CommitteeCaseListItem } from "../../_api/types";
import {
  AnalystCell,
  CaseNumberCell,
  ClientGroupCell,
  ResolutionCell,
  SesionCell,
  SignatureCell,
  SizeCell,
  StatusCell,
  TimeCell,
  TypeCell,
} from "./column-cells";

/**
 * Factory that builds column definitions for the committee cases table.
 * Takes canWrite to conditionally show the select checkbox column.
 */
export function getCommitteeCaseColumns(
  canWrite: boolean
): ColumnDef<CommitteeCaseListItem>[] {
  return [
    // Checkbox column for multi-select — hidden when user can write (batch actions not needed)
    ...(!canWrite
      ? []
      : [
          {
            id: "select",
            accessorKey: "select",
            header: ({ table }) => (
              <div className="flex items-center justify-center px-1">
                <input
                  type="checkbox"
                  className="text-primary focus:ring-primary h-4 w-4 rounded border-gray-300"
                  checked={table.getIsAllPageRowsSelected()}
                  onChange={table.getToggleAllPageRowsSelectedHandler()}
                  aria-label="Seleccionar todos los casos en comité"
                />
              </div>
            ),
            cell: ({ row }) => (
              <div className="flex items-center justify-center px-1">
                <input
                  type="checkbox"
                  className="text-primary focus:ring-primary h-4 w-4 rounded border-gray-300"
                  checked={row.getIsSelected()}
                  onChange={row.getToggleSelectedHandler()}
                  aria-label="Seleccionar fila"
                />
              </div>
            ),
          } as ColumnDef<CommitteeCaseListItem>,
        ]),

    // Case folio / identifier
    {
      id: "caseNumber",
      accessorKey: "caseNumber",
      header: "ID Caso",
      cell: ({ row }) => <CaseNumberCell committeeCase={row.original} />,
    },

    // Client or group name
    {
      id: "client",
      header: "Cliente / Grupo",
      cell: ({ row }) => <ClientGroupCell committeeCase={row.original} />,
    },

    // Analysis type badge (Ekatena vs. other)
    {
      id: "type",
      header: "Tipo",
      cell: ({ row }) => <TypeCell committeeCase={row.original} />,
    },

    // Total amount with VAT — right-aligned
    {
      id: "financedAmountIVA",
      header: "Lista c/IVA",
      cell: ({ row }) => (
        <span className="text-foreground text-sm">
          {formatCurrency(row.original.totalAmount)}
        </span>
      ),
    },

    // Financing amount with VAT — right-aligned, shows "N/A" for credit line cases
    {
      id: "financedAmount",
      header: "A financiar c/IVA",
      cell: ({ row }) => (
        <span className="text-foreground text-sm">
          {row.original.isLineCredit
            ? "N/A"
            : formatCurrency(row.original.financingValue)}
        </span>
      ),
    },

    // Case size classification badge (Mayor/Menor)
    {
      id: "size",
      header: "Tamaño",
      cell: ({ row }) => <SizeCell committeeCase={row.original} />,
    },

    // Analyst name
    {
      id: "analyst",
      header: "Analista",
      cell: ({ row }) => <AnalystCell committeeCase={row.original} />,
    },

    // Current dictamen status badge
    {
      id: "status",
      header: "Estado",
      cell: ({ row }) => <StatusCell committeeCase={row.original} />,
    },

    // Resolution status badge
    {
      id: "resolution",
      header: "Resolución",
      cell: ({ row }) => <ResolutionCell committeeCase={row.original} />,
    },

    // Assigned session name
    {
      id: "sesion",
      header: "Sesión",
      cell: ({ row }) => <SesionCell committeeCase={row.original} />,
    },

    // Elapsed time since entering committee — turns red when overdue (≥3 days)
    {
      id: "time",
      header: "Tiempo",
      cell: ({ row }) => <TimeCell committeeCase={row.original} />,
    },

    // Signature progress (signed / total signers)
    {
      id: "signature",
      header: "Firma",
      cell: ({ row }) => <SignatureCell committeeCase={row.original} />,
    },

    // Actions column: opens case detail view
    {
      id: "actions",
      header: () => <div className="text-center">Acciones</div>,
      cell: ({ row }) => {
        const navigate = useNavigate();

        return (
          <div className="text-center">
            <DataTableActionsMenu>
              <DropdownMenuItem
                onClick={() =>
                  navigate(
                    `/committee/cases/${row.original.committeeCaseId}`
                  )
                }
              >
                Ver detalle
              </DropdownMenuItem>
            </DataTableActionsMenu>
          </div>
        );
      },
    },
  ];
}
