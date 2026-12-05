export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { ArrowRight, Building2, CheckCircle2, ClipboardList, CreditCard, Handshake, MapPin, TrendingUp } from "lucide-react";
import { DevelopmentCard } from "@/components/development-card";
import { HomeHero } from "@/components/home-hero";
import { ButtonLink, SectionTitle } from "@/components/ui";
import { getAllDevelopments } from "@/lib/db/queries/developments";
import { ListingCard } from "@/components/listing-card";
import { LISTINGS } from "@/lib/listings";
import { SERVICES } from "@/lib/services";
import Link from "next/link";

const HOME_TITLE = "Residential Stands for Sale in Harare & Zimbabwe | Amata Properties";
const HOME_DESCRIPTION =
  "Buy residential stands in established and emerging developments across Harare and Zimbabwe. Clear pricing, local expertise and support from enquiry to handover. Talk to Amata Properties today.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Amata Properties",
    locale: "en_ZW",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Amata Properties – residential stands in Zimbabwe" }],
  },
};

export default async function HomePage() {
  // Keep the public marketing page usable in local development before a
  // database has been configured. The admin and transactional areas still
  // require DATABASE_URL, but an empty property list is a valid public state.
  let developments = [] as Awaited<ReturnType<typeof getAllDevelopments>>;
  try {
    developments = await getAllDevelopments();
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Unable to load developments; rendering the empty state.", error);
    }
  }

  const dbSlugs = new Set(developments.map((d) => d.slug));
  const listings = LISTINGS.filter((l) => !dbSlugs.has(l.slug)).slice(0, 3);
  const cardCount = developments.length + listings.length;

  const availableStands = developments.reduce((sum, d) => sum + d.stands.filter((s) => s.status === "AVAILABLE").length, 0);

  return (
    <main>
      <HomeHero />

      {/* ── Services ── */}
      <section id="services" className="relative overflow-hidden border-b bg-[#f7f3f1] py-16 text-[#1a1515] sm:py-24">
        <div className="pointer-events-none absolute -right-20 top-12 size-72 rounded-full bg-[#DB1F26]/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB1F26]">01 — The Amata Brief</p>
              <h2 className="font-display mt-3 max-w-2xl text-4xl font-semibold leading-[1] tracking-[-0.05em] sm:text-6xl">Connecting You to<br /><span className="text-[#DB1F26]">Prime Opportunities.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#1a1515]/70">Your trusted real estate partner in Zimbabwe, connecting people to quality property opportunities for living, business and investment.</p>
          </div>
          <div className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map(({ slug, icon: Icon, title, short, action }) => (
              <Link key={slug} href={`/services#${slug}`} className="scroll-reveal group card-surface card-interactive flex flex-col p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold leading-snug">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#1a1515]/65">{short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red">{action} <ArrowRight className="size-3 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── At a glance ── */}
      <section className="border-b bg-white shadow-sm">
        <div className={`mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 ${availableStands > 0 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
          {[
            { icon: Building2, label: "Property Types", value: "Living, Business & Investment" },
            { icon: MapPin, label: "Based In", value: "Harare" },
            // A "0 available" stat reads as "nothing for sale"; only show it when there is stock.
            ...(availableStands > 0 ? [{ icon: TrendingUp, label: "Available stands", value: String(availableStands), highlight: true }] : []),
            { icon: Handshake, label: "We Work With", value: "Buyers, Sellers & Developers" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                <stat.icon className="size-5" />
              </span>
              <div>
                <p className={stat.highlight ? "text-xl font-semibold leading-tight text-primary" : "text-xl font-semibold leading-tight"}>
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Developments Grid ── */}
      <section id="developments" className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionTitle serif eyebrow="02 — Land & Stands" title="Explore Property Opportunities">
            Browse residential developments and stands, with development information and a team ready to explain the next steps.
          </SectionTitle>
        </div>
        {cardCount === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-20 text-center">
            <Building2 className="mb-4 size-10 text-muted-foreground/40" />
            <p className="text-lg font-semibold text-muted-foreground">No Developments Listed Yet</p>
            <p className="mt-1 text-sm text-muted-foreground/70">Check back soon. New developments will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => <ListingCard key={listing.slug} listing={listing} />)}
            {developments.map((development) => <DevelopmentCard key={development.id} development={development} />)}
          </div>
        )}
      </section>

      {/* ── Property Journey ── */}
      <section className="border-y bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">03 — How We Work</p>
            <h2 className="font-display text-4xl font-semibold leading-[1] tracking-[-0.05em] sm:text-6xl">A Clearer Path<br />to Your Next Move.</h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
              From first conversation to completion, with the right specialist alongside you at every step.
            </p>
          </div>

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {/* Connector line (desktop) */}
            <div className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-border lg:block" />

            {[
              {
                step: "01",
                icon: MapPin,
                title: "Understand",
                desc: "We take time to understand your needs and investment objectives.",
                tag: "Client-Centred",
                color: "bg-ink text-white",
                dot: "bg-primary",
              },
              {
                step: "02",
                icon: ClipboardList,
                title: "Advise",
                desc: "We explain relevant property information and acquisition steps.",
                tag: "Transparent Information",
                color: "bg-[#efe7e1] text-primary",
                dot: "bg-primary",
              },
              {
                step: "03",
                icon: Building2,
                title: "Connect",
                desc: "We connect clients and developers with suitable opportunities.",
                tag: "Quality Opportunities",
                color: "bg-primary text-white",
                dot: "bg-ink",
              },
              {
                step: "04",
                icon: CreditCard,
                title: "Facilitate",
                desc: "We help move enquiries and property transactions forward.",
                tag: "Professional Service",
                color: "bg-[#efe7e1] text-primary",
                dot: "bg-primary",
              },
              {
                step: "05",
                icon: Handshake,
                title: "Build Relationships",
                desc: "We aim to create lasting value for clients and partners.",
                tag: "Long-Term Value",
                color: "bg-ink text-white",
                dot: "bg-primary",
              },
            ].map(({ step, icon: Icon, title, desc, tag, color, dot }) => (
              <div key={step} className="scroll-reveal relative flex flex-col items-center text-center">
                {/* Step circle */}
                <div className={`relative z-10 mb-5 grid size-20 place-items-center rounded-full border-4 border-background shadow-md ${color}`}>
                  <Icon className="size-8" />
                  <span className={`absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full text-[11px] font-semibold text-white shadow ${dot}`}>
                    {step.replace("0", "")}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <CheckCircle2 className="size-3.5" />
                  {tag}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <ButtonLink href="/contact" className="rounded-full px-7 shadow-md hover:shadow-lg">
              Talk to Our Team <ArrowRight className="ml-2 size-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section id="reserve" className="relative overflow-hidden bg-[#DB1F26] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full border-[48px] border-white/10" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] opacity-80">04 — Begin Here</p>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-[1] tracking-[-0.05em] sm:text-6xl">Ready for a Better Move?</h2>
            <p className="mt-2 text-base leading-7 opacity-85">
              Tell us what you are looking for. We connect buyers, investors, sellers, and developers with property opportunities.
            </p>
          </div>
          <ButtonLink
            href="/contact"
            className="h-12 shrink-0 rounded-full bg-ink px-6 text-white shadow-lg shadow-black/20 hover:shadow-xl"
          >
            Contact Amata <ArrowRight className="ml-2 size-4" />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
