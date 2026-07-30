import { SessionCase } from "@/modules/committee/cases/_components/case-details/detail-tabs/session/_api/types";
import { ColumnDef } from "@tanstack/react-table";

import { formatCurrency } from "../../_api/formatters";

/**
 * Column definitions for the session cases table.
 * Displays a checkbox column, case ID, client/group name, amounts (with and without IVA),
 * and status badge.
 */
export const sessionCasesColumns: ColumnDef<SessionCase>[] = [
  // Checkbox column for row selection (header + per-row checkbox)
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
          aria-label="Seleccionar todos"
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
  },
  // Folio (case number)
  {
    id: "folio",
    accessorKey: "folio",
    header: "Folio",
    cell: ({ row }) => (
      <span className="text-primary text-sm font-medium">
        {row.original.folio}
      </span>
    ),
  },
  // Client name
  {
    id: "client",
    header: "Cliente",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="text-foreground text-sm font-medium">
          {row.original.clientName}
        </span>
      </div>
    ),
  },

  // Total amount - right-aligned, MXN currency formatted
  {
    id: "totalAmount",
    accessorKey: "totalAmount",
    header: () => <span className="block text-right">Total</span>,
    cell: ({ row }) => (
      <span className="text-foreground block text-right text-sm">
        {formatCurrency(row.original.totalAmount)}
      </span>
    ),
  },
  // Financing value - right-aligned, MXN currency formatted
  {
    id: "financingValue",
    accessorKey: "financingValue",
    header: () => <span className="block text-right">A financiar</span>,
    cell: ({ row }) => (
      <span className="text-foreground block text-right text-sm">
        {formatCurrency(row.original.financingValue)}
      </span>
    ),
  },
  // Dictamen status badge
  /*{
    id: "dictamenStatus",
    header: "Dictamen",
    cell: ({ row }) =>
      row.original.dictamenStatus ? (
        <Badge
          className={`${STATUS_BADGE_STYLES[row.original.dictamenStatus.id]} w-20 text-center whitespace-normal`}
        >
          {row.original.dictamenStatus.name}
        </Badge>
      ) : (
        <span className="text-muted-foreground text-sm">—</span>
      ),
  },*/
];
