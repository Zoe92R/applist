import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { DatePicker } from "@/components/ui/DatePicker/DatePicker";

const meta = {
  title: "UI/DatePicker",
  component: DatePicker,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="min-h-96 w-72">
        <Story />
      </div>
    ),
  ],
  args: { label: "Date" },
  argTypes: {
    label: { control: "text" },
    value: { control: false },
    defaultValue: { control: false },
    disabledDays: { control: false },
    onValueChange: { control: false },
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { defaultValue: new Date(2026, 9, 19) },
};

export const Optional: Story = {
  args: { label: "Follow-up date", optional: true },
};

export const WithError: Story = {
  args: { error: "Please choose a date." },
};

export const NoFutureDates: Story = {
  name: "No future dates",
  args: { label: "Applied on", disabledDays: { after: new Date() } },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: new Date(2026, 9, 19) },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [date, setDate] = useState(new Date(2026, 9, 19));
    return (
      <div className="space-y-3">
        <DatePicker {...args} value={date} onValueChange={setDate} />
        <p className="text-sm text-neutral-500">{date.toDateString()}</p>
      </div>
    );
  },
};
