import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fireEvent, fn, userEvent, within } from "storybook/test";
import {
  ApplicationsTable,
  useApplicationsTable,
} from "@/components/applications/ApplicationsTable/ApplicationsTable";
import { manyApplications, mockApplications } from "@/lib/mockApplications";
import type { Application } from "@/lib/applications";
import type { PageSize } from "@/components/ui/Pagination/Pagination";

type Props = {
  applications: Application[];
  loading?: boolean;
  loadFailed?: boolean;
  initialPageSize?: PageSize;
  onRetry: () => void;
  onNewApplication: () => void;
};

function TableStory({
  applications,
  loading,
  loadFailed,
  initialPageSize,
  onRetry,
  onNewApplication,
}: Props) {
  // Status changes update the data, as the real page would.
  const [data, setData] = useState(applications);
  const table = useApplicationsTable({ data, initialPageSize });
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-8 pt-8">
      <ApplicationsTable
        table={table}
        loading={loading}
        loadFailed={loadFailed}
        onRetry={onRetry}
        onStatusChange={(id, status) =>
          setData((rows) => rows.map((row) => (row.id === id ? { ...row, status } : row)))
        }
        onEditSteps={() => {}}
        onNewApplication={onNewApplication}
      />
    </div>
  );
}

const meta = {
  title: "Applications/ApplicationsTable",
  component: TableStory,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "640px" } } },
  args: { applications: mockApplications, onRetry: fn(), onNewApplication: fn() },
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

/** Two rows: the pagination stays at the bottom of the screen. */
export const FewRows: Story = {
  args: { applications: mockApplications.slice(0, 2) },
  play: async ({ canvasElement }) => {
    const pagination = within(canvasElement).getByRole("navigation", { name: "Pagination" });
    await expect(pagination).toHaveTextContent("1–2 of 2");
    await expect(Math.round(pagination.getBoundingClientRect().bottom)).toBe(window.innerHeight);
  },
};

/** Placeholder rows matching the real layout, with `aria-busy` on the table. */
export const Loading: Story = { args: { loading: true } };

/** No applications: the card is replaced by the empty state. */
export const Empty: Story = {
  args: { applications: [] },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("table")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "New application" }));
    await expect(args.onNewApplication).toHaveBeenCalledOnce();
  },
};

/** The load failed: an Alert with "Try again", never the empty state. */
export const LoadFailed: Story = {
  args: { applications: [], loadFailed: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent("We couldn't load your applications.");
    await expect(canvas.queryByText("Nothing here yet")).not.toBeInTheDocument();
    // fireEvent doesn't move focus, so the story doesn't open with a focus ring.
    await fireEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
  },
};

/** Every optional value missing: an em dash in each cell, and in About and Applied via. */
export const MissingValues: Story = {
  args: {
    applications: [
      {
        ...mockApplications[0],
        workMode: undefined,
        techStack: [],
        nextStep: undefined,
        postingUrl: undefined,
        about: undefined,
        appliedVia: undefined,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const headers = canvas.getAllByRole("columnheader");
    // rows[0] is the header row.
    const cells = within(canvas.getAllByRole("row")[1]).getAllByRole("cell");
    for (const column of ["Work mode", "Tech stack", "Next step", "Posting"]) {
      const index = headers.findIndex((header) => header.textContent?.includes(column));
      await expect(cells[index]).toHaveTextContent("—");
    }
    await userEvent.click(canvas.getByRole("button", { name: /Acme Corp/, expanded: false }));
    await expect(canvas.getByText("About").parentElement).toHaveTextContent("—");
    await expect(canvas.getByText("Applied via").parentElement).toHaveTextContent("—");
  },
};

/** No process steps: the open row shows an em dash, like any other empty value. */
export const EmptyProcess: Story = {
  args: { applications: [{ ...mockApplications[0], process: [] }] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Acme Corp/, expanded: false }));
    await expect(canvas.getByText("Process").parentElement).toHaveTextContent("—");
  },
};
