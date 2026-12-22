import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DEFAULT_PAGE_SIZE, Pagination } from "@/components/ui/Pagination/Pagination";

const meta = {
  title: "UI/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    pageIndex: 0,
    pageSize: DEFAULT_PAGE_SIZE,
    rowCount: 24,
    onPageChange: () => {},
    onPageSizeChange: () => {},
  },
  argTypes: { onPageChange: { control: false }, onPageSizeChange: { control: false } },
} satisfies Meta<typeof Pagination>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Working example: change the page and the page size. Changing the size goes back to page 1. */
export const Default: Story = {
  render: function Render(args) {
    const [pageIndex, setPageIndex] = useState(0);
    const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
    return (
      <Pagination
        {...args}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={setPageIndex}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPageIndex(0);
        }}
      />
    );
  },
};

export const FirstPage: Story = {};

export const LastPage: Story = { args: { pageIndex: 2, rowCount: 24 } };

/** Everything fits on one page: it still shows, with both arrows disabled. */
export const SinglePage: Story = { args: { rowCount: 2 } };
