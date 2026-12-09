import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ApplicationsTable,
  useApplicationsTable,
} from "@/components/applications/ApplicationsTable/ApplicationsTable";
import { manyApplications, mockApplications } from "@/lib/mockApplications";
import type { Application } from "@/lib/applications";
import type { PageSize } from "@/components/ui/Pagination/Pagination";

type Props = { applications: Application[]; loading?: boolean; initialPageSize?: PageSize };

function TableStory({ applications, loading, initialPageSize }: Props) {
  // Status changes update the data, as the real page would.
  const [data, setData] = useState(applications);
  const table = useApplicationsTable({ data, initialPageSize });
  return (
    <div className="mx-auto w-full max-w-7xl p-8">
      <ApplicationsTable
        table={table}
        loading={loading}
        onStatusChange={(id, status) =>
          setData((rows) => rows.map((row) => (row.id === id ? { ...row, status } : row)))
        }
        onEditSteps={() => {}}
        emptyState={<p className="text-sm text-neutral-600">Nothing here yet</p>}
      />
    </div>
  );
}

const meta = {
  title: "Applications/ApplicationsTable",
  component: TableStory,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { applications: mockApplications },
} satisfies Meta<typeof TableStory>;
export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Next step is the only sortable column, soonest first: overdue on top, rows without a step
 * at the bottom. Click a company to open its row (one at a time) and a status to change it.
 */
export const Default: Story = {};

/** 24 rows at 10 per page, to try paging and the page-size select. */
export const Paginated: Story = { args: { applications: manyApplications(24) } };

/** Placeholder rows matching the real layout, with `aria-busy` on the table. */
export const Loading: Story = { args: { loading: true } };

/** No applications: the card is replaced by the empty state. */
export const Empty: Story = { args: { applications: [] } };
