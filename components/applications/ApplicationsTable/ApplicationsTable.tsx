"use client";

import { createContext, use } from "react";
import type { ReactNode } from "react";
import { createColumnHelper, type Table as TanStackTable } from "@tanstack/react-table";
import { Button } from "@/components/ui/Button/Button";
import type { PageSize } from "@/components/ui/Pagination/Pagination";
import { ProcessList } from "@/components/ui/ProcessList/ProcessList";
import { Table, TableDetail, TableDetailSection } from "@/components/ui/Table/Table";
import {
  CellContent,
  EmptyValue,
  ExpandableCell,
  LinkCell,
  TagsCell,
  TextCell,
} from "@/components/ui/Table/TableCell";
import { useTable } from "@/components/ui/Table/useTable";
import { NextStepCell } from "@/components/applications/ApplicationsTable/NextStepCell";
import { StatusBadge } from "@/components/applications/StatusBadge/StatusBadge";
import { isInactive, type Application, type ApplicationStatus } from "@/lib/applications";

// The desktop applications list: the generic Table with the application columns and
// detail row. One table instance feeds the Table, the Fields menu, Pagination and (below
// `md`) the MobileCards, so they all stay in step.

type StatusChangeHandler = (id: string, status: ApplicationStatus) => void;

/**
 * The page's onStatusChange, for the status cells. Through context rather than a column
 * argument, so the columns stay a constant and an inline callback doesn't rebuild them.
 * Missing in a read-only table.
 */
const StatusChangeContext = createContext<StatusChangeHandler | undefined>(undefined);

function StatusCell({ application }: { application: Application }) {
  const onStatusChange = use(StatusChangeContext);
  // The StatusBadge stays at full strength on inactive rows, so no dimming.
  return (
    <CellContent>
      <StatusBadge
        status={application.status}
        company={application.company}
        onStatusChange={onStatusChange && ((status) => onStatusChange(application.id, status))}
      />
    </CellContent>
  );
}

const columnHelper = createColumnHelper<Application>();

/** The application columns. Next step has `meta.fill`, so it takes the remaining width. */
export const applicationColumns = [
  columnHelper.accessor("company", {
    id: "company",
    header: "Company / role",
    size: 240,
    enableHiding: false, // always visible
    enableSorting: false,
    meta: { skeleton: "w-32" },
    cell: ({ row }) => (
      <ExpandableCell
        title={row.original.company}
        subtitle={row.original.role}
        rowId={row.id}
        expanded={row.getIsExpanded()}
        onToggle={() => row.toggleExpanded()}
        inactive={isInactive(row.original.status)}
        // TODO: trailing={<Star ... />} once the Star component exists.
      />
    ),
  }),
  columnHelper.accessor("workMode", {
    id: "workMode",
    header: "Work mode",
    size: 120, // not in the spec, which only sizes the columns below
    enableSorting: false,
    meta: { skeleton: "w-16" },
    cell: ({ row }) => (
      <TextCell value={row.original.workMode} inactive={isInactive(row.original.status)} />
    ),
  }),
  columnHelper.accessor("status", {
    id: "status",
    header: "Status",
    size: 140,
    enableSorting: false,
    meta: { skeleton: "w-20" },
    cell: ({ row }) => <StatusCell application={row.original} />,
  }),
  columnHelper.accessor("techStack", {
    id: "techStack",
    header: "Tech stack",
    size: 200,
    enableSorting: false,
    meta: { skeleton: "w-28" },
    cell: ({ row }) => (
      <TagsCell tags={row.original.techStack} inactive={isInactive(row.original.status)} />
    ),
  }),
  // Inactive rows sort as if they had no step: a rejected application's old date isn't
  // overdue work, so it must not rise above the steps that need attention.
  columnHelper.accessor((row) => (isInactive(row.status) ? undefined : row.nextStep?.date), {
    id: "nextStep",
    header: "Next step",
    enableSorting: true,
    // Rows without a step sink to the bottom whichever way it's sorted. Dates are ISO, so
    // the default sort is chronological, and overdue steps (the oldest) come first.
    sortUndefined: "last",
    meta: { skeleton: "w-28", fill: true }, // takes the remaining width
    cell: ({ row }) => (
      <NextStepCell step={row.original.nextStep} inactive={isInactive(row.original.status)} />
    ),
  }),
  columnHelper.accessor("postingUrl", {
    id: "posting",
    header: "Posting",
    size: 88,
    enableHiding: false, // always visible
    enableSorting: false,
    meta: { skeleton: "w-10" },
    cell: ({ row }) => (
      <LinkCell href={row.original.postingUrl} inactive={isInactive(row.original.status)} />
    ),
  }),
];

export type UseApplicationsTableOptions = {
  data: Application[];
  /** Rows per page at first. Defaults to DEFAULT_PAGE_SIZE; the user changes it in Pagination. */
  initialPageSize?: PageSize;
};

/** The applications table instance, sorted by next step, soonest first. */
export function useApplicationsTable({ data, initialPageSize }: UseApplicationsTableOptions) {
  return useTable({
    data,
    columns: applicationColumns,
    getRowId: (row) => row.id,
    initialSorting: [{ id: "nextStep", desc: false }],
    expandable: true,
    initialPageSize,
  });
}

export type ApplicationsTableProps = {
  table: TanStackTable<Application>;
  /** First load: placeholder rows instead of data. */
  loading?: boolean;
  /** Shown instead of the card when there are no applications. TODO: pass the EmptyState. */
  emptyState?: ReactNode;
  /** Called when a status is picked in a row's StatusBadge menu. */
  onStatusChange?: StatusChangeHandler;
  /** Shows an "Edit steps" button in the expanded row. TODO: opens the ProcessEditor. */
  onEditSteps?: (application: Application) => void;
};

export function ApplicationsTable({
  table,
  loading,
  emptyState,
  onStatusChange,
  onEditSteps,
}: ApplicationsTableProps) {
  return (
    <StatusChangeContext value={onStatusChange}>
      <Table
        table={table}
        loading={loading}
        loadingLabel="Loading applications…"
        emptyState={emptyState}
        renderExpanded={(row) => (
          <ApplicationRowDetail application={row.original} onEditSteps={onEditSteps} />
        )}
      />
    </StatusChangeContext>
  );
}

/** An open row's detail: About, Applied via and the process. */
function ApplicationRowDetail({
  application,
  onEditSteps,
}: {
  application: Application;
  onEditSteps?: (application: Application) => void;
}) {
  return (
    <TableDetail>
      <div className="flex gap-12">
        <TableDetailSection label="About">
          <p className="max-w-prose text-sm text-neutral-600">{application.about || <EmptyValue />}</p>
        </TableDetailSection>
        <TableDetailSection label="Applied via">
          <p className="text-sm text-neutral-600">{application.appliedVia || <EmptyValue />}</p>
        </TableDetailSection>
        <TableDetailSection label="Process">
          <ProcessList steps={application.process} />
          {onEditSteps && (
            <Button
              variant="tertiary"
              size="small"
              className="mt-1"
              onClick={() => onEditSteps(application)}
            >
              Edit steps
            </Button>
          )}
        </TableDetailSection>
      </div>
    </TableDetail>
  );
}
