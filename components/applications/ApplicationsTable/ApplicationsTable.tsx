"use client";

import { createContext, use } from "react";
import { createColumnHelper, type Table as TanStackTable } from "@tanstack/react-table";
import { Alert } from "@/components/ui/Alert/Alert";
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
import {
  ApplicationsEmptyState,
  EmptyReason,
} from "@/components/applications/ApplicationsEmptyState/ApplicationsEmptyState";
import { NextStepCell } from "@/components/applications/ApplicationsTable/NextStepCell";
import { StatusBadge } from "@/components/applications/StatusBadge/StatusBadge";
import { isInactive, type Application, type ApplicationStatus } from "@/lib/applications";

type StatusChangeHandler = (id: string, status: ApplicationStatus) => void;

const StatusChangeContext = createContext<StatusChangeHandler | undefined>(undefined);

function StatusCell({ application }: { application: Application }) {
  const onStatusChange = use(StatusChangeContext);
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

export const applicationColumns = [
  columnHelper.accessor("company", {
    id: "company",
    header: "Company / role",
    size: 240,
    enableHiding: false,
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
      />
    ),
  }),
  columnHelper.accessor("workMode", {
    id: "workMode",
    header: "Work mode",
    size: 120,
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
  columnHelper.accessor((row) => (isInactive(row.status) ? undefined : row.nextStep?.date), {
    id: "nextStep",
    header: "Next step",
    enableSorting: true,
    sortUndefined: "last",
    meta: { skeleton: "w-28", fill: true },
    cell: ({ row }) => (
      <NextStepCell step={row.original.nextStep} inactive={isInactive(row.original.status)} />
    ),
  }),
  columnHelper.accessor("postingUrl", {
    id: "posting",
    header: "Posting",
    size: 88,
    enableHiding: false,
    enableSorting: false,
    meta: { skeleton: "w-10" },
    cell: ({ row }) => (
      <LinkCell href={row.original.postingUrl} inactive={isInactive(row.original.status)} />
    ),
  }),
];

export type UseApplicationsTableOptions = {
  data: Application[];
  initialPageSize?: PageSize;
};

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
  loading?: boolean;
  loadFailed?: boolean;
  onRetry: () => void;
  onNewApplication: () => void;
  onStatusChange?: StatusChangeHandler;
  onEditSteps?: (application: Application) => void;
};

export function ApplicationsTable({
  table,
  loading = false,
  loadFailed = false,
  onRetry,
  onNewApplication,
  onStatusChange,
  onEditSteps,
}: ApplicationsTableProps) {
  if (loadFailed && !loading) {
    return (
      <Alert
        title="We couldn't load your applications."
        action={{ label: "Try again", onClick: onRetry }}
      >
        Check your connection, then try again.
      </Alert>
    );
  }

  return (
    <StatusChangeContext value={onStatusChange}>
      <Table
        table={table}
        loading={loading}
        loadingLabel="Loading applications…"
        emptyState={
          <ApplicationsEmptyState
            reason={EmptyReason.NoApplications}
            onAction={onNewApplication}
          />
        }
        renderExpanded={(row) => (
          <ApplicationRowDetail application={row.original} onEditSteps={onEditSteps} />
        )}
      />
    </StatusChangeContext>
  );
}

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
          {application.process.length > 0 ? (
            <ProcessList steps={application.process} />
          ) : (
            <p className="text-sm text-neutral-600">
              <EmptyValue />
            </p>
          )}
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
