import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Spinner, SpinnerSize } from "@/components/ui/Spinner/Spinner";

const meta = {
  title: "UI/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  args: { size: SpinnerSize.Small },
  argTypes: {
    size: { control: "inline-radio", options: Object.values(SpinnerSize) },
    label: { control: "text" },
  },
} satisfies Meta<typeof Spinner>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Small: Story = {};

export const Large: Story = { args: { size: SpinnerSize.Large } };

/** Inline save status. */
export const WithLabel: Story = { args: { label: "Saving…" } };

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner size={SpinnerSize.Small} />
      <Spinner size={SpinnerSize.Large} />
      <Spinner label="Saving…" />
    </div>
  ),
};
