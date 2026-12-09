"use client";

import { useState } from "react";
import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ExpandedState,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { DEFAULT_PAGE_SIZE, type PageSize } from "@/components/ui/Pagination/Pagination";

export type UseTableOptions<TData> = {
  data: TData[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<TData, any>[];
  getRowId: (row: TData) => string;
  initialSorting?: SortingState;
  expandable?: boolean;
  initialPageSize?: PageSize;
};

export function useTable<TData>({
  data,
  columns,
  getRowId,
  initialSorting = [],
  expandable = false,
  initialPageSize = DEFAULT_PAGE_SIZE,
}: UseTableOptions<TData>) {
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  const pageIndex = clampPageIndex(pagination, data.length);
  if (pageIndex !== pagination.pageIndex) setPagination({ ...pagination, pageIndex });

  // TanStack returns one table object and changes it in place, so never memoize on it.
  // eslint-disable-next-line react-hooks/incompatible-library
  return useReactTable({
    data,
    columns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowCanExpand: () => expandable,
    enableSortingRemoval: false,
    autoResetExpanded: false,
    autoResetPageIndex: false,
    state: { sorting, expanded, pagination: { ...pagination, pageIndex } },
    onSortingChange: (updater) => {
      setSorting(updater);
      setPagination((previous) => ({ ...previous, pageIndex: 0 }));
    },
    onExpandedChange: (updater) =>
      setExpanded((previous) =>
        keepOneExpanded(previous, typeof updater === "function" ? updater(previous) : updater),
      ),
    onPaginationChange: setPagination,
  });
}

export function keepOneExpanded(previous: ExpandedState, next: ExpandedState): ExpandedState {
  if (next === true || previous === true) return next;
  const added = Object.keys(next).find((id) => next[id] && !previous[id]);
  return added ? { [added]: true } : next;
}

export function clampPageIndex(
  { pageIndex, pageSize }: { pageIndex: number; pageSize: number },
  rowCount: number,
) {
  const lastPage = Math.max(Math.ceil(rowCount / pageSize) - 1, 0);
  return Math.min(pageIndex, lastPage);
}
