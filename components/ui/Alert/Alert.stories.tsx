import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useRef, useState, type FormEvent } from "react";
import { expect, fireEvent, fn, userEvent, within } from "storybook/test";
import { Alert } from "@/components/ui/Alert/Alert";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { useToast } from "@/components/ui/Toast/Toast";

const COMPANY_ERROR = "Please enter a company.";
const SUBMIT_ERROR = "Something went wrong. Please try again.";
// Long enough to see the loading state, short enough for tests.
const FAKE_SAVE_MS = 300;

const meta = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: { children: SUBMIT_ERROR },
  argTypes: {
    title: { control: "text" },
    children: { control: "text" },
    action: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Short form, shown in a modal above the footer. */
export const Default: Story = {};

/** In place of the table card when applications fail to load. */
export const WithTitleAndAction: Story = {
  args: {
    title: "We couldn't load your applications.",
    children: "Check your connection, then try again.",
    action: { label: "Try again", onClick: fn() },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent("We couldn't load your applications.");
    // fireEvent doesn't move focus, so the story doesn't open with a focus ring.
    await fireEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(args.action?.onClick).toHaveBeenCalledOnce();
  },
};

/** Where the short form sits in a modal: above the footer buttons. */
export const InModalFooter: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4 rounded-xl bg-white py-6 pr-6 pl-3 shadow-xl">
      <div className="pl-3">
        <Alert {...args} />
      </div>
      <div className="flex justify-between gap-3">
        <Button variant="tertiary">Cancel</Button>
        <Button>Submit</Button>
      </div>
    </div>
  ),
};

// The fake request fails on the first try and succeeds on the next one.
function FormDemo() {
  const { showToast } = useToast();
  const [company, setCompany] = useState("");
  const [companyError, setCompanyError] = useState<string>();
  const [submitFailed, setSubmitFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const hasFailedOnce = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Every submit starts clean, so an old error never stays on screen.
    setSubmitFailed(false);
    const isValid = company.trim() !== "";
    setCompanyError(isValid ? undefined : COMPANY_ERROR);
    if (!isValid) return;

    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, FAKE_SAVE_MS));
    setSaving(false);

    if (hasFailedOnce.current) {
      showToast("Application added");
    } else {
      hasFailedOnce.current = true;
      setSubmitFailed(true);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-xl bg-white py-6 pr-6 pl-3 shadow-xl"
    >
      <div className="flex flex-col gap-4 pl-3">
        <Input
          label="Company"
          placeholder="e.g. Acme"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          readOnly={saving}
          error={companyError}
        />
        {submitFailed && <Alert>{SUBMIT_ERROR}</Alert>}
      </div>
      <div className="flex justify-between gap-3">
        <Button variant="tertiary">Cancel</Button>
        <Button type="submit" loading={saving}>
          {saving ? "Saving…" : "Save"}
        </Button>
      </div>
    </form>
  );
}

/**
 * The pattern for every form. Save is never disabled for validation: an invalid
 * field shows its own error. A failed request shows the Alert and keeps the
 * input, and the next submit clears the Alert.
 */
export const InForm: Story = {
  render: () => <FormDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Company" });
    const save = canvas.getByRole("button", { name: "Save" });

    // Invalid field: Save still works and shows the field error, not the Alert.
    await expect(save).toBeEnabled();
    await userEvent.click(save);
    await expect(canvas.getByText(COMPANY_ERROR)).toBeInTheDocument();
    await expect(canvas.queryByText(SUBMIT_ERROR)).not.toBeInTheDocument();

    // Failed request: the Alert shows and the input keeps its value.
    await userEvent.type(input, "Acme");
    await userEvent.click(save);
    await expect(await canvas.findByText(SUBMIT_ERROR)).toBeInTheDocument();
    await expect(canvas.queryByText(COMPANY_ERROR)).not.toBeInTheDocument();
    await expect(input).toHaveValue("Acme");

    // Submitting again clears the Alert right away, then succeeds.
    await userEvent.click(save);
    await expect(canvas.queryByText(SUBMIT_ERROR)).not.toBeInTheDocument();
    await expect(await canvas.findByText("Application added")).toBeInTheDocument();
  },
};

/** Saving a process failed: the modal stays open with the user's input in place. */
export const ProcessFailed: Story = {
  ...InModalFooter,
  args: { children: "We couldn't save the process. Please try again." },
};
