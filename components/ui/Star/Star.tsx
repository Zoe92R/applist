import { Button } from "@/components/ui/Button/Button";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon/Icon";

export type StarProps = {
  starred: boolean;
  onStarredChange: (starred: boolean) => void;
  label: string;
  className?: string;
};

export function Star({ starred, onStarredChange, label, className }: StarProps) {
  return (
    <Button
      variant="icon"
      aria-label={label}
      aria-pressed={starred}
      onClick={() => onStarredChange(!starred)}
      className={cn("group/star rounded-full enabled:hover:bg-transparent", className)}
    >
      <Icon
        name="star"
        filled={starred}
        className={cn(
          "text-current transition-colors duration-75 group-hover/star:text-star-600",
          !starred && "group-hover/star:fill-star-500/20",
        )}
      />
    </Button>
  );
}
