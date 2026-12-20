import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button/Button";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";

export type AlertAction = {
  label: string;
  onClick: () => void;
};

export type AlertProps = {
  title?: string;
  children: ReactNode;
  action?: AlertAction;
  className?: string;
};

export function Alert({ title, children, action, className }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-lg bg-danger-50 p-3 text-sm ring-1 ring-danger-700/20",
        className,
      )}
    >
      <Icon name="circle-alert" className="text-danger-700" />
      <div className="flex min-w-0 flex-1 flex-col items-start">
        {title && <p className="font-medium text-danger-700">{title}</p>}
        <div className={title ? "text-neutral-700" : "text-danger-700"}>{children}</div>
        {action && (
          <Button
            variant="tertiary"
            size="small"
            onClick={action.onClick}
            className="mt-2 text-danger-700 enabled:hover:bg-danger-700/10 enabled:hover:text-danger-700"
          >
            {action.label}
          </Button>
        )}
      </div>
    </div>
  );
}
