"use client";

import { cn } from "@/components/ui/cn";
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import { Select } from "@/components/ui/Select/Select";
import { Tooltip } from "@/components/ui/Tooltip/Tooltip";

export const pageSizes = [10, 25, 50] as const;
export type PageSize = (typeof pageSizes)[number];

/** Rows per page until the user picks another size: the smallest option. */
export const DEFAULT_PAGE_SIZE: PageSize = pageSizes[0];

const pageSizeOptions = pageSizes.map((size) => ({ value: String(size), label: String(size) }));

const hasPagination =({ pageIndex, rowCount }: { pageIndex: number; rowCount: number }) =>
  pageIndex > 0 || rowCount > pageSizes[0];

export type PaginationProps = {
  pageIndex: number;
  /** Current rows per page; useTable only allows `pageSizes`. */
  pageSize: number;
  rowCount: number;
  onPageChange: (pageIndex: number) => void;
  onPageSizeChange: (pageSize: PageSize) => void;
  className?: string;
};

export function Pagination({
  pageIndex,
  pageSize,
  rowCount,
  onPageChange,
  onPageSizeChange,
  className = "",
}: PaginationProps) {
  if (!hasPagination({ pageIndex, rowCount })) return null;

  const pageCount = Math.ceil(rowCount / pageSize);

  const from = rowCount === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, rowCount);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-end gap-4 text-sm text-neutral-600", className)}
    >
      <div className="flex items-center gap-2">
        <span aria-hidden="true">Rows per page</span>
        <Select
          aria-label="Rows per page"
          className="w-20"
          options={pageSizeOptions}
          value={String(pageSize)}
          onValueChange={(value) => {
            const size = pageSizes.find((option) => String(option) === value);
            if (size) onPageSizeChange(size);
          }}
        />
      </div>

      <span className="tabular-nums" aria-live="polite">
        {from}–{to} of {rowCount}
      </span>

      <div className="flex items-center">
        <Tooltip content="Previous page">
          <Button
            variant="icon"
            className="size-8"
            aria-label="Previous page"
            aria-disabled={pageIndex <= 0}
            onClick={() => onPageChange(pageIndex - 1)}
          >
            <Icon name="chevron-left" className="text-current" />
          </Button>
        </Tooltip>
        <Tooltip content="Next page">
          <Button
            variant="icon"
            className="size-8"
            aria-label="Next page"
            aria-disabled={pageIndex >= pageCount - 1}
            onClick={() => onPageChange(pageIndex + 1)}
          >
            <Icon name="chevron-right" className="text-current" />
          </Button>
        </Tooltip>
      </div>
    </nav>
  );
}
