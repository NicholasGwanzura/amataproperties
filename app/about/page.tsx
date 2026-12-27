import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, Building2, Check, Eye, Handshake, HardHat, House, KeyRound, Lightbulb, MapPin, MessageCircle, ShieldCheck, Tag, TrendingUp, type LucideIcon } from "lucide-react";
import { CONTAINER, Heading, pill, PillLink, SitePlanPattern } from "@/components/marketing";
import { waLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Amata Properties connects buyers, investors, sellers, and developers to residential property opportunities in Zimbabwe.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Integrity",
    icon: ShieldCheck,
    desc: "We conduct our business honestly and responsibly.",
  },
  {
    title: "Professionalism",
    icon: BriefcaseBusiness,
    desc: "We maintain high standards in our communication, service, and conduct.",
  },
  {
    title: "Transparency",
    icon: Eye,
    desc: "We provide clear, relevant property information to support informed decisions.",
  },
  {
    title: "Excellence",
    icon: Award,
    desc: "We continuously seek to improve the quality of our service.",
  },
  {
    title: "Innovation",
    icon: Lightbulb,
    desc: "We embrace modern technology and digital marketing to improve the property experience.",
  },
  {
    title: "Relationships",
    icon: Handshake,
    desc: "We believe lasting relationships are the foundation of a successful real estate business.",
  },
];

const clients: { label: string; icon: LucideIcon }[] = [
  { label: "First-Time Home Buyers", icon: KeyRound },
  { label: "Families Looking to Build Homes", icon: House },
  { label: "Property and Diaspora Investors", icon: TrendingUp },
  { label: "Land and Property Buyers", icon: MapPin },
  { label: "Property Developers", icon: HardHat },
  { label: "Corporate and Institutional Clients", icon: Building2 },
  { label: "Property Owners Seeking to Sell", icon: Tag },
];

const missionPoints = [
  "Residential property, land and stand sales",
  "Commercial, industrial and investment property",
  "Clear information about pricing, terms, and documentation",
  "Professional support for clients and developer partners",
];

export default function AboutPage() {
  return (
    <main>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] overflow-hidden bg-ink">
        <Image
          src="/developments/charles-prince-2.jpg"
          alt="Road and site works underway at Charles Prince Industrial Park, Harare"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(13,11,12,.9)_0%,rgba(13,11,12,.72)_45%,rgba(13,11,12,.1)_100%)]" />

        <div className={cn(CONTAINER, "relative flex min-h-[60vh] flex-col justify-end pb-12 pt-24 text-white")}>
          <Heading as="h1" title="Connecting You to Prime Property Opportunities" />
          <p className="mt-4 max-w-xl text-base leading-7 text-white sm:text-lg sm:leading-8">
            Amata Properties Private Limited is a Zimbabwean real-estate company connecting
            individuals, families, investors, and businesses with quality property opportunities.
          </p>
        </div>
      </section>

      {/* ── Who we serve ─────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className={CONTAINER}>
          <h2 className="title-2">Who We Serve</h2>
          {/* 1px gaps over a tinted background draw the dividers; the link fills the eighth cell. */}
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-[#1a1515]/10 bg-[#1a1515]/10 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {clients.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-4 bg-white p-5 sm:min-h-40 sm:flex-col sm:items-start sm:justify-between sm:p-6">
                <Icon className="size-6 shrink-0 text-brand-red" strokeWidth={1.75} aria-hidden />
                <span className="text-balance text-base font-semibold leading-6 text-[#1a1515] sm:text-lg">{label}</span>
              </li>
            ))}
            <li className="bg-brand-red">
              <Link
                href="/contact"
                className="group flex h-full items-center justify-between gap-4 p-5 text-white transition-colors hover:bg-[#c41b22] focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:min-h-40 sm:flex-col-reverse sm:items-start sm:p-6"
              >
                <span className="text-balance text-base font-semibold leading-6 sm:text-lg">Tell Us What You Need</span>
                <ArrowRight className="size-6 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────────────── */}
      <section>
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-[min(640px,75svh)]">
          <Image
            src="/photos/site-plan-on-stand.jpg"
            alt="Two buyers looking over a site plan with a consultant on an open stand"
            fill
            className="object-cover lg:object-[center_20%]"
            sizes="100vw"
          />
        </div>
        <div className={cn(CONTAINER, "grid gap-10 py-12 sm:py-16 lg:grid-cols-[3fr_2fr] lg:gap-20 lg:py-20")}>
          <Heading title="Connecting People to Property Opportunities">
            We connect people to property opportunities through professional service,
            transparent information, and market-driven real estate solutions. Our aim is to
            create long-term value for clients, development partners, and stakeholders. Our
            client-centred approach combines local market knowledge with strategic marketing
            and clear communication.
          </Heading>
          <div className="lg:pt-2">
            <ul className="space-y-4">
              {missionPoints.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base font-medium leading-6">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-red" aria-hidden /> {item}
                </li>
              ))}
            </ul>
            <PillLink href="/services" className="mt-8">
              Explore Our Services <ArrowRight className="size-4" />
            </PillLink>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────── */}
      <section className="border-t bg-white py-16 sm:py-20">
        <div className={cn(CONTAINER, "grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16")}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[600px]">
            <Image
              src="/photos/layout-plan-review.jpg"
              alt="Three professionals reviewing a development layout plan"
              fill
              className="object-cover object-[96%_center]"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
          <div className="lg:self-center">
            <Heading title="What We Stand For">
              Buying property is a big decision. These six values guide how we treat every client and partner.
            </Heading>
            <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {values.map(({ title, desc, icon: Icon }) => (
                <div key={title}>
                  <dt className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                    <Icon className="size-6 shrink-0 text-brand-red" strokeWidth={1.75} aria-hidden />
                    {title}
                  </dt>
                  <dd className="mt-2 text-pretty text-base leading-7 text-[#1a1515]/75">{desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t bg-white py-14 sm:py-16">
        <div className={cn(CONTAINER, "grid gap-6 md:grid-cols-[0.65fr_1.35fr] md:items-start")}>
          <h2 className="title-3">Our Regulatory Commitment</h2>
          <p className="max-w-3xl text-base leading-7 text-foreground">
            Amata Properties is committed to operating in accordance with applicable regulations
            and professional standards for estate agency practice in Zimbabwe. The Estate Agents
            Council (EAC) is the statutory body responsible for regulating estate agency practice.
            We support continuous professional development and compliance among our property professionals,
            including the EAC&apos;s requirement that, from 1 January 2027, firms employ negotiators who have
            passed or are exempt from its Negotiators Programme.
          </p>
        </div>
      </section>

      {/* ── Vision and commitment ────────────────────────────────────── */}
      <section className="bg-ink py-16 text-white sm:py-24">
        <div className={cn(CONTAINER, "grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-20")}>
          <div>
            <h2 className="text-base font-semibold text-white/70">Our Vision</h2>
            <p className="mt-5 text-pretty text-[clamp(1.625rem,2.9vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.03em]">
              To become a trusted, recognised real estate brand in Zimbabwe, known for professionalism, integrity, innovation, and access to quality property opportunities.
            </p>
          </div>
          <div className="border-t-2 border-brand-red pt-6">
            <h2 className="text-xl font-semibold tracking-tight">Our Commitment</h2>
            <p className="mt-3 text-pretty text-base leading-7 text-white/80">
              We are building a property platform where buyers, investors, sellers, and developers can connect through professional service and transparent information.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-brand-red py-16 text-white sm:py-20">
        <SitePlanPattern />
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="title-2">Ready for Your Next Move?</h2>
          <p className="mt-4 text-base leading-7 text-white">
            Tell us what you need and let our team help you find the right way forward.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillLink href="/contact" variant="ink">
              Contact Amata <ArrowRight className="size-4" />
            </PillLink>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={pill("outline-dark")}>
              <MessageCircle className="size-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
