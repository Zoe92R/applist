"use client";

import { cn } from "@/components/ui/cn";
import { CellContent, cellText, EmptyCell, TruncatedText } from "@/components/ui/Table/TableCell";
import type { ScheduledStep } from "@/lib/applications";
import { DateEmphasis, dateEmphasis, formatDate } from "@/lib/dates";

/**
 * The Next Step cell: step type over "date · interviewer". Today shows as "Today" and a
 * past date as "Overdue · Oct 2" (a scheduled step is never complete, so it is overdue).
 * Inactive rows drop the Today/Overdue color: the step no longer needs attention.
 * Read-only for now: it has none of the NextStep component's actions.
 * TODO: replace with NextStep (mark complete, "Schedule next step", "All steps complete").
 */
export function NextStepCell({
  step,
  today,
  inactive = false,
}: {
  step?: ScheduledStep;
  today?: Date;
  inactive?: boolean;
}) {
  if (!step) {
    // A closed application with no step says so; an active one will offer
    // "Schedule next step" once NextStep exists.
    if (!inactive) return <EmptyCell />;
    return (
      <CellContent>
        <span className="truncate text-xs text-neutral-500">No step scheduled</span>
      </CellContent>
    );
  }

  const emphasis = dateEmphasis(step.date, today);
  const date = formatDate(step.date, today);
  const dateText =
    emphasis === DateEmphasis.Today
      ? "Today"
      : emphasis === DateEmphasis.Overdue
        ? `Overdue · ${date}`
        : date;

  return (
    <CellContent>
      <span className="min-w-0">
        <TruncatedText className={cn("text-sm font-medium", cellText(inactive, "text-neutral-900"))}>
          {step.name}
        </TruncatedText>
        <span
          className={cn("block truncate text-xs tabular-nums", cellText(inactive, "text-neutral-600"))}
        >
          <span
            className={cn(
              // Weight and dark text, not indigo: primary-600 is only for things you can act on.
              !inactive && emphasis === DateEmphasis.Today && "font-medium text-neutral-900",
              !inactive && emphasis === DateEmphasis.Overdue && "font-medium text-danger-700",
            )}
          >
            {dateText}
          </span>
          {step.interviewer && ` · ${step.interviewer}`}
        </span>
      </span>
    </CellContent>
  );
}
