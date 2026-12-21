import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fireEvent, fn, within } from "storybook/test";
import { Star } from "@/components/ui/Star/Star";

const meta = {
  title: "UI/Star",
  component: Star,
  tags: ["autodocs"],
  args: { starred: false, label: "Favorite Acme", onStarredChange: fn() },
  argTypes: {
    label: { control: "text" },
    onStarredChange: { control: false },
  },
} satisfies Meta<typeof Star>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Click it: the story keeps the state. */
export const Default: Story = {
  render: function Render(args) {
    const [starred, setStarred] = useState(args.starred);
    return (
      <Star
        {...args}
        starred={starred}
        onStarredChange={(next) => {
          setStarred(next);
          args.onStarredChange(next);
        }}
      />
    );
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const star = canvas.getByRole("button", { name: "Favorite Acme" });
    await expect(star).toHaveAttribute("aria-pressed", "false");
    // fireEvent doesn't move focus, so the story doesn't open with a focus ring.
    await fireEvent.click(star);
    await expect(star).toHaveAttribute("aria-pressed", "true");
    await expect(args.onStarredChange).toHaveBeenCalledWith(true);
  },
};

export const Starred: Story = { args: { starred: true } };

/** Next to a company name, as in the table cell and the mobile card. */
export const NextToCompany: Story = {
  render: (args) => (
    <div className="flex items-center gap-1">
      <span className="text-sm font-medium text-neutral-900">Acme</span>
      <Star {...args} starred />
    </div>
  ),
};
