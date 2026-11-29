"use client";

import { useId } from "react";
import type { InputHTMLAttributes } from "react";
import { controlBase, FieldError, FieldLabel, type FieldProps } from "@/components/ui/Field/Field";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & FieldProps;

export function Input({ label, optional, error, className = "", ...props }: InputProps) {
  const errorId = useId();
  return (
    <div className={className}>
      <FieldLabel label={label} optional={optional}>
        <input
          {...props}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={error ? errorId : props["aria-describedby"]}
          className={`${controlBase} h-9`}
        />
      </FieldLabel>
      {error && (
        <FieldError id={errorId} className="mt-2">
          {error}
        </FieldError>
      )}
    </div>
  );
}
