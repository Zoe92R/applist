import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CheckboxGroup, type CheckboxOption } from "@/components/ui/Checkbox/Checkbox";

const fields: CheckboxOption[] = [
  { value: "status", label: "Status" },
  { value: "work-mode", label: "Work Mode" },
  { value: "applied-via", label: "Applied via" },
  { value: "next-step", label: "Next step" },
];

const meta = {
  title: "UI/CheckboxGroup",
  component: CheckboxGroup,
  tags: ["autodocs"],
  args: { label: "Fields", options: fields, defaultValue: ["status"] },
  argTypes: {
    label: { control: "text" },
    orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
    options: { control: false },
    value: { control: false },
    onValueChange: { control: false },
  },
} satisfies Meta<typeof CheckboxGroup>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Uncontrolled: the group keeps its own selection. */
export const Default: Story = {};

export const Horizontal: Story = {
  args: { orientation: "horizontal", label: "Work mode", options: [
    { value: "remote", label: "Remote" },
    { value: "hybrid", label: "Hybrid" },
    { value: "onsite", label: "On-site" },
  ], defaultValue: ["remote"] },
};

export const WithError: Story = {
  args: {
    label: "Work mode",
    options: [
      { value: "remote", label: "Remote" },
      { value: "hybrid", label: "Hybrid" },
      { value: "onsite", label: "On-site" },
    ],
    defaultValue: [],
    error: "Pick at least one.",
  },
};

export const AllDisabled: Story = { args: { disabled: true } };

/** Controlled: the parent owns the value and can read it. */
export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<string[]>(["status"]);
    return (
      <div className="flex flex-col gap-4">
        <CheckboxGroup {...args} value={value} onValueChange={setValue} />
        <p className="text-xs text-neutral-500">value: {JSON.stringify(value)}</p>
      </div>
    );
  },
};
