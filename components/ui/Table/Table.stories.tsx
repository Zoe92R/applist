import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { createColumnHelper } from "@tanstack/react-table";
import { Table, TableDetail, TableDetailSection } from "@/components/ui/Table/Table";
import { DateCell, ExpandableCell, TagsCell, TextCell } from "@/components/ui/Table/TableCell";
import { useTable } from "@/components/ui/Table/useTable";

// A generic example with its own data, to show the Table isn't tied to applications.
// See Applications/ApplicationsTable for the real thing.

type Contact = {
  id: string;
  name: string;
  title: string;
  company?: string;
  topics: string[];
  lastContact?: string;
  notes: string;
};

const names = ["Dana Levi", "Omer Katz", "Noa Ben-David", "Yossi Cohen", "Maya Friedman"];
const companies = ["Acme Corp", "Northwind", undefined, "Globex", "Initech"];

function contacts(count: number): Contact[] {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    name: names[i % names.length],
    title: i % 2 ? "Engineering manager" : "Recruiter",
    company: companies[i % companies.length],
    topics: i % 3 ? ["Frontend", "Hiring"] : [],
    lastContact: i % 4 ? `2026-${String((i % 9) + 1).padStart(2, "0")}-1${i % 9}` : undefined,
    notes: "Met at a meetup. Prefers email over LinkedIn.",
  }));
}

const column = createColumnHelper<Contact>();

const columns = [
  column.accessor("name", {
    header: "Name",
    size: 240,
    enableSorting: false,
    meta: { skeleton: "w-32" },
    cell: ({ row }) => (
      <ExpandableCell
        title={row.original.name}
        subtitle={row.original.title}
        rowId={row.id}
        expanded={row.getIsExpanded()}
        onToggle={() => row.toggleExpanded()}
      />
    ),
  }),
  column.accessor("company", {
    header: "Company",
    size: 160,
    enableSorting: false,
    cell: ({ row }) => <TextCell value={row.original.company} />,
  }),
  column.accessor("topics", {
    header: "Topics",
    size: 200,
    enableSorting: false,
    meta: { skeleton: "w-28" },
    cell: ({ row }) => <TagsCell tags={row.original.topics} />,
  }),
  column.accessor("lastContact", {
    header: "Last contact",
    sortUndefined: "last",
    meta: { fill: true }, // takes the remaining width
    cell: ({ row }) => <DateCell date={row.original.lastContact} />,
  }),
];

type Props = { data: Contact[]; loading?: boolean };

function TableStory({ data, loading }: Props) {
  const table = useTable({
    data,
    columns,
    getRowId: (row) => row.id,
    initialSorting: [{ id: "lastContact", desc: true }],
    expandable: true,
  });
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-8 pt-8">
      <Table
        table={table}
        loading={loading}
        loadingLabel="Loading contacts…"
        emptyState={<p className="text-sm text-neutral-600">No contacts yet</p>}
        renderExpanded={(row) => (
          <TableDetail>
            <TableDetailSection label="Notes">
              <p className="text-sm text-neutral-600">{row.original.notes}</p>
            </TableDetailSection>
          </TableDetail>
        )}
      />
    </div>
  );
}

const meta = {
  title: "UI/Table",
  component: TableStory,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "640px" } } },
  args: { data: contacts(14) },
} satisfies Meta<typeof TableStory>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Columns get their `size`; the one with `meta.fill` takes the rest. One row opens at a time. */
export const Default: Story = {};

export const Loading: Story = { args: { loading: true } };

export const Empty: Story = { args: { data: [] } };
