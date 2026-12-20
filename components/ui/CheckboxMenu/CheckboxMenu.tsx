"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";
import { cn } from "@/components/ui/cn";
import { CheckboxBox } from "@/components/ui/Checkbox/Checkbox";
import { menuItem, menuLabelText, menuPanel, type SelectOption } from "@/components/ui/Select/Select";
import { useCloseFocus } from "@/components/ui/hooks/useCloseFocus";

export type CheckboxMenuProps = {
  trigger: ReactNode;
  options: SelectOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  label?: string;
};

export function CheckboxMenu({
  trigger,
  options,
  value,
  onValueChange,
  label,
}: CheckboxMenuProps) {
  const { trackProps, contentProps } = useCloseFocus();
  const toggle = (optionValue: string, checked: boolean) =>
    onValueChange(
      checked
        ? [...value, optionValue]
        : value.filter((selectedValue) => selectedValue !== optionValue),
    );

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild {...trackProps}>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={4}
          collisionPadding={8}
          aria-label={label}
          className={menuPanel}
          {...trackProps}
          {...contentProps}
        >
          {label && <DropdownMenu.Label className={menuLabelText}>{label}</DropdownMenu.Label>}
          {options.map((option) => {
            const checked = value.includes(option.value);
            return (
              <DropdownMenu.CheckboxItem
                key={option.value}
                checked={checked}
                disabled={option.disabled}
                onCheckedChange={(next) => toggle(option.value, next)}
                onSelect={(event) => event.preventDefault()}
                className={cn(menuItem, "group text-neutral-900")}
              >
                <CheckboxBox checked={checked} disabled={option.disabled} />
                {option.label}
              </DropdownMenu.CheckboxItem>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
