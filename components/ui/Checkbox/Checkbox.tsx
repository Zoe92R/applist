"use client";

import { useId, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/components/ui/cn";
import { FieldError, FieldLabelText } from "@/components/ui/Field/Field";

// Source: Applyst design system, Checkbox.
// A 16px box: on is primary with a white check, off is a white box with a grey edge.

const row =
  "group inline-flex cursor-pointer items-center gap-2 rounded-sm text-left text-sm text-neutral-900 disabled:cursor-default disabled:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";
const box =
  "inline-flex size-4 shrink-0 items-center justify-center rounded-sm transition-colors duration-75";
const boxStates = {
  on: "bg-primary-600 text-white group-hover:bg-primary-700",
  onDisabled: "bg-neutral-300 text-white",
  off: "bg-white outline-1 -outline-offset-1 outline-neutral-400 group-hover:outline-neutral-500",
  offDisabled: "bg-neutral-100 outline-1 -outline-offset-1 outline-neutral-300",
} as const;

export type CheckboxProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "role" | "onChange"
> & {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  role?: "checkbox" | "menuitemcheckbox";
};

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  role = "checkbox",
  disabled,
  className = "",
  onClick,
  type = "button",
  ...props
}: CheckboxProps) {
  const state = checked
    ? disabled
      ? boxStates.onDisabled
      : boxStates.on
    : disabled
      ? boxStates.offDisabled
      : boxStates.off;

  return (
    <button
      type={type}
      role={role}
      aria-checked={checked}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onCheckedChange?.(!checked);
      }}
      className={cn(row, className)}
      {...props}
    >
      <span className={`${box} ${state}`}>
        {checked && (
          <svg
            className="size-3 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </span>
      {label}
    </button>
  );
}

export type CheckboxOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type CheckboxGroupProps = {
  label?: ReactNode;
  options: CheckboxOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  name?: string;
  optional?: boolean;
  error?: string;
  orientation?: "vertical" | "horizontal";
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
};

export function CheckboxGroup({
  label,
  options,
  value,
  defaultValue = [],
  onValueChange,
  name,
  optional,
  error,
  orientation = "vertical",
  disabled = false,
  "aria-label": ariaLabel,
  className = "",
}: CheckboxGroupProps) {
  const labelId = useId();
  const errorId = useId();
  const [inner, setInner] = useState<string[]>(defaultValue);
  const current = value ?? inner;

  function toggle(optionValue: string, next: boolean) {
    const selected = new Set(current);
    if (next) selected.add(optionValue);
    else selected.delete(optionValue);
    const known = options.map((option) => option.value);
    const result = [
      ...known.filter((knownValue) => selected.has(knownValue)),
      ...current.filter((currentValue) => !known.includes(currentValue)),
    ];
    if (value === undefined) setInner(result);
    onValueChange?.(result);
  }

  return (
    <div
      role="group"
      aria-labelledby={label ? labelId : undefined}
      aria-label={label ? undefined : ariaLabel}
      aria-describedby={error ? errorId : undefined}
      className={className}
    >
      {label && (
        <FieldLabelText id={labelId} label={label} optional={optional} />
      )}
      <div
        className={
          orientation === "horizontal" ? "flex flex-wrap gap-x-6 gap-y-3" : "flex flex-col gap-3"
        }
      >
        {options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            checked={current.includes(option.value)}
            disabled={disabled || option.disabled}
            aria-invalid={error ? true : undefined}
            onCheckedChange={(next) => toggle(option.value, next)}
          />
        ))}
      </div>
      {name &&
        current.map((selectedValue) => (
          <input key={selectedValue} type="hidden" name={name} value={selectedValue} />
        ))}
      {error && (
        <FieldError id={errorId} className="mt-2">
          {error}
        </FieldError>
      )}
    </div>
  );
}
