import type { ProcessStep } from "@/lib/process";


export const ApplicationStatus = {
  Applied: "Applied",
  Interviewing: "Interviewing",
  Offer: "Offer",
  Rejected: "Rejected",
  Withdrawn: "Withdrawn",
} as const;

export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus];

export function isInactive(status: ApplicationStatus) {
  return status === ApplicationStatus.Rejected || status === ApplicationStatus.Withdrawn;
}

export type ScheduledStep = {
  name: string;
  date: string;
  interviewer?: string;
};

export type Application = {
  id: string;
  company: string;
  role: string;
  starred: boolean;
  workMode?: string;
  status: ApplicationStatus;
  techStack: string[];
  nextStep?: ScheduledStep;
  postingUrl?: string;
  about?: string;
  appliedVia?: string;
  process: ProcessStep[];
};
