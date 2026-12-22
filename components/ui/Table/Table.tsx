"use client";

import { Fragment, useId, useMemo } from "react";
import type { ReactNode } from "react";
import {
  flexRender,
  type Row,
  type RowData,
  type Table as TanStackTable,
} from "@tanstack/react-table";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { detailRowId, TableContext } from "@/components/ui/Table/TableCell";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    skeleton?: string;
    fill?: boolean;
  }
}

const headerCell =
  "h-10 border-b border-neutral-200 bg-neutral-50 px-2 text-left text-xs font-medium text-neutral-600";
const bodyCell = "h-16 border-b border-neutral-200 px-2 text-sm text-neutral-600";

export type TableProps<TData> = {
  table: TanStackTable<TData>;
  loading?: boolean;
  loadingLabel?: string;
  emptyState?: ReactNode;
  renderExpanded?: (row: Row<TData>) => ReactNode;
};

export function Table<TData>({
  table,
  loading = false,
  loadingLabel = "Loading…",
  emptyState,
  renderExpanded,
}: TableProps<TData>) {
  const idPrefix = useId();
  const expandable = renderExpanded !== undefined;
  const context = useMemo(() => ({ idPrefix, expandable }), [idPrefix, expandable]);

  const noRows = table.getCoreRowModel().rows.length === 0;
  if (!loading && noRows) return <>{emptyState}</>;

  const visibleColumns = table.getVisibleLeafColumns();
  const { pageIndex, pageSize } = table.getState().pagination;

  return (
    <TableContext value={context}>
      <div className="flex flex-1 flex-col gap-4">
        <div className="overflow-clip rounded-lg bg-white shadow-xs ring-1 ring-neutral-900/5">
          <div className="overflow-x-auto">
            <table
              aria-busy={loading || undefined}
              className="w-full table-fixed border-collapse"
              style={{ minWidth: table.getTotalSize() }}
            >
              <colgroup>
                {visibleColumns.map((column) => (
                  <col
                    key={column.id}
                    style={column.columnDef.meta?.fill ? undefined : { width: column.getSize() }}
                  />
                ))}
              </colgroup>

              <thead>
                {table.getHeaderGroups().map((group) => (
                  <tr key={group.id}>
                    {group.headers.map((header) => {
                      const sorted = header.column.getIsSorted();
                      const label = flexRender(header.column.columnDef.header, header.getContext());
                      return (
                        <th
                          key={header.id}
                          scope="col"
                          aria-sort={
                            header.column.getCanSort()
                              ? sorted === "asc"
                                ? "ascending"
                                : sorted === "desc"
                                  ? "descending"
                                  : "none"
                              : undefined
                          }
                          className={headerCell}
                        >
                          {header.column.getCanSort() ? (
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                            >
                              {label}
                              <Icon
                                name={sorted ? "arrow-up" : "arrow-up-down"}
                                size="sm"
                                className={cn("text-current", sorted === "desc" && "rotate-180")}
                              />
                            </button>
                          ) : (
                            label
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>

              <tbody className="md:**:scroll-mb-16">
                {loading
                  ? Array.from({ length: pageSize }, (_, i) => (
                      <tr key={i}>
                        {visibleColumns.map((column) => (
                          <td key={column.id} className={bodyCell}>
                            <span
                              className={cn(
                                "block h-2.5 rounded-full bg-neutral-100 motion-safe:animate-pulse",
                                column.columnDef.meta?.skeleton ?? "w-20",
                              )}
                            />
                          </td>
                        ))}
                      </tr>
                    ))
                  : table.getRowModel().rows.map((row, i, rows) => {
                      const open = row.getIsExpanded() && renderExpanded;
                      const last = i === rows.length - 1;
                      return (
                        <Fragment key={row.id}>
                          <tr
                            className={cn(
                              "transition-colors duration-75",
                              open ? "bg-neutral-50 hover:bg-neutral-100" : "hover:bg-neutral-50",
                            )}
                          >
                            {row.getVisibleCells().map((cell) => (
                              <td
                                key={cell.id}
                                className={cn(bodyCell, (open || last) && "border-b-0")}
                              >
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                              </td>
                            ))}
                          </tr>
                          {open && (
                            <tr id={detailRowId(idPrefix, row.id)} className="bg-neutral-50">
                              <td
                                colSpan={visibleColumns.length}
                                className={cn(
                                  "border-b border-neutral-200 px-2",
                                  last && "border-b-0",
                                )}
                              >
                                {renderExpanded(row)}
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
              </tbody>
            </table>
          </div>
          {loading && (
            <p role="status" className="sr-only">
              {loadingLabel}
            </p>
          )}
        </div>

        {!loading && (
          <Pagination
            className="mt-auto bg-white py-3 md:sticky md:bottom-0"
            pageIndex={pageIndex}
            pageSize={pageSize}
            rowCount={table.getRowCount()}
            onPageChange={(page) => table.setPageIndex(page)}
            onPageSizeChange={(size) => {
              table.setPagination({ pageIndex: 0, pageSize: size });
            }}
          />
        )}
      </div>
    </TableContext>
  );
}

export function TableDetail({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-2 py-3 pr-6">
      <span aria-hidden="true" className="w-5 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function TableDetailSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="mb-1 text-xs font-medium text-neutral-600">{label}</div>
      {children}
    </div>
  );
}
