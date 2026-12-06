"use client";

import * as Popover from "@radix-ui/react-popover";
import { useId, useState } from "react";
import type { Matcher } from "react-day-picker";
import { Calendar } from "@/components/ui/DatePicker/Calendar";
import { controlBase, FieldError, FieldLabel, type FieldProps } from "@/components/ui/Field/Field";
import { Icon } from "@/components/ui/Icon/Icon";
import { formatDate, toISODate } from "@/lib/dates";

export type DatePickerProps = FieldProps & {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
  placeholder?: string;
  disabledDays?: Matcher | Matcher[];
  name?: string;
  disabled?: boolean;
};

export function DatePicker({
  label,
  optional,
  error,
  className = "",
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select a date",
  disabledDays,
  name,
  disabled,
}: DatePickerProps) {
  const errorId = useId();
  const [inner, setInner] = useState<Date | undefined>(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = value ?? inner;

  const select = (date: Date) => {
    setInner(date);
    onValueChange?.(date);
    setOpen(false);
  };

  return (
    <div className={className}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <FieldLabel label={label} optional={optional}>
          <Popover.Trigger
            disabled={disabled}
            data-invalid={error ? "" : undefined}
            aria-describedby={error ? errorId : undefined}
            className={`${controlBase} flex h-9 items-center justify-between gap-2 text-left`}
          >
            <span className={selected ? "" : "text-neutral-500"}>
              {selected ? formatDate(selected) : placeholder}
            </span>
            <Icon name="chevron-down" size="sm" className="text-neutral-500" />
          </Popover.Trigger>
        </FieldLabel>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            collisionPadding={8}
            aria-label="Choose a date"
            onOpenAutoFocus={(event) => event.preventDefault()}
            className="z-50 rounded-lg bg-white p-3 shadow-lg outline-1 -outline-offset-1 outline-neutral-200"
          >
            <Calendar selected={selected} onSelect={select} disabled={disabledDays} />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {name && <input type="hidden" name={name} value={selected ? toISODate(selected) : ""} />}
      {error && (
        <FieldError id={errorId} className="mt-2">
          {error}
        </FieldError>
      )}
    </div>
  );
}
