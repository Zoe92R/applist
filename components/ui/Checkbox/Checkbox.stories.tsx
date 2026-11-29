import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "@/components/ui/Checkbox/Checkbox";

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { checked: false, label: "Work Mode" },
  argTypes: {
    label: { control: "text" },
    onCheckedChange: { control: false },
  },
} satisfies Meta<typeof Checkbox>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Click it: the story keeps the state. */
export const Default: Story = {
  render: function Render(args) {
    const [checked, setChecked] = useState(args.checked);
    return <Checkbox {...args} checked={checked} onCheckedChange={setChecked} />;
  },
};

export const Checked: Story = { args: { checked: true, label: "Status" } };

export const DisabledChecked: Story = {
  args: { checked: true, disabled: true, label: "Unavailable" },
};

export const DisabledUnchecked: Story = {
  args: { checked: false, disabled: true, label: "Unavailable" },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Checkbox checked label="Checked" />
      <Checkbox checked={false} label="Unchecked" />
      <Checkbox checked disabled label="Disabled, checked" />
      <Checkbox checked={false} disabled label="Disabled" />
    </div>
  ),
};
