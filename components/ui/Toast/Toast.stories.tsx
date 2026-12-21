import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "@/components/ui/Button/Button";
import {
  MAX_TOASTS,
  TOAST_EXIT_MS,
  Toast,
  ToastVariant,
  useToast,
} from "@/components/ui/Toast/Toast";

// Every story is wrapped in ToastProvider by .storybook/preview.tsx. Tests set
// a short duration through the `toastDuration` parameter so they stay under
// Vitest's 5s test timeout.
const TEST_DURATION_MS = 1000;
// Slack for the browser on top of the dismiss and exit times.
const TEST_MARGIN_MS = 500;
const PROCESS_ERROR = "We couldn't save the process. Please try again.";

const meta = {
  title: "UI/Toast",
  component: Toast,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { message: "Application added" },
  argTypes: {
    message: { control: "text" },
    variant: { control: "inline-radio", options: Object.values(ToastVariant) },
    leaving: { control: false },
    onClose: { control: false },
  },
} satisfies Meta<typeof Toast>;
export default meta;

type Story = StoryObj<typeof meta>;

/** The card on its own. */
export const Default: Story = {};

export const ProcessSaved: Story = { args: { message: "Process saved" } };

/** Only when there is no place for an Alert, e.g. a background save that fails after the user left the page. */
export const ProcessFailed: Story = {
  args: { message: PROCESS_ERROR, variant: ToastVariant.Error, onClose: fn() },
};

function ToastDemo() {
  const { showToast, showErrorToast } = useToast();
  return (
    <div className="flex gap-3 p-8 pt-24">
      <Button onClick={() => showToast("Application added")}>Add application</Button>
      <Button variant="secondary" onClick={() => showToast("Process saved")}>
        Save process
      </Button>
      <Button variant="secondary" onClick={() => showErrorToast(PROCESS_ERROR)}>
        Fail to save process
      </Button>
    </div>
  );
}

/** Click the buttons: toasts appear top-center and leave after the toast duration. */
export const Live: Story = {
  parameters: { layout: "fullscreen" },
  render: () => <ToastDemo />,
};

const Tested: Story = {
  ...Live,
  parameters: { ...Live.parameters, toastDuration: TEST_DURATION_MS },
};

export const DismissesAfterDuration: Story = {
  ...Tested,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Add application" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Application added");
    await waitFor(() => expect(canvas.queryByText("Application added")).not.toBeInTheDocument(), {
      timeout: TEST_DURATION_MS + TOAST_EXIT_MS + TEST_MARGIN_MS,
    });
  },
};

export const KeepsNewestOnly: Story = {
  ...Tested,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Add application" });
    for (let i = 0; i <= MAX_TOASTS; i++) await userEvent.click(button);
    await expect(canvas.getAllByText("Application added")).toHaveLength(MAX_TOASTS);
  },
};

/** An error toast outlasts the toast duration and leaves only when closed. */
export const ErrorStaysUntilClosed: Story = {
  ...Tested,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Fail to save process" }));
    await expect(canvas.getByRole("alert")).toHaveTextContent(PROCESS_ERROR);
    await new Promise((resolve) =>
      setTimeout(resolve, TEST_DURATION_MS + TOAST_EXIT_MS + TEST_MARGIN_MS),
    );
    await expect(canvas.getByRole("alert")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await waitFor(() => expect(canvas.queryByRole("alert")).not.toBeInTheDocument(), {
      timeout: TOAST_EXIT_MS + TEST_MARGIN_MS,
    });
  },
};
