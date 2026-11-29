import type { ReactNode } from "react";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";

export const controlBase =
  "block w-full rounded-lg bg-white px-3 text-sm text-neutral-900 shadow-xs outline-1 -outline-offset-1 outline-neutral-300 placeholder:text-neutral-500 focus:outline-1 focus:-outline-offset-1 focus:outline-primary-600 aria-invalid:outline-1 aria-invalid:-outline-offset-1 aria-invalid:outline-danger-700 disabled:bg-neutral-50 disabled:text-neutral-500 disabled:pointer-events-none max-sm:text-base";

export type FieldProps = {
  label?: ReactNode;
  optional?: boolean;
  error?: string;
  className?: string;
};

export function FieldLabelText({
  id,
  label,
  optional,
}: {
  id?: string;
  label: ReactNode;
  optional?: boolean;
}) {
  return (
    <span id={id} className="mb-2 block text-sm text-neutral-700">
      {label}
      {optional && " (optional)"}
    </span>
  );
}

export function FieldLabel({
  label,
  optional,
  children,
}: {
  label?: ReactNode;
  optional?: boolean;
  children: ReactNode;
}) {
  if (!label) return <>{children}</>;
  return (
    <label className="block">
      <FieldLabelText label={label} optional={optional} />
      {children}
    </label>
  );
}

export function FieldError({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p id={id} role="alert" className={cn("flex items-center gap-2 text-sm text-danger-700", className)}>
      <Icon name="circle-alert" size="sm" className="text-current" />
      <span>{children}</span>
    </p>
  );
}
