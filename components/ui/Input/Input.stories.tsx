import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "@/components/ui/Input/Input";

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: { label: "Interviewer name", placeholder: "e.g. Dana Levi" },
  argTypes: {
    label: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Optional: Story = { args: { optional: true } };

export const WithValue: Story = { args: { defaultValue: "Dana Levi" } };

export const WithError: Story = {
  args: { label: "Company", placeholder: "e.g. Acme", error: "Please enter a company." },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "Dana Levi" } };

/** No visible label: give it an aria-label. */
export const NoLabel: Story = {
  args: { "label": undefined, "aria-label": "Search applications", "placeholder": "Search" },
};
