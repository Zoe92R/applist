import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useId, useState, type FormEvent } from "react";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { Modal, ModalMobileLayout, ModalSize } from "@/components/ui/Modal/Modal";
import { Select } from "@/components/ui/Select/Select";
import { useToast } from "@/components/ui/Toast/Toast";

const TITLE = "Modal title";
const DISCARD_TITLE = "Discard changes?";
const OPEN_LABEL = "Open modal";
const NAME_ERROR = "Please enter a name.";
const TOAST_ERROR = "Something went wrong. Please try again.";
const OUTSIDE_CLICK_WAIT_MS = 100;
const mobile = { viewport: { value: "mobile1", isRotated: false } };
// Behavior tests: they run with the other stories but stay out of the sidebar and the docs.
const testOnly = ["!dev", "!autodocs"];

async function openModal(canvasElement: HTMLElement) {
  await userEvent.click(within(canvasElement).getByRole("button", { name: OPEN_LABEL }));
  return screen.findByRole("dialog", { name: TITLE });
}

/** Clicks the overlay, which sits right before the dialog. */
async function clickOutside(dialog: HTMLElement) {
  const overlay = dialog.previousElementSibling;
  if (!overlay) throw new Error("The modal has no overlay.");
  await userEvent.click(overlay);
}

const text = <p className="text-sm text-neutral-600">The content goes here.</p>;

const meta = {
  title: "UI/Modal",
  component: Modal,
  tags: ["autodocs"],
  // Each docs example gets its own frame, so an open modal doesn't cover the page.
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "480px" } } },
  args: {
    open: false,
    onOpenChange: fn(),
    title: TITLE,
    confirmLabel: "Save",
    cancelLabel: "Cancel",
    onConfirm: fn(),
    children: text,
  },
  argTypes: {
    // The "Open modal" button sets it.
    open: { control: false },
    size: { control: "inline-radio", options: Object.values(ModalSize) },
    mobileLayout: { control: "inline-radio", options: Object.values(ModalMobileLayout) },
    confirmFormId: { control: false },
    children: { control: false },
  },
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    const handleOpenChange = (next: boolean) => {
      setOpen(next);
      args.onOpenChange(next);
    };
    return (
      <div className="p-8">
        <Button variant="secondary" onClick={() => handleOpenChange(true)}>
          {OPEN_LABEL}
        </Button>
        <Modal
          {...args}
          open={open}
          onOpenChange={handleOpenChange}
          onConfirm={() => {
            args.onConfirm?.();
            handleOpenChange(false);
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof Modal>;
export default meta;

type Story = StoryObj<typeof meta>;

/** The medium size. */
export const Default: Story = {};

export const WithSubtitle: Story = { args: { subtitle: "A short subtitle" } };

/** Both button texts are props. */
export const CustomLabels: Story = {
  args: { confirmLabel: "Delete", cancelLabel: "Keep it" },
};

/** Without `confirmLabel` there are no buttons, only Close. */
export const NoButtons: Story = { args: { confirmLabel: undefined } };

/** For confirmations: a short message and two buttons. */
export const Small: Story = { args: { size: ModalSize.Small } };

/** The content scrolls; the title and the buttons stay in place. */
export const LongContent: Story = {
  args: {
    children: (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i} className="text-sm text-neutral-600">
            Line {i + 1}
          </p>
        ))}
      </div>
    ),
  },
};

/** A click outside does nothing; Close, Cancel and Escape still close it. */
export const NoOutsideClose: Story = { args: { closeOnOutsideClick: false } };

/** Below 640px: a bottom panel by default. */
export const MobileBottomPanel: Story = { globals: mobile };

/** Below 640px: full screen, for content that needs the room. */
export const MobileFullscreen: Story = {
  args: { mobileLayout: ModalMobileLayout.Fullscreen },
  globals: mobile,
};

function FormDemo({ onSave }: { onSave: () => void }) {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState<string>();

  function handleOpen() {
    setName("");
    setError(undefined);
    setOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim() === "") {
      setError(NAME_ERROR);
      return;
    }
    onSave();
    setOpen(false);
  }

  return (
    <div className="p-8">
      <Button variant="secondary" onClick={handleOpen}>
        {OPEN_LABEL}
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={TITLE}
        confirmLabel="Save"
        confirmFormId={formId}
      >
        <form id={formId} noValidate onSubmit={handleSubmit}>
          <Input
            label="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={error}
          />
        </form>
      </Modal>
    </div>
  );
}

const handleSave = fn();

/**
 * With a form: give it an `id` and pass that as `confirmFormId`, so Save and Enter both submit
 * it. An invalid field keeps the modal open and shows its error.
 */
export const WithForm: Story = { render: () => <FormDemo onSave={handleSave} /> };

function DiscardDemo() {
  const [open, setOpen] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [name, setName] = useState("");

  function handleOpen() {
    setName("");
    setOpen(true);
  }

  return (
    <div className="p-8">
      <Button variant="secondary" onClick={handleOpen}>
        {OPEN_LABEL}
      </Button>
      <Modal
        open={open}
        onOpenChange={(next) => {
          if (!next && name !== "") setDiscardOpen(true);
          else setOpen(next);
        }}
        title={TITLE}
        confirmLabel="Save"
        onConfirm={() => setOpen(false)}
      >
        <Input label="Name" value={name} onChange={(event) => setName(event.target.value)} />
        <Modal
          open={discardOpen}
          onOpenChange={setDiscardOpen}
          size={ModalSize.Small}
          title={DISCARD_TITLE}
          subtitle="What you typed will be lost."
          confirmLabel="Discard"
          cancelLabel="Keep editing"
          onConfirm={() => {
            setDiscardOpen(false);
            setOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}

/**
 * A modal can open another one: here closing with unsaved text asks first. The caller decides in
 * `onOpenChange`, so Cancel, Close, Escape and a click outside all ask.
 */
export const WithDiscardConfirmation: Story = { render: () => <DiscardDemo /> };

/**
 * Escape and a click outside close only the top modal, and focus goes back to what opened it.
 * Discard closes both. With nothing typed, Cancel closes without asking.
 */
export const DiscardConfirmation: Story = {
  tags: testOnly,
  render: () => <DiscardDemo />,
  play: async ({ canvasElement }) => {
    const opener = within(canvasElement).getByRole("button", { name: OPEN_LABEL });
    const findDiscard = () => screen.findByRole("dialog", { name: DISCARD_TITLE });
    const expectDiscardClosed = () =>
      waitFor(() =>
        expect(screen.queryByRole("dialog", { name: DISCARD_TITLE })).not.toBeInTheDocument(),
      );

    let dialog = await openModal(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

    dialog = await openModal(canvasElement);
    const input = within(dialog).getByRole("textbox", { name: "Name" });
    await userEvent.type(input, "Some text");
    const cancel = within(dialog).getByRole("button", { name: "Cancel" });
    await userEvent.click(cancel);
    await findDiscard();
    await userEvent.keyboard("{Escape}");
    await expectDiscardClosed();
    await expect(dialog).toBeInTheDocument();
    await expect(input).toHaveValue("Some text");
    await waitFor(() => expect(cancel).toHaveFocus());

    await userEvent.keyboard("{Escape}");
    await clickOutside(await findDiscard());
    await expectDiscardClosed();
    await expect(dialog).toBeInTheDocument();

    await userEvent.click(cancel);
    await userEvent.click(within(await findDiscard()).getByRole("button", { name: "Discard" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(opener).toHaveFocus());
  },
};

/** With no field inside, focus starts on the modal itself, not on a button. */
export const InitialFocus: Story = {
  tags: testOnly,
  play: async ({ canvasElement }) => {
    const dialog = await openModal(canvasElement);
    await waitFor(() => expect(dialog).toHaveFocus());
  },
};

/** Cancel only closes; the main button also calls `onConfirm`. */
export const Buttons: Story = {
  tags: testOnly,
  args: CustomLabels.args,
  play: async ({ canvasElement, args }) => {
    let dialog = await openModal(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Keep it" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(args.onConfirm).not.toHaveBeenCalled();
    dialog = await openModal(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }));
    await expect(args.onConfirm).toHaveBeenCalledOnce();
  },
};

/** While loading, the main button ignores clicks and Cancel still works. */
export const Loading: Story = {
  tags: testOnly,
  args: { confirmLoading: true },
  play: async ({ canvasElement, args }) => {
    const dialog = await openModal(canvasElement);
    await userEvent.click(within(dialog).getByRole("button", { name: "Save" }));
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};

/** A click outside closes the modal by default. */
export const OutsideClick: Story = {
  tags: testOnly,
  play: async ({ canvasElement }) => {
    await clickOutside(await openModal(canvasElement));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};

/** With `closeOnOutsideClick` off, only Close, Cancel and Escape close it. */
export const OutsideClickIgnored: Story = {
  tags: testOnly,
  args: NoOutsideClose.args,
  play: async ({ canvasElement, args }) => {
    await clickOutside(await openModal(canvasElement));
    // Radix closes a moment after the click, so give it time to (wrongly) do so.
    await new Promise((resolve) => setTimeout(resolve, OUTSIDE_CLICK_WAIT_MS));
    await expect(args.onOpenChange).not.toHaveBeenCalledWith(false);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  },
};

/** The buttons stay on screen while long content scrolls. */
export const LongContentFooter: Story = {
  tags: testOnly,
  args: LongContent.args,
  play: async ({ canvasElement }) => {
    const dialog = await openModal(canvasElement);
    const save = within(dialog).getByRole("button", { name: "Save" });
    // Waits for the enter animation: the mobile bottom panel slides up from below the screen.
    await waitFor(() =>
      expect(save.getBoundingClientRect().bottom).toBeLessThan(window.innerHeight),
    );
  },
};

/** An invalid field keeps the modal open; a valid one saves and closes it. */
export const FormSubmit: Story = {
  tags: testOnly,
  render: () => <FormDemo onSave={handleSave} />,
  play: async ({ canvasElement }) => {
    handleSave.mockClear();
    await openModal(canvasElement);
    const input = await screen.findByRole("textbox", { name: "Name" });
    await userEvent.type(input, "{Enter}");
    await expect(await screen.findByText(NAME_ERROR)).toBeInTheDocument();
    await expect(handleSave).not.toHaveBeenCalled();
    await expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.type(input, "Some text{Enter}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(handleSave).toHaveBeenCalledOnce();
  },
};

/**
 * Close, Cancel and Escape close it, and focus goes back to the button that opened it.
 * Escape in an open menu closes only the menu.
 */
export const Closing: Story = {
  tags: testOnly,
  args: {
    subtitle: "A short subtitle",
    children: <Select label="Option" options={[{ value: "one", label: "One" }]} />,
  },
  play: async ({ canvasElement }) => {
    const opener = within(canvasElement).getByRole("button", { name: OPEN_LABEL });
    const expectClosed = async () => {
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
      await waitFor(() => expect(opener).toHaveFocus());
    };

    let dialog = await openModal(canvasElement);
    await expect(dialog).toHaveAccessibleDescription("A short subtitle");
    await waitFor(() => expect(within(dialog).getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("listbox");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument());
    await expect(dialog).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await expectClosed();

    for (const name of ["Close", "Cancel"]) {
      dialog = await openModal(canvasElement);
      await userEvent.click(within(dialog).getByRole("button", { name }));
      await expectClosed();
    }
  },
};

function ErrorToastDemo() {
  const { showErrorToast } = useToast();
  const [open, setOpen] = useState(false);
  return (
    <div className="p-8">
      <Button
        variant="secondary"
        onClick={() => {
          setOpen(true);
          showErrorToast(TOAST_ERROR);
        }}
      >
        {OPEN_LABEL}
      </Button>
      <Modal open={open} onOpenChange={setOpen} title={TITLE} confirmLabel="Save">
        <Input label="Name" autoFocus />
      </Modal>
    </div>
  );
}

/**
 * An error toast stays reachable above the modal, and dismissing it doesn't close the modal.
 * Focus also returns to the opener when a field uses `autoFocus`.
 */
export const WithErrorToast: Story = {
  tags: testOnly,
  render: () => <ErrorToastDemo />,
  play: async ({ canvasElement }) => {
    const opener = within(canvasElement).getByRole("button", { name: OPEN_LABEL });
    await userEvent.click(opener);
    const input = await screen.findByRole("textbox", { name: "Name" });
    await userEvent.type(input, "Some text");
    // getByRole skips anything hidden from screen readers.
    await expect(screen.getByRole("alert")).toHaveTextContent(TOAST_ERROR);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    await waitFor(() => expect(screen.queryByRole("alert")).not.toBeInTheDocument());
    await expect(screen.getByRole("dialog")).toBeInTheDocument();
    await expect(input).toHaveValue("Some text");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(opener).toHaveFocus());
  },
};
