import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CONTAINER, Heading, pill } from "@/components/marketing";
import { ContactForm } from "./_form";
import { company, SALES_LINES, waLink } from "@/config";
import { cn } from "@/lib/utils";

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
      <section className="bg-ink py-10 text-white sm:py-14">
        <div className={CONTAINER}>
          <Heading as="h1" dark title="Let's Make Your Next Move.">
            Tell us what property opportunity you are seeking, selling, or marketing. We&apos;ll help
            clarify the relevant information and next steps.
          </Heading>
        </div>
      </section>

      {/* ── Enquiry form and contact details ─────────────────────────── */}
      <section className="py-10 sm:py-16">
        <div className={cn(CONTAINER, "grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16")}>
          {/* First in the DOM so it leads on mobile; placed on the right on large screens. */}
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <h2 className="title-3 mb-5">Tell Us What You&apos;re Looking For</h2>
            <ContactForm />
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <h2 className="title-3 mb-5">Contact Details</h2>
            <dl className="divide-y divide-[#1a1515]/15 border-y border-[#1a1515]/15">
              <div className="py-5">
                <dt className="text-sm font-semibold text-muted-foreground">Office</dt>
                <dd className="mt-1">
                  <p className="text-base leading-7">{company.address}</p>
                  <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-red underline-offset-4 hover:underline">
                    Get Directions <ArrowRight className="size-4" />
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm font-semibold text-muted-foreground">Call Us</dt>
                <dd className="mt-1">
                  <ul>
                    {SALES_LINES.map(({ number, href }) => (
                      <li key={number}>
                        <a href={href} className="inline-flex min-h-11 items-center text-base font-semibold hover:text-brand-red">{number}</a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm font-semibold text-muted-foreground">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center break-all text-base font-semibold hover:text-brand-red">{company.email}</a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm font-semibold text-muted-foreground">WhatsApp</dt>
                <dd className="mt-3">
                  <a href={waLink()} target="_blank" rel="noopener noreferrer" className={pill("red", "bg-emerald-700 hover:bg-emerald-800")}>
                    <MessageCircle className="size-4" /> Chat on WhatsApp
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ── Map embed ──────────────────────────────────────────────────── */}
      <section className="border-t">
        <div className={cn(CONTAINER, "py-12")}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="title-3">{company.address}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Contact us about homes, land and stands, commercial property, development partnerships or investment.
              </p>
            </div>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={pill("outline", "shrink-0 self-start sm:self-auto")}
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
