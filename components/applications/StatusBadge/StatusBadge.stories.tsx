import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StatusBadge, StatusIndicator } from "@/components/applications/StatusBadge/StatusBadge";
import { ApplicationStatus } from "@/lib/applications";

const meta = {
  title: "Applications/StatusBadge",
  component: StatusBadge,
  tags: ["autodocs"],
  args: { status: ApplicationStatus.Interviewing, company: "Acme" },
  argTypes: {
    status: { control: "select", options: Object.values(ApplicationStatus) },
    onStatusChange: { control: false },
  },
} satisfies Meta<typeof StatusBadge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [status, setStatus] = useState<ApplicationStatus>(args.status);
    return <StatusBadge {...args} status={status} onStatusChange={setStatus} />;
  },
};

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {Object.values(ApplicationStatus).map((status) => (
        <StatusBadge key={status} status={status} company="Acme" onStatusChange={() => {}} />
      ))}
    </div>
  ),
};

/** Without onStatusChange the badge is read-only: no chevron, no menu. */
export const ReadOnly: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {Object.values(ApplicationStatus).map((status) => (
        <StatusBadge key={status} status={status} company="Acme" />
      ))}
    </div>
  ),
};

/** Read-only: a dot and a label, for menus, filters and summaries. */
export const Indicator: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {Object.values(ApplicationStatus).map((status) => (
        <StatusIndicator key={status} status={status} />
      ))}
    </div>
  ),
};
