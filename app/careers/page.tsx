import type { Metadata } from "next";
import Image from "next/image";
import { ClipboardCheck, GraduationCap, Mail, MapPin, Clock, CalendarDays, ExternalLink, Briefcase } from "lucide-react";
import { appUrl, company } from "@/config";
import { SectionHead, IconTile } from "@/components/detail-ui";
import { formatDeadline, getOpenJobs, type Job } from "@/lib/careers";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Careers | Property Negotiator Vacancy",
  description:
    "Join Amata Properties in Harare as a Property Negotiator. View the role, requirements and how to apply before 24 December 2026.",
  alternates: { canonical: "/careers" },
};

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
        <SectionHead eyebrow="Open Role" title={job.title}>{job.summary}</SectionHead>
        <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
          {[
            { icon: Clock, label: EMPLOYMENT_LABEL[job.employmentType] },
            { icon: MapPin, label: job.location },
            { icon: CalendarDays, label: `Apply by ${deadline}` },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f3f1] px-3 py-1.5 text-[#1a1515]">
              <Icon className="size-4 text-brand-red" aria-hidden />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="card-surface p-6">
            <div className="flex items-center gap-3">
              <IconTile><ClipboardCheck className="size-5" aria-hidden /></IconTile>
              <h3 className="font-display text-2xl font-semibold">Key Responsibilities</h3>
            </div>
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
            <div className="flex items-center gap-3">
              <IconTile><GraduationCap className="size-5" aria-hidden /></IconTile>
              <h3 className="font-display text-2xl font-semibold">Qualifications &amp; Requirements</h3>
            </div>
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

        <div className="mt-8 rounded-2xl bg-ink p-7 text-white shadow-xl shadow-black/10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red-on-dark">How to Apply</p>
          <p className="mt-2 text-lg font-semibold">Send your CV to {job.applyEmail}</p>
          <p className="mt-1 text-sm text-white/80">Applications close on {deadline}.</p>
          <a
            href={mailto}
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-red px-5 text-sm font-semibold text-white transition hover:opacity-90"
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
          className="mx-auto mt-3 flex max-w-sm items-center justify-center gap-2 text-sm font-semibold text-brand-red hover:underline"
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
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red-on-dark">
            <span className="h-px w-7 bg-brand-red-on-dark" />Careers at Amata
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold leading-[1.03] tracking-tight sm:text-6xl">Build Your Career in Property</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Work with a growing Zimbabwean real estate team that connects clients to prime property opportunities.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:py-16">
        {jobs.length > 0 ? (
          jobs.map((job) => <JobSection key={job.slug} job={job} />)
        ) : (
          <section className="card-surface mx-auto max-w-2xl p-10 text-center">
            <span className="mx-auto mb-4 block w-fit"><IconTile><Briefcase className="size-5" aria-hidden /></IconTile></span>
            <h2 className="font-display text-3xl font-semibold">No Open Roles Right Now</h2>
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
