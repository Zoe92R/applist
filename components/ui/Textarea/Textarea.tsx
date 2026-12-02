"use client";

import { useId, useState } from "react";
import type { ChangeEvent, TextareaHTMLAttributes } from "react";
import { controlBase, FieldError, FieldLabel, type FieldProps } from "@/components/ui/Field/Field";

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> &
  FieldProps;

export function Textarea({
  label,
  optional,
  error,
  className = "",
  maxLength,
  value,
  defaultValue,
  onChange,
  ...props
}: TextareaProps) {
  const errorId = useId();
  // Only needed to count characters when the textarea is uncontrolled.
  const [inner, setInner] = useState(String(defaultValue ?? ""));
  const length = String(value ?? inner).length;
  const atLimit = maxLength !== undefined && length >= maxLength;

  const counter =
    maxLength !== undefined
      ? `${length.toLocaleString("en-US")} / ${maxLength.toLocaleString("en-US")}`
      : null;
  const message =
    error ?? (atLimit ? "Character limit reached. Shorten the text to add more." : undefined);

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setInner(event.target.value);
    onChange?.(event);
  }

  return (
    <div className={className}>
      <FieldLabel label={label} optional={optional}>
        <textarea
          {...props}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={message ? errorId : props["aria-describedby"]}
          className={`${controlBase} h-55 resize-none py-2 read-only:bg-neutral-50 read-only:text-neutral-500`}
        />
      </FieldLabel>
      {(message || counter) && (
        <div className="mt-2 flex items-start gap-4">
          {message && <FieldError id={errorId}>{message}</FieldError>}
          {counter && (
            <span className="ml-auto shrink-0 text-xs text-neutral-500 tabular-nums">{counter}</span>
          )}
        </div>
      )}
    </div>
  );
}
