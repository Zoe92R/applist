import { cn } from "@/components/ui/cn";

export function EmptyIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" aria-hidden="true" className={cn("h-30 w-40", className)}>
      <g strokeWidth="2" strokeOpacity="0.55">
        <rect x="40" y="40" width="104" height="76" rx="12" transform="rotate(-10 92 78)" className="fill-neutral-100 stroke-neutral-300" />
        <rect x="40" y="40" width="104" height="76" rx="12" transform="rotate(8 92 78)" className="fill-neutral-50 stroke-neutral-300" />
      </g>
      <rect x="34" y="46" width="112" height="80" rx="14" strokeWidth="2" className="fill-white stroke-neutral-300" />
      <rect x="52" y="64" width="48" height="8" rx="4" className="fill-primary-200" />
      <rect x="52" y="80" width="76" height="6" rx="3" className="fill-neutral-200" />
      <rect x="52" y="93" width="60" height="6" rx="3" className="fill-neutral-200" />
      <rect x="52" y="106" width="26" height="10" rx="5" className="fill-primary-50" />
      <rect x="84" y="106" width="26" height="10" rx="5" className="fill-primary-50" />
      <circle cx="142" cy="48" r="16" strokeWidth="2" className="fill-primary-50 stroke-primary-200" />
      <path d="M142 41v14M135 48h14" strokeWidth="3" strokeLinecap="round" className="stroke-primary-200" />
    </svg>
  );
}
