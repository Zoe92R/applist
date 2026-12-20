import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button/Button";
import { cn } from "@/components/ui/cn";
import { EmptyIllustration } from "@/components/ui/EmptyState/EmptyIllustration";
import type { IconName } from "@/components/ui/Icon/Icon";
import { Title } from "@/components/ui/Title/Title";

export type EmptyStateAction = {
  label: string;
  icon?: IconName;
  onClick: () => void;
};

export type EmptyStateProps = {
  title: string;
  children: ReactNode;
  action: EmptyStateAction;
  className?: string;
};

export function EmptyState({ title, children, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-lg bg-white px-6 py-12 text-center shadow-xs ring-1 ring-neutral-900/5",
        className,
      )}
    >
      <EmptyIllustration />
      <Title level="section" className="mt-3">
        {title}
      </Title>
      <p className="mt-1 text-sm text-neutral-600">{children}</p>
      <Button variant="secondary" icon={action.icon} onClick={action.onClick} className="mt-6">
        {action.label}
      </Button>
    </div>
  );
}
