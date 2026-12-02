import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import type { SelectOption } from "@/components/ui/Select/Select";
import { CheckboxMenu } from "@/components/ui/CheckboxMenu/CheckboxMenu";

const fields: SelectOption[] = [
  { value: "status", label: "Status" },
  { value: "workMode", label: "Work Mode" },
  { value: "techStack", label: "Tech Stack" },
  { value: "nextStep", label: "Next Step" },
  { value: "posting", label: "Posting" },
];

const meta = {
  title: "UI/CheckboxMenu",
  component: CheckboxMenu,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="min-h-80">
        <Story />
      </div>
    ),
  ],
  args: { options: fields, label: "Show fields", value: [], onValueChange: () => {}, trigger: null },
  argTypes: {
    trigger: { control: false },
    onValueChange: { control: false },
  },
} satisfies Meta<typeof CheckboxMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The Fields menu. Rows stay open while you toggle. */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(["status", "nextStep"]);
    return (
      <div className="space-y-3">
        <CheckboxMenu
          {...args}
          value={value}
          onValueChange={setValue}
          trigger={
            <Button variant="secondary" icon="columns-3">
              Fields
            </Button>
          }
        />
        <p className="text-sm text-neutral-500">{value.join(", ")}</p>
      </div>
    );
  },
};
