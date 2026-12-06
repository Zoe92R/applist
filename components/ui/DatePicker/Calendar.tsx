"use client";

import { DayPicker, type Matcher } from "react-day-picker";
import { Icon } from "@/components/ui/Icon/Icon";

export type CalendarProps = {
  selected?: Date;
  onSelect?: (date: Date) => void;
  disabled?: Matcher | Matcher[];
};

export function Calendar({
  selected,
  onSelect,
  disabled,
}: CalendarProps) {
  return (
    <DayPicker
      mode="single"
      required
      selected={selected}
      onSelect={onSelect}
      defaultMonth={selected}
      disabled={disabled}
      autoFocus
      showOutsideDays
      classNames={{
        root: "w-fit text-sm text-neutral-900",
        months: "relative",
        month: "space-y-2",
        month_caption: "flex h-8 items-center justify-center",
        caption_label: "text-sm font-medium text-neutral-900",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous:
          "inline-flex size-8 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-primary-600",
        button_next:
          "inline-flex size-8 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-primary-600",
        month_grid: "border-collapse",
        weekday: "size-9 text-center text-xs font-normal text-neutral-500",
        day: "p-0 text-center",
        day_button:
          "inline-flex size-9 items-center justify-center rounded-lg tabular-nums hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-primary-600 disabled:cursor-not-allowed",
        today: "[&>button]:font-medium [&>button]:text-primary-700",
        selected:
          "[&>button]:bg-primary-600 [&>button]:font-medium [&>button]:text-white [&>button:hover]:bg-primary-700",
        outside: "[&>button]:text-neutral-500",
        disabled: "[&>button]:text-neutral-500 [&>button]:hover:bg-transparent",
      }}
      components={{
        Chevron: ({ orientation }) => (
          <Icon
            name={orientation === "left" ? "chevron-left" : "chevron-right"}
            size="sm"
            className="text-current"
          />
        ),
      }}
    />
  );
}
