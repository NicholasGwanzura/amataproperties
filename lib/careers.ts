import { company } from "@/config";

export type JobRequirement = { text: string; essential?: boolean };

export type Job = {
  slug: string;
  title: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN";
  location: string;
  summary: string;
  /** Last day to apply, ISO date (YYYY-MM-DD), end of day Africa/Harare (UTC+2). */
  deadline: string;
  datePosted: string;
  applyEmail: string;
  poster: string;
  responsibilities: string[];
  requirements: JobRequirement[];
};

export const JOBS: Job[] = [
  {
    slug: "property-negotiator",
    title: "Property Negotiator",
    employmentType: "FULL_TIME",
    location: "Harare, Zimbabwe",
    summary: "Join our dynamic team and be part of a leading real estate company in Zimbabwe.",
    deadline: "2026-12-24",
    datePosted: "2026-12-05",
    applyEmail: company.email,
    poster: "/careers/property-negotiator.jpg",
    responsibilities: [
      "Market and sell company property listings and developments.",
      "Generate and manage leads, conduct property viewings and client meetings.",
      "Provide professional advice and guide clients through the sales process.",
      "Build and maintain strong client relationships to achieve sales targets.",
      "Prepare sales documentation and ensure smooth transaction follow-up.",
    ],
    requirements: [
      { text: "5 O' Levels, including English and Mathematics." },
      { text: "Diploma or Degree in Real Estate, Property Management, Sales & Marketing or Business Administration (an advantage)." },
      { text: "EAC Negotiators Programme completed or willingness to enrol." },
      { text: "Previous sales experience (real estate experience an added advantage)." },
      { text: "Own vehicle and laptop.", essential: true },
      { text: "Valid Class 4 driver's licence." },
      { text: "Excellent communication, negotiation and client relationship skills." },
      { text: "Computer literacy and social media marketing skills." },
      { text: "Target-driven, professional and self-motivated." },
    ],
  },
];

/** End of the deadline day in Africa/Harare (UTC+2, no DST). */
function deadlineEnd(job: Job): number {
  return new Date(`${job.deadline}T23:59:59+02:00`).getTime();
}

export function isJobOpen(job: Job, now: Date = new Date()): boolean {
  return now.getTime() <= deadlineEnd(job);
}

export function getOpenJobs(now: Date = new Date()): Job[] {
  return JOBS.filter((job) => isJobOpen(job, now));
}

export function formatDeadline(job: Job): string {
  const [y, m, d] = job.deadline.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, d)).toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
  return `${d} ${month} ${y}`;
}
