import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NextStepCell } from "@/components/applications/ApplicationsTable/NextStepCell";

// Shown in a `h-16 px-2` table cell, 240px wide, like the other cells.
function InCell({ children }: { children: ReactNode }) {
  return <div className="h-16 w-60 rounded-lg px-2 ring-1 ring-neutral-900/5">{children}</div>;
}

const today = new Date(2026, 9, 25);

const meta = {
  title: "Applications/NextStepCell",
  component: NextStepCell,
  tags: ["autodocs"],
  args: { today },
  decorators: [
    (Story) => (
      <InCell>
        <Story />
      </InCell>
    ),
  ],
} satisfies Meta<typeof NextStepCell>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Upcoming: Story = {
  args: { step: { name: "Tech interview", date: "2026-10-30", interviewer: "Dana Levi" } },
};

export const Today: Story = {
  args: { step: { name: "HR screen", date: "2026-10-25" } },
};

export const Overdue: Story = {
  args: { step: { name: "Home task", date: "2026-10-02" } },
};

/** No scheduled step: the em dash. */
export const NoStep: Story = {};

/** A Rejected or Withdrawn application with no step. */
export const InactiveNoStep: Story = { args: { inactive: true } };

/** A Rejected or Withdrawn application with a step: dimmed, no Today/Overdue emphasis. */
export const InactiveWithStep: Story = {
  args: { inactive: true, step: { name: "Home task", date: "2026-10-02" } },
};
