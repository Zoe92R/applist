"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { useId } from "react";
import type { ReactNode } from "react";
import { cn } from "@/components/ui/cn";
import { controlBase, FieldError, FieldLabelText, type FieldProps } from "@/components/ui/Field/Field";
import { Icon } from "@/components/ui/Icon/Icon";
import { useCloseFocus } from "@/components/ui/useCloseFocus";

export type SelectOption = {
  value: string;
  label: string;
  dot?: string;
  disabled?: boolean;
};

export type SelectProps = FieldProps & {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  "aria-label"?: string;
  trigger?: ReactNode;
  menuLabel?: string;
};

export const menuPanel =
  "z-50 min-w-48 rounded-lg bg-white p-1 shadow-lg ring-1 ring-neutral-900/5";
export const menuLabelText = "px-2 pt-1 pb-2 text-xs font-medium text-neutral-600";
export const menuItem =
  "flex h-8 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm text-neutral-700 outline-none select-none data-highlighted:bg-neutral-100 data-highlighted:text-neutral-900 data-disabled:cursor-default data-disabled:text-neutral-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-600";

export function Select({
  label,
  optional,
  error,
  className = "",
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select an option",
  name,
  disabled,
  "aria-label": ariaLabel,
  trigger,
  menuLabel,
}: SelectProps) {
  const labelId = useId();
  const errorId = useId();
  const { trackProps, contentProps } = useCloseFocus();

  return (
    <div
      className={className}
      // React events bubble through the portal, so this sees the trigger and the list.
      {...trackProps}
    >
      {label && <FieldLabelText id={labelId} label={label} optional={optional} />}
      <SelectPrimitive.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        name={name}
        disabled={disabled}
      >
        {trigger ? (
          <SelectPrimitive.Trigger asChild>{trigger}</SelectPrimitive.Trigger>
        ) : (
          <SelectPrimitive.Trigger
            aria-labelledby={label ? labelId : undefined}
            aria-label={ariaLabel}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={`${controlBase} group flex h-9 items-center justify-between gap-2 text-left`}
          >
            <span className="min-w-0 truncate group-data-placeholder:text-neutral-500">
              <SelectPrimitive.Value placeholder={placeholder} />
            </span>
            <Icon name="chevron-down" size="sm" className="text-neutral-500" />
          </SelectPrimitive.Trigger>
        )}
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            align="start"
            collisionPadding={8}
            {...contentProps}
            className={cn(menuPanel, !trigger && "w-(--radix-select-trigger-width)")}
          >
            <SelectPrimitive.Viewport>
              <SelectPrimitive.Group>
                {menuLabel && (
                  <SelectPrimitive.Label className={menuLabelText}>{menuLabel}</SelectPrimitive.Label>
                )}
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className={cn(menuItem, "data-[state=checked]:font-medium data-[state=checked]:text-neutral-900")}
                  >
                    {option.dot && (
                      <span className={`size-2 shrink-0 rounded-full ${option.dot}`} aria-hidden="true" />
                    )}
                    <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                    <SelectPrimitive.ItemIndicator className="ml-auto">
                      <Icon name="check" size="sm" className="text-current" />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.Group>
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      {error && (
        <FieldError id={errorId} className="mt-2">
          {error}
        </FieldError>
      )}
    </div>
  );
}
