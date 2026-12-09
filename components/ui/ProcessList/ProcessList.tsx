import { cn } from "@/components/ui/cn";
import { StepState, stepStates, type ProcessStep } from "@/lib/process";

const row = "flex min-h-6 items-center gap-2 text-sm";

const states: Record<StepState, { text: string; dot: string; label: string }> = {
  [StepState.Done]: { text: "text-neutral-600", dot: "bg-success-700", label: "completed" },
  [StepState.Current]: {
    text: "font-medium text-neutral-900",
    dot: "bg-neutral-900",
    label: "current step",
  },
  [StepState.Pending]: { text: "text-neutral-600", dot: "bg-neutral-400", label: "not started" },
};

export type ProcessListProps = {
  steps: ProcessStep[];
  className?: string;
};

export function ProcessList({ steps, className = "" }: ProcessListProps) {
  const stepState = stepStates(steps);
  return (
    <ol className={cn("flex flex-col gap-1", className)}>
      {steps.map((step, i) => {
        const style = states[stepState[i]];
        return (
          <li
            key={i}
            aria-current={stepState[i] === StepState.Current ? "step" : undefined}
            className={`${row} ${style.text}`}
          >
            <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${style.dot}`} />
            {step.name}
            <span className="sr-only">, {style.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
