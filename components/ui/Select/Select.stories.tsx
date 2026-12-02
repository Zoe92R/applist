import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Select, type SelectOption } from "@/components/ui/Select/Select";

const statuses: SelectOption[] = [
  { value: "applied", label: "Applied" },
  { value: "interviewing", label: "Interviewing" },
  { value: "offer", label: "Offer" },
  { value: "rejected", label: "Rejected" },
  { value: "withdrawn", label: "Withdrawn" },
];

const sources: SelectOption[] = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "referral", label: "Referral" },
  { value: "company-site", label: "Company site" },
  { value: "other", label: "Other" },
];

const meta = {
  title: "UI/Select",
  component: Select,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="min-h-80 w-72">
        <Story />
      </div>
    ),
  ],
  args: { label: "Status", options: statuses },
  argTypes: {
    label: { control: "text" },
    options: { control: false },
    value: { control: false },
    defaultValue: { control: false },
    onValueChange: { control: false },
    trigger: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { defaultValue: "interviewing" },
};

export const Optional: Story = {
  args: { label: "Applied via", options: sources, optional: true },
};

export const WithError: Story = {
  args: { error: "Please choose a status." },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "applied" },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [status, setStatus] = useState("applied");
    return (
      <div className="space-y-3">
        <Select {...args} value={status} onValueChange={setStatus} />
        <p className="text-sm text-neutral-500">{status}</p>
      </div>
    );
  },
};

export const CustomTrigger: Story = {
  args: { label: undefined, menuLabel: "Status" },
  render: function Render(args) {
    const [status, setStatus] = useState("interviewing");
    const current = statuses.find((option) => option.value === status);
    return (
      <Select
        {...args}
        value={status}
        onValueChange={setStatus}
        trigger={
          <Button variant="secondary">
            {current?.label}
          </Button>
        }
      />
    );
  },
};

export const WithDots: Story = {
  args: {
    label: undefined,
    menuLabel: "Status",
    options: [
      { value: "applied", label: "Applied", dot: "bg-neutral-600" },
      { value: "interviewing", label: "Interviewing", dot: "bg-info-800" },
      { value: "offer", label: "Offer", dot: "bg-success-700" },
      { value: "rejected", label: "Rejected", dot: "bg-accent-700" },
      { value: "withdrawn", label: "Withdrawn", dot: "bg-neutral-500" },
    ],
  },
  render: CustomTrigger.render,
};
