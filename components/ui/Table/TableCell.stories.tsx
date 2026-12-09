import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  CellContent,
  DateCell,
  EmptyCell,
  ExpandableCell,
  LinkCell,
  TagsCell,
  TextCell,
} from "@/components/ui/Table/TableCell";

// Cells sit in a `h-16 px-2` table cell, so every story is shown in one, 240px wide.
function InCell({ children, width = 240 }: { children: ReactNode; width?: number }) {
  return (
    <div style={{ width }} className="h-16 rounded-lg px-2 ring-1 ring-neutral-900/5">
      {children}
    </div>
  );
}

const meta = {
  title: "UI/TableCell",
  component: CellContent,
  tags: ["autodocs"],
  args: { children: null },
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof CellContent>;
export default meta;

type Story = StoryObj<typeof meta>;

const noop = () => {};

/** Title over subtitle. The chevron button opens the row's detail. */
export const Expandable: Story = {
  render: () => (
    <InCell>
      <ExpandableCell
        title="Acme Corp"
        subtitle="Senior Frontend Engineer"
        rowId="1"
        expanded={false}
        onToggle={noop}
      />
    </InCell>
  ),
};

export const ExpandableOpen: Story = {
  render: () => (
    <InCell>
      <ExpandableCell
        title="Acme Corp"
        subtitle="Senior Frontend Engineer"
        rowId="1"
        expanded
        onToggle={noop}
      />
    </InCell>
  ),
};

/** Long values truncate with an ellipsis. The full value shows on hover, only when cut off. */
export const ExpandableTruncated: Story = {
  render: () => (
    <InCell width={200}>
      <ExpandableCell
        title="International Business Machines Corporation"
        subtitle="Principal Staff Frontend Platform Engineer"
        rowId="1"
        expanded={false}
        onToggle={noop}
      />
    </InCell>
  ),
};

export const Text: Story = {
  render: () => (
    <InCell>
      <TextCell value="Remote" />
    </InCell>
  ),
};

export const Tags: Story = {
  render: () => (
    <InCell>
      <TagsCell tags={["React", "TypeScript", "Node.js", "PostgreSQL"]} />
    </InCell>
  ),
};

export const Link: Story = {
  render: () => (
    <InCell width={88}>
      <LinkCell href="https://example.com" />
    </InCell>
  ),
};

export const DateValue: Story = {
  render: () => (
    <InCell>
      <DateCell date="2026-10-04" today={new Date(2026, 9, 25)} />
    </InCell>
  ),
};

/** A date outside the current year includes the year. */
export const DateOtherYear: Story = {
  render: () => (
    <InCell>
      <DateCell date="2025-10-04" today={new Date(2026, 9, 25)} />
    </InCell>
  ),
};

/** An empty value is an em dash, never a blank cell. */
export const Empty: Story = {
  render: () => (
    <InCell>
      <EmptyCell />
    </InCell>
  ),
};

/** Inactive rows dim their text to neutral-500, which still reaches 4.8:1. */
export const Inactive: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <InCell>
        <TextCell value="Remote" inactive />
      </InCell>
      <InCell>
        <TagsCell tags={["Vue", "TypeScript"]} inactive />
      </InCell>
    </div>
  ),
};
