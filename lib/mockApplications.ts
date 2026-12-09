import { ApplicationStatus, type Application } from "@/lib/applications";
import { toISODate } from "@/lib/dates";

// Sample data for stories and local development. Dates are relative to today so the
// "Today" and "Overdue" states always show up, whenever the story is opened.

function daysFromToday(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

const base = [
  {
    company: "Acme Corp",
    role: "Senior Frontend Engineer",
    workMode: "Remote",
    status: ApplicationStatus.Interviewing,
    techStack: ["React", "TypeScript", "Next.js", "GraphQL"],
    nextStep: { name: "Tech interview", date: daysFromToday(3), interviewer: "Dana Levi" },
    postingUrl: "https://example.com/jobs/acme",
    about: "Design-system team building the core product UI for a B2B analytics platform.",
    appliedVia: "LinkedIn",
    steps: [true, false, false],
  },
  {
    company: "Northwind",
    role: "Full-stack Developer",
    workMode: "Hybrid",
    status: ApplicationStatus.Applied,
    techStack: ["React", "Node.js", "PostgreSQL"],
    nextStep: { name: "HR screen", date: daysFromToday(0), interviewer: "Maya Cohen" },
    postingUrl: "https://example.com/jobs/northwind",
    about: "Internal tools for logistics. Small team, owns features end to end.",
    appliedVia: "Company site",
    steps: [false, false, false],
  },
  {
    company: "Globex",
    role: "Frontend Developer",
    workMode: "On-site",
    status: ApplicationStatus.Interviewing,
    techStack: ["React", "Redux"],
    nextStep: { name: "Home task", date: daysFromToday(-2) },
    postingUrl: "https://example.com/jobs/globex",
    about: "Consumer web app with a large legacy React codebase being migrated to TypeScript.",
    appliedVia: "Referral",
    steps: [true, true, false, false],
  },
  {
    company: "Initech",
    role: "React Engineer",
    workMode: "Remote",
    status: ApplicationStatus.Offer,
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Storybook"],
    postingUrl: "https://example.com/jobs/initech",
    about: "Product engineering for a fintech dashboard.",
    appliedVia: "LinkedIn",
    steps: [true, true, true],
  },
  {
    company: "Umbrella Labs",
    role: "Frontend Engineer",
    workMode: "Hybrid",
    status: ApplicationStatus.Rejected,
    techStack: ["Vue", "TypeScript"],
    postingUrl: "https://example.com/jobs/umbrella",
    about: "Healthcare scheduling product.",
    appliedVia: "Indeed",
    steps: [true, false],
  },
  {
    company: "Hooli",
    role: "UI Engineer",
    workMode: "Remote",
    status: ApplicationStatus.Withdrawn,
    techStack: [],
    about: "",
    appliedVia: "",
    steps: [false, false],
  },
] as const;

const stepNames = ["HR screen", "Tech interview", "Home task", "Final interview"];

/** Six realistic applications covering every status and cell state. */
export const mockApplications: Application[] = base.map((application, i) => ({
  id: `app-${i + 1}`,
  company: application.company,
  role: application.role,
  starred: i % 2 === 0,
  workMode: application.workMode,
  status: application.status,
  techStack: [...application.techStack],
  nextStep: "nextStep" in application ? { ...application.nextStep } : undefined,
  postingUrl: "postingUrl" in application ? application.postingUrl : undefined,
  about: application.about,
  appliedVia: application.appliedVia,
  process: application.steps.map((done, stepIndex) => ({ name: stepNames[stepIndex], done })),
}));

/** `count` applications, for testing pagination. */
export function manyApplications(count: number): Application[] {
  return Array.from({ length: count }, (_, i) => {
    const source = mockApplications[i % mockApplications.length];
    return {
      ...source,
      id: `many-${i + 1}`,
      company: `${source.company} ${Math.floor(i / mockApplications.length) + 1}`,
      nextStep: source.nextStep ? { ...source.nextStep, date: daysFromToday((i % 14) - 4) } : undefined,
    };
  });
}
