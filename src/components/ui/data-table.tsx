"use client";

import * as React from "react";
import { useEffect, useId, useState } from "react";

import {
  Column,
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  OnChangeFn,
  Row,
  RowSelectionState,
  TableState,
  Table as TableType,
  useReactTable,
} from "@tanstack/react-table";
import {
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
  SearchIcon,
} from "lucide-react";
import { useSearchParams } from "@/hooks/use-search-params";

import { useDebounce } from "@/hooks/useDebounce";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/helpers/cn";

function DataTableContainer({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-y-4", className)} {...props} />;
}

const getCommonPinningStyles = <TData,>(
  column: Column<TData, unknown>
): React.CSSProperties => {
  const isPinned = column.getIsPinned();
  const isLastLeftPinnedColumn =
    isPinned === "left" && column.getIsLastColumn("left");
  const isFirstRightPinnedColumn =
    isPinned === "right" && column.getIsFirstColumn("right");

  return {
    background: "#FFF",
    boxShadow: isLastLeftPinnedColumn
      ? "-4px 0 4px -4px gray inset"
      : isFirstRightPinnedColumn
        ? "4px 0 4px -4px gray inset"
        : undefined,
    left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
    right: isPinned === "right" ? `${column.getAfter("right")}px` : undefined,
    opacity: isPinned ? 0.95 : 1,
    position: isPinned ? "sticky" : "relative",
    width: column.getSize(),
    zIndex: isPinned ? 1 : 0,
  };
};

type PaginationParamKeys = {
  start: string;
  limit: string;
};

const DEFAULT_PAGINATION_PARAM_KEYS: PaginationParamKeys = {
  start: "start",
  limit: "limit",
};

type TableUIProps = {
  isLoading: boolean;
  isError: boolean;
  emptyStateMessage?: string;
  loadingRowCount?: number;
  total: number | undefined;
  className?: string;
  classNameTableContainer?: string;
  classNameTableHead?: string;
  paramKeys?: PaginationParamKeys;
};

function DataTable<TData, TValue>({
  data,
  columns,
  enableRowSelection,
  onRowSelectionChange,
  state,
  getRowId,

  isLoading = false,
  isError = false,
  emptyStateMessage = "Sin resultados.",
  loadingRowCount = 5,
  total: t,
  className,
  classNameTableContainer,
  classNameTableHead,
  paramKeys = DEFAULT_PAGINATION_PARAM_KEYS,
}: {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  enableRowSelection?: boolean | ((row: Row<TData>) => boolean);
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  state?: Partial<TableState>;
  getRowId?: (
    originalRow: TData,
    index: number,
    parent?: Row<TData> | undefined
  ) => string;
} & TableUIProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const start = searchParams.get(paramKeys.start);
  const limit = searchParams.get(paramKeys.limit);

  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (t) {
      // We do this so that total doesn't reset to 0 between data loads (when you change of page)
      setTotal((prev) => t || prev);
    }
  }, [t]);

  useEffect(() => {
    if (!start) {
      setSearchParams((prev) => {
        prev.set(paramKeys.start, "0");
        return prev;
      });
    }
    if (!limit) {
      setSearchParams((prev) => {
        prev.set(paramKeys.limit, "10");
        return prev;
      });
    }
  }, []);

  const table = useReactTable({
    data,
    columns,
    manualPagination: true,
    enableRowSelection,
    onRowSelectionChange,
    state,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <>
      <Table
        className={cn("", className)}
        classNameTableContainer={cn("h-[300px]", classNameTableContainer)}
      >
        <TableHeader className="bg-background/90 sticky top-0 z-10 backdrop-blur-xs">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    key={header.id}
                    className={cn("text-muted-foreground", classNameTableHead)}
                    style={{ ...getCommonPinningStyles(header.column) }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: loadingRowCount }).map((_, i) => (
              <TableRow key={`loading-${i}`}>
                {table.getVisibleLeafColumns().map((_, cellIndex) => (
                  <TableCell key={cellIndex}>
                    <div className="bg-muted h-6 animate-pulse rounded" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    style={{ ...getCommonPinningStyles(cell.column) }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-24 text-center"
              >
                {isError ? "Ocurrio un error al cargar la informacion." : emptyStateMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="flex items-center justify-between gap-8">
        {/* Results per page */}
        <div className="flex items-center gap-3">
          <Label htmlFor="rows-select" className="max-sm:sr-only">
            Filas por página
          </Label>
          <Select
            value={limit!}
            onValueChange={(value) => {
              setSearchParams((prev) => {
                prev.set(paramKeys.limit, value);
                prev.set(paramKeys.start, "0");
                return prev;
              });
            }}
          >
            <SelectTrigger id="rows-select" className="w-fit whitespace-nowrap">
              <SelectValue placeholder="Select number of results" />
            </SelectTrigger>
            <SelectContent className="[&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2">
              {[5, 10, 25].map((pageSize) => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {/* Page number information */}
        <div className="text-muted-foreground flex grow justify-end text-sm whitespace-nowrap">
          <p
            className="text-muted-foreground text-sm whitespace-nowrap"
            aria-live="polite"
          >
            <span className="text-foreground">
              {Number(start) + 1}-
              {Math.min(Number(start) + Number(limit), total)}
            </span>{" "}
            de <span className="text-foreground">{total}</span>
          </p>
        </div>

        {/* Pagination buttons */}
        <div>
          <Pagination>
            <PaginationContent>
              {/* First page button */}
              <PaginationItem>
                <Button
                  size="icon"
                  variant="outline"
                  className="disabled:pointer-events-none disabled:opacity-50"
                  onClick={() => {
                    setSearchParams((prev) => {
                      prev.delete(paramKeys.start);
                      return prev;
                    });
                  }}
                  disabled={Number(start) === 0}
                  aria-label="Go to first page"
                >
                  <ChevronFirstIcon size={16} aria-hidden="true" />
                </Button>
              </PaginationItem>
              {/* Previous page button */}
              <PaginationItem>
                <Button
                  size="icon"
                  variant="outline"
                  className="disabled:pointer-events-none disabled:opacity-50"
                  onClick={() => {
                    if (Number.isNaN(start) || Number.isNaN(limit)) return;

                    const newStart = Math.max(0, Number(start) - Number(limit));

                    setSearchParams((prev) => {
                      prev.set(paramKeys.start, newStart.toString());
                      return prev;
                    });
                  }}
                  disabled={Number(start) === 0}
                  aria-label="Go to previous page"
                >
                  <ChevronLeftIcon size={16} aria-hidden="true" />
                </Button>
              </PaginationItem>
              {/* Next page button */}
              <PaginationItem>
                <Button
                  size="icon"
                  variant="outline"
                  className="disabled:pointer-events-none disabled:opacity-50"
                  onClick={() => {
                    if (Number.isNaN(start) || Number.isNaN(limit)) return;

                    setSearchParams((prev) => {
                      prev.set(
                        paramKeys.start,
                        (Number(start) + Number(limit)).toString()
                      );
                      return prev;
                    });
                  }}
                  disabled={Number(start) + Number(limit) >= total}
                  aria-label="Go to next page"
                >
                  <ChevronRightIcon size={16} aria-hidden="true" />
                </Button>
              </PaginationItem>
              {/* Last page button */}
              <PaginationItem>
                <Button
                  size="icon"
                  variant="outline"
                  className="disabled:pointer-events-none disabled:opacity-50"
                  onClick={() => {
                    if (Number.isNaN(limit) || Number.isNaN(total)) return;

                    const lastPageStart =
                      Math.floor((total - 1) / Number(limit)) * Number(limit);

                    setSearchParams((prev) => {
                      prev.set(paramKeys.start, lastPageStart.toString());
                      return prev;
                    });
                  }}
                  disabled={Number(start) + Number(limit) >= total}
                  aria-label="Go to last page"
                >
                  <ChevronLastIcon size={16} aria-hidden="true" />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </>
  );
}

function DataTablePagination<TData>({ table }: { table: TableType<TData> }) {
  return (
    <div className="flex items-center justify-end space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
      >
        Anterior
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
      >
        Siguiente
      </Button>
    </div>
  );
}

function DataTableActionsMenu({
  className,
  children,
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="size-8">
          <span className="sr-only">Open actions menu</span>
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      {/* `className` reaches the content so callers inside a MUI drawer can raise
          the z-index (see Z_ABOVE_MUI_DRAWER). */}
      <DropdownMenuContent align="end" className={cn("w-30", className)}>
        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DataTableFilters({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-wrap gap-x-4 gap-y-3", className)}
      {...props}
    />
  );
}

function SearchFilter({
  columnHeader,
  searchParamKey = "q",
  hideLabel = false,
  className,
}: {
  columnHeader: string;
  searchParamKey?: string;
  hideLabel?: boolean;
  className?: string;
}) {
  const id = useId();

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get(searchParamKey) || "";
  const [inputValue, setInputValue] = useState(query);
  const debounced = useDebounce(inputValue);

  // Update URL when debounced value changes
  useEffect(() => {
    if (debounced !== query) {
      setSearchParams(
        (prev) => {
          if (!debounced) {
            prev.delete(searchParamKey);
          } else {
            prev.set(searchParamKey, debounced);
          }
          prev.set("start", "0");
          return prev;
        },
        { replace: true } // Avoids adding a new entry to the history stack
      );
    }
  }, [debounced, query]);

  return (
    <div className={cn("w-56 *:not-first:mt-2", className)}>
      <Label
        htmlFor={`${id}-input`}
        className={hideLabel ? "sr-only" : undefined}
      >
        {columnHeader}
      </Label>
      <div className="relative">
        <Input
          id={`${id}-input`}
          className="peer ps-9"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
          placeholder={`Buscar ${columnHeader.toLowerCase()}`}
          type="text"
        />
        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
          <SearchIcon size={16} />
        </div>
      </div>
    </div>
  );
}

function SelectFilter({
  searchParamKey,
  label,
  defaultValue,
  options,
}: {
  searchParamKey: string;
  label: string;
  defaultValue: string;
  options: { value: string; label: string }[];
}) {
  const id = useId();

  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get(searchParamKey);

  return (
    <div className="w-40 *:not-first:mt-2">
      <Label htmlFor={`${id}-select`}>{label}</Label>
      <Select
        value={filter ?? defaultValue}
        onValueChange={(value) => {
          setSearchParams(
            (prev) => {
              if (value === defaultValue) {
                prev.delete(searchParamKey);
              } else {
                prev.set(searchParamKey, value);
              }
              prev.set("start", "0");
              return prev;
            },
            { replace: true }
          );
        }}
      >
        <SelectTrigger className="w-full" id={`${id}-select`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export type { PaginationParamKeys };

export {
  DataTable,
  DataTablePagination,
  DataTableActionsMenu,
  DataTableFilters,
  SearchFilter,
  SelectFilter,
  DataTableContainer,
};
