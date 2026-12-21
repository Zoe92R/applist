"use client";

import { createContext, use, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";
import { TagList } from "@/components/ui/Tag/Tag";
import { Tooltip } from "@/components/ui/Tooltip/Tooltip";
import { formatDate } from "@/lib/dates";

export const TableContext = createContext({ idPrefix: "table", expandable: true });

export const detailRowId = (idPrefix: string, rowId: string) => `${idPrefix}-detail-${rowId}`;

export const cellText = (inactive: boolean, color: string) =>
  inactive ? "text-neutral-500" : color;

export function CellContent({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("flex h-full min-w-0 items-center", className)}>{children}</div>;
}

export function TruncatedText({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <Tooltip
      content={children}
      open={open}
      onOpenChange={(next) => {
        const element = ref.current;
        setOpen(next && !!element && element.scrollWidth > element.clientWidth);
      }}
    >
      <span ref={ref} className={cn("block truncate", className)}>
        {children}
      </span>
    </Tooltip>
  );
}

export function ExpandableCell({
  title,
  subtitle,
  rowId,
  expanded,
  onToggle,
  trailing,
  inactive = false,
}: {
  title: string;
  subtitle?: string;
  rowId: string;
  expanded: boolean;
  onToggle: () => void;
  trailing?: ReactNode;
  inactive?: boolean;
}) {
  const { idPrefix, expandable } = use(TableContext);

  const text = (
    <span className="min-w-0 flex-1">
      <TruncatedText className={cn("text-sm font-medium", cellText(inactive, "text-neutral-900"))}>
        {title}
      </TruncatedText>
      {subtitle && (
        <TruncatedText className={cn("text-sm", cellText(inactive, "text-neutral-600"))}>
          {subtitle}
        </TruncatedText>
      )}
    </span>
  );

  return (
    <div className="flex h-full min-w-0 items-center gap-1">
      {expandable ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={expanded ? detailRowId(idPrefix, rowId) : undefined}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        >
          <Icon name={expanded ? "chevron-up" : "chevron-down"} className="text-neutral-500" />
          {text}
        </button>
      ) : (
        text
      )}
      {trailing}
    </div>
  );
}

export function TextCell({ value, inactive = false }: { value?: string; inactive?: boolean }) {
  if (!value) return <EmptyCell />;
  return (
    <CellContent>
      <TruncatedText className={cn("text-sm", cellText(inactive, "text-neutral-600"))}>
        {value}
      </TruncatedText>
    </CellContent>
  );
}

export function TagsCell({
  tags,
  max,
  inactive,
}: {
  tags: string[];
  max?: number;
  inactive?: boolean;
}) {
  if (tags.length === 0) return <EmptyCell />;
  return (
    <CellContent>
      <TagList tags={tags} max={max} dimmed={inactive} />
    </CellContent>
  );
}

export function LinkCell({
  href,
  label = "View",
  inactive,
}: {
  href?: string;
  label?: string;
  inactive?: boolean;
}) {
  if (!href) return <EmptyCell />;
  return (
    <CellContent>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1 rounded-sm text-sm font-medium outline-primary-600 transition-colors duration-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
          inactive
            ? "text-neutral-500 hover:text-neutral-700"
            : "text-primary-600 hover:text-primary-700",
        )}
      >
        {label}
        <Icon name="external-link" size="sm" className="text-current" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </CellContent>
  );
}

export function EmptyValue() {
  return (
    <>
      <span aria-hidden="true">—</span>
      <span className="sr-only">Empty</span>
    </>
  );
}

export function EmptyCell() {
  return (
    <CellContent className="justify-center">
      <span className="text-sm text-neutral-500">
        <EmptyValue />
      </span>
    </CellContent>
  );
}

export function DateCell({
  date,
  today,
  inactive = false,
}: {
  date?: string;
  today?: Date;
  inactive?: boolean;
}) {
  if (!date) return <EmptyCell />;
  return (
    <CellContent>
      <span className={cn("truncate text-sm tabular-nums", cellText(inactive, "text-neutral-600"))}>
        {formatDate(date, today)}
      </span>
    </CellContent>
  );
}
