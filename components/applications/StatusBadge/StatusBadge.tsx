import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";
import { Select } from "@/components/ui/Select/Select";
import { ApplicationStatus } from "@/lib/applications";

const shape =
  "inline-flex h-6 items-center gap-1 rounded-md pl-2 text-xs font-medium whitespace-nowrap inset-ring";
const button =
  "cursor-pointer pr-1 outline-primary-600 transition-colors duration-75 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

const badgeStyles: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: "bg-neutral-100 text-neutral-600 inset-ring-neutral-500/20",
  [ApplicationStatus.Interviewing]: "bg-info-100 text-info-800 inset-ring-info-800/20",
  [ApplicationStatus.Offer]: "bg-success-50 text-success-700 inset-ring-success-700/20",
  [ApplicationStatus.Rejected]: "bg-accent-50 text-accent-700 inset-ring-accent-700/20",
  [ApplicationStatus.Withdrawn]:
    "bg-white text-neutral-500 inset-ring-transparent border border-dashed border-neutral-400",
};

const dotStyles: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: "bg-neutral-600",
  [ApplicationStatus.Interviewing]: "bg-info-800",
  [ApplicationStatus.Offer]: "bg-success-700",
  [ApplicationStatus.Rejected]: "bg-accent-700",
  [ApplicationStatus.Withdrawn]: "bg-neutral-500",
};

const statusOptions = Object.values(ApplicationStatus).map((status) => ({
  value: status,
  label: status,
  dot: dotStyles[status],
}));

export type StatusBadgeProps = {
  status: ApplicationStatus;
  company: string;
  onStatusChange?: (status: ApplicationStatus) => void;
  className?: string;
};

export function StatusBadge({ status, company, onStatusChange, className = "" }: StatusBadgeProps) {
  if (!onStatusChange) {
    return <span className={cn(shape, "pr-2", badgeStyles[status], className)}>{status}</span>;
  }

  return (
    <Select
      menuLabel="Status"
      className="inline-block"
      options={statusOptions}
      value={status}
      onValueChange={(nextStatus) => onStatusChange(nextStatus as ApplicationStatus)}
      trigger={
        <button
          type="button"
          aria-label={`Status for ${company}: ${status}`}
          className={cn(shape, button, badgeStyles[status], className)}
        >
          {status}
          <Icon name="chevron-down" size="sm" className="text-current" />
        </button>
      }
    />
  );
}

export function StatusIndicator({
  status,
  className = "",
}: {
  status: ApplicationStatus;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm text-neutral-700", className)}>
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dotStyles[status]}`} />
      {status}
    </span>
  );
}
