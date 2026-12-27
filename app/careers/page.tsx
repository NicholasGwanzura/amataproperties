import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Clock, CalendarDays, ExternalLink } from "lucide-react";
import { appUrl, company } from "@/config";
import { SectionHead } from "@/components/detail-ui";
import { CONTAINER, Heading, pill } from "@/components/marketing";
import { formatDeadline, getOpenJobs, type Job } from "@/lib/careers";
import { cn } from "@/lib/utils";

export const revalidate = 86400;

/** Follows the open roles, so a closed vacancy stops being advertised in search results. */
export function generateMetadata(): Metadata {
  const [job] = getOpenJobs();
  return {
    title: job ? `Careers | ${job.title} Vacancy` : "Careers",
    description: job
      ? `Join Amata Properties in Harare as a ${job.title}. View the role, requirements and how to apply before ${formatDeadline(job)}.`
      : "Careers at Amata Properties in Harare. See current vacancies, or send your CV for future roles with our real estate team.",
    alternates: { canonical: "/careers" },
  };
}

const EMPLOYMENT_LABEL: Record<Job["employmentType"], string> = {
  FULL_TIME: "Full Time",
  PART_TIME: "Part Time",
  CONTRACTOR: "Contract",
  INTERN: "Internship",
};

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function jobJsonLd(job: Job) {
  const description =
    `<p>${escapeHtml(job.summary)}</p>` +
    `<p><strong>Key Responsibilities</strong></p><ul>${job.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>` +
    `<p><strong>Qualifications and Requirements</strong></p><ul>${job.requirements.map((r) => `<li>${escapeHtml(r.text)}</li>`).join("")}</ul>`;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    datePosted: job.datePosted,
    validThrough: `${job.deadline}T23:59:59+02:00`,
    employmentType: job.employmentType,
    directApply: false,
    url: appUrl("/careers"),
    hiringOrganization: {
      "@type": "Organization",
      name: company.name,
      sameAs: appUrl("/"),
      logo: appUrl("/amata-logo.svg"),
    },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Harare", addressCountry: "ZW" },
    },
  };
}

function JobSection({ job }: { job: Job }) {
  const deadline = formatDeadline(job);
  const mailto = `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;
  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobJsonLd(job)).replace(/</g, "\\u003c") }}
      />
      <div>
        <SectionHead title={job.title}>{job.summary}</SectionHead>
        <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
          {[
            { icon: Clock, label: EMPLOYMENT_LABEL[job.employmentType] },
            { icon: MapPin, label: job.location },
            { icon: CalendarDays, label: `Apply by ${deadline}` },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-[#1a1515]/15 bg-white px-3 py-1.5 text-[#1a1515]">
              <Icon className="size-4 text-brand-red" aria-hidden />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="card-surface p-6">
            <h3 className="title-3">Key Responsibilities</h3>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#1a1515]/80">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-brand-red" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-6">
            <h3 className="title-3">Qualifications &amp; Requirements</h3>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#1a1515]/80">
              {job.requirements.map((r) => (
                <li key={r.text} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-brand-red" aria-hidden />
                  <span className={r.essential ? "font-bold text-[#1a1515]" : undefined}>{r.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-ink p-7 text-white">
          <p className="text-sm font-semibold text-white">How to Apply</p>
          <p className="mt-2 text-lg font-semibold [overflow-wrap:anywhere]">Send your CV to {job.applyEmail}</p>
          <p className="mt-1 text-sm text-white/80">Applications close on {deadline}.</p>
          <a
            href={mailto}
            className={pill("red", "mt-5 focus-visible:outline-white")}
          >
            <Mail className="size-4" aria-hidden /> Email Your CV
          </a>
        </div>
        <p className="mt-6 font-display text-2xl font-semibold">Let&apos;s build a successful career together.</p>
      </div>

      <aside className="lg:sticky lg:top-28">
        <div className="card-surface mx-auto max-w-sm overflow-hidden rounded-2xl">
          <Image
            src={job.poster}
            alt="Amata Properties hiring poster for a Property Negotiator"
            width={1152}
            height={1376}
            className="h-auto w-full"
            sizes="(min-width: 1024px) 360px, 100vw"
          />
        </div>
        <a
          href={job.poster}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-3 flex min-h-11 max-w-sm items-center justify-center gap-2 text-sm font-semibold text-brand-red hover:underline"
        >
          View Full Poster <ExternalLink className="size-4" aria-hidden />
        </a>
      </aside>
    </section>
  );
}

export default function CareersPage() {
  const jobs = getOpenJobs();
  return (
    <main>
      <section className="bg-ink py-12 text-white sm:py-16">
        <div className={CONTAINER}>
          <Heading as="h1" dark title="Build Your Career in Property">
            Work with a growing Zimbabwean real estate team that connects clients to prime property opportunities.
          </Heading>
        </div>
      </section>

      <div className={cn(CONTAINER, "space-y-16 py-14 sm:py-16")}>
        {jobs.length > 0 ? (
          jobs.map((job) => <JobSection key={job.slug} job={job} />)
        ) : (
          <section className="card-surface mx-auto max-w-2xl p-10 text-center">
            <h2 className="title-3">No Open Roles Right Now</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#1a1515]/75">
              We have no vacancies at the moment. You are welcome to send your CV to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand-red hover:underline">{company.email}</a>{" "}
              and we will keep it on file.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
