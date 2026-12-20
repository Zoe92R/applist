import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";

const meta = {
  title: "UI/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    title: "Nothing here yet",
    children: "Add your first application to get started.",
    action: { label: "New application", icon: "plus", onClick: fn() },
  },
  argTypes: {
    children: { control: "text" },
    action: { control: false },
  },
} satisfies Meta<typeof EmptyState>;
export default meta;

type Story = StoryObj<typeof meta>;

/** In place of the table card when there are no applications. */
export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Nothing here yet" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "New application" }));
    await expect(args.action.onClick).toHaveBeenCalledOnce();
  },
};
