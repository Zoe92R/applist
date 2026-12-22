import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";
import { AppBar } from "@/components/layout/AppBar/AppBar";

const meta = {
  title: "Layout/AppBar",
  component: AppBar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { user: { name: "Dana Levi", email: "dana@example.com" }, onSignOut: fn() },
} satisfies Meta<typeof AppBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** No name: the avatar shows the first letter of the email, and the menu only the email. */
export const NoName: Story = { args: { user: { email: "dana@example.com" } } };

/** The avatar opens the account menu: who is signed in, and "Sign out". */
export const AccountMenuOpen: Story = {
  decorators: [
    (Story) => (
      // Room for the open menu, which isn't part of the bar's height.
      <div className="h-48">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Account menu" });
    await userEvent.click(trigger);
    const menu = await screen.findByRole("menu");
    await expect(menu).toHaveTextContent("Dana Levi");
    await expect(menu).toHaveTextContent("dana@example.com");
  },
};

/** "Sign out" calls `onSignOut` and closes the menu. A long name or email is cut off. */
export const SignOut: Story = {
  args: {
    user: {
      name: "Alexandria Montgomery-Featherstonehaugh",
      email: "alexandria.montgomery-featherstonehaugh@example.com",
    },
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Account menu" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    // No arguments: a Server Action can't receive the menu's event.
    await expect(args.onSignOut).toHaveBeenCalledOnce();
    await expect(args.onSignOut).toHaveBeenCalledWith();
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  },
};
