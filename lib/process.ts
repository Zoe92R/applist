export const MAX_PROCESS_STEPS = 10;

export type ProcessStep = {
  name: string;
  done: boolean;
};

export const StepState = {
  Done: "done",
  Current: "current",
  Pending: "pending",
} as const;

export type StepState = (typeof StepState)[keyof typeof StepState];

export function canAddStep(steps: ProcessStep[]): boolean {
  return steps.length < MAX_PROCESS_STEPS;
}

export function stepStates(steps: ProcessStep[]): StepState[] {
  const current = steps.findIndex((step) => !step.done);
  return steps.map((step, i) =>
    step.done ? StepState.Done : i === current ? StepState.Current : StepState.Pending,
  );
}
