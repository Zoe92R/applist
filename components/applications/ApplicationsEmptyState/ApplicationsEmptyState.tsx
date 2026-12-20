import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import type { IconName } from "@/components/ui/Icon/Icon";

export const EmptyReason = { NoApplications: "no-applications" } as const;
export type EmptyReason = (typeof EmptyReason)[keyof typeof EmptyReason];

type EmptyContent = {
  title: string;
  guidance: string;
  actionLabel: string;
  icon?: IconName;
};

const emptyContent: Record<EmptyReason, EmptyContent> = {
  [EmptyReason.NoApplications]: {
    title: "Nothing here yet",
    guidance: "Add your first application to get started.",
    actionLabel: "New application",
    icon: "plus",
  },
};

export type ApplicationsEmptyStateProps = {
  reason: EmptyReason;
  onAction: () => void;
};

export function ApplicationsEmptyState({ reason, onAction }: ApplicationsEmptyStateProps) {
  const { title, guidance, actionLabel, icon } = emptyContent[reason];
  return (
    <EmptyState title={title} action={{ label: actionLabel, icon, onClick: onAction }}>
      {guidance}
    </EmptyState>
  );
}
