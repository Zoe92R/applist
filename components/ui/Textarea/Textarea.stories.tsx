import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea } from "@/components/ui/Textarea/Textarea";

const sentence = "Build and ship React interfaces with a small, friendly team. ";
const text = (n: number) => sentence.repeat(Math.ceil(n / sentence.length)).slice(0, n);

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: {
    label: "Job description",
    placeholder: "Paste the job description here.",
    maxLength: 8000,
  },
  argTypes: {
    label: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Type to watch the counter. It stops at 8,000. */
export const Default: Story = {};

export const WithText: Story = { args: { defaultValue: text(120) } };

/** At the limit: further typing is blocked and a red message says why. */
export const AtLimit: Story = { args: { defaultValue: text(8000) } };

export const WithError: Story = { args: { error: "Please paste a job description." } };

/** Read-only while the parser runs (not disabled, so focus stays in the modal). The "Parsing…" spinner lives on the Submit button. */
export const Parsing: Story = { args: { readOnly: true, defaultValue: text(600) } };

export const NoCounter: Story = { args: { maxLength: undefined } };
