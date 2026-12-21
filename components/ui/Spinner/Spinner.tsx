import { cn } from "@/components/ui/cn";

export const SPINNER_DELAY_MS = 300;

export const SpinnerSize = { Small: "small", Large: "large" } as const;
export type SpinnerSize = (typeof SpinnerSize)[keyof typeof SpinnerSize];

const sizes: Record<SpinnerSize, string> = {
  [SpinnerSize.Small]: "size-4",
  [SpinnerSize.Large]: "size-6",
};

export type SpinnerProps = {
  size?: SpinnerSize;
  label?: string;
  className?: string;
};

export function Spinner({ size = SpinnerSize.Small, label, className }: SpinnerProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 animate-spinner-in items-center gap-2",
        label && "text-sm text-neutral-600",
        className,
      )}
      style={{ animationDelay: `${SPINNER_DELAY_MS}ms` }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "block shrink-0 animate-spin rounded-full border-2 border-neutral-200 border-t-primary-600 motion-reduce:animate-none",
          sizes[size],
        )}
      />
      {label}
    </span>
  );
}
