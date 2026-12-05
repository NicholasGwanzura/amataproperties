import type { Metadata } from "next";
import { ArrowRight, Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "./_form";
import { company, SALES_LINES, waLink } from "@/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Amata Properties in Harare about residential property sales, land and stand sales, commercial and industrial property, development partnerships and investment opportunities.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b bg-ink py-20 text-white sm:py-28">
        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(#DB1F26 1px, transparent 1px), linear-gradient(90deg, #DB1F26 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glows */}
        <div className="pointer-events-none absolute -left-32 top-0 h-[400px] w-[400px] rounded-full bg-primary/25 blur-[100px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-[80px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-white">
            <Building2 className="size-4 text-primary" />
            Get in Touch
          </p>
          <h1 className="font-display max-w-2xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl">
            Let&apos;s Make Your<br className="hidden sm:block" />
            <span className="text-brand-red-on-dark"> Next Move.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/80">
            Tell us what property opportunity you are seeking, selling, or marketing. We&apos;ll help
            clarify the relevant information and next steps.
          </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DB1F26]">Visit the Amata Office</p>
            <p className="mt-4 text-2xl font-semibold leading-tight">Amata Properties</p>
            <p className="mt-3 text-sm leading-6 text-white/75">{company.address}</p>
            <a href={`tel:${company.phone1Tel}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#DB1F26]">
              <Phone className="size-4 text-[#DB1F26]" /> {company.phone1}
            </a>
          </div>
        </div>
      </section>

      {/* ── Contact Cards ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:[&>*]:flex lg:[&>*]:flex-col">

          {/* Address */}
          <a
            href={company.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="scroll-reveal group card-surface card-interactive flex flex-col p-6"
          >
            {/* Icon */}
            <span className="grid size-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
              <MapPin className="size-5" />
            </span>

            {/* Content */}
            <div className="mt-5 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Office
              </p>
              <p className="mt-2 font-semibold leading-snug">{company.address}</p>
            </div>

            {/* Action */}
            <span className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              Get Directions
              <ArrowRight className="size-3 transition group-hover:translate-x-0.5" />
            </span>
          </a>

          {/* Phone */}
          <div className="scroll-reveal card-surface flex flex-col p-6">
            {/* Icon */}
            <span className="grid size-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
              <Phone className="size-5" />
            </span>

            {/* Content */}
            <div className="mt-5 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Call Us
              </p>
              <ul className="mt-2 space-y-2">
                {SALES_LINES.map(({ number, href }) => (
                  <li key={number}>
                    <a
                      href={href}
                      className="group/num flex items-center gap-1.5 text-sm font-semibold transition hover:text-primary"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" />
                      {number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action */}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 transition hover:text-emerald-700"
            >
              <MessageCircle className="size-3.5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Email */}
          <a
            href={`mailto:${company.email}`}
            className="scroll-reveal group card-surface card-interactive flex flex-col p-6"
          >
            {/* Icon */}
            <span className="grid size-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
              <Mail className="size-5" />
            </span>

            {/* Content */}
            <div className="mt-5 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Email
              </p>
              <div className="mt-2 space-y-1.5">
                <p className="break-all text-sm font-semibold">{company.email}</p>
              </div>
            </div>

            {/* Action */}
            <span className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              Send Email
              <ArrowRight className="size-3 transition group-hover:translate-x-0.5" />
            </span>
          </a>

          {/* What we do */}
          <div className="scroll-reveal card-surface flex flex-col p-6">
            {/* Icon */}
            <span className="grid size-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
              <Building2 className="size-5" />
            </span>

            {/* Content */}
            <div className="mt-5 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Our Focus
              </p>
              <p className="mt-2 text-sm font-semibold leading-6">Homes, land and stands, commercial property, development partnerships and investment.</p>
            </div>

            {/* Action */}
            <p className="mt-6 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" />
              Your trusted real estate partner in Zimbabwe
            </p>
          </div>

        </div>
      </section>

      {/* ── Enquiry Form ───────────────────────────────────────────────── */}
      <section className="border-t bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <ContactForm />
        </div>
      </section>

      {/* ── Map embed ──────────────────────────────────────────────────── */}
      <section className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                Find Us
              </p>
              <h2 className="mt-1 text-xl font-semibold">{company.address}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Contact us about homes, land and stands, commercial property, development partnerships or investment.
              </p>
            </div>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Open in Google Maps <ArrowRight className="size-4" />
            </a>
          </div>

          {/* Map iframe */}
          <div className="mt-6 overflow-hidden rounded-2xl border shadow-sm">
            <iframe
              title="Amata Properties office location"
              src="https://maps.google.com/maps?q=50%20Greendale%20Avenue%2C%20Greendale%2C%20Harare%2C%20Zimbabwe&output=embed"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
