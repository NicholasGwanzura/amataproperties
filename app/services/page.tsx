import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionTitle } from "@/components/ui";
import { SERVICES, SERVICES_SUMMARY } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: `Amata Properties offers ${SERVICES_SUMMARY} across Harare and Zimbabwe.`,
  alternates: { canonical: "/services" },
};

const services = SERVICES.map((service, index) => ({ ...service, number: String(index + 1).padStart(2, "0") }));

const support = [
  "Understand your needs and objectives",
  "Advise with relevant property information",
  "Connect you to suitable opportunities",
  "Facilitate clear next steps and transactions",
  "Build lasting client and developer relationships",
];

export default function ServicesPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full border-[52px] border-[#DB1F26]/25" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-8">
          <div>
            <p className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-red-on-dark"><span className="h-px w-8 bg-[#DB1F26]" />Amata Services</p>
            <h1 className="font-display max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.06em] sm:text-7xl lg:text-8xl">Property,<br /><span className="text-white">Thoughtfully Handled.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg">Your trusted real estate partner in Zimbabwe, connecting people to quality property opportunities for living, business and investment.</p>
          </div>
          <div className="border-l border-white/15 pl-6 lg:mb-2 lg:pl-8">
            <p className="text-sm font-semibold text-white">Connecting You to Prime Property Opportunities</p>
            <p className="mt-3 text-sm leading-6 text-white/70">Professional service and transparent information for buyers, investors, sellers, and development partners.</p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#DB1F26] transition hover:text-white">Share Your Brief <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:py-28 lg:px-8">
        <SectionTitle serif eyebrow="Our Specialisation" title="Five Ways We Connect You to Property Opportunity.">
          We work with clients and development partners to make property opportunities easier to understand, find, and act on.
        </SectionTitle>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map(({ slug, number, icon: Icon, title, kicker, description, href, action }) => (
            <article key={slug} id={slug} className="scroll-reveal group card-surface card-interactive relative scroll-mt-32 p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4"><span className="text-[11px] font-semibold tracking-[0.2em] text-brand-red">{number}</span><span className="grid size-11 place-items-center rounded-xl bg-brand-red/10 text-brand-red"><Icon className="size-5" /></span></div>
              <p className="mt-12 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{kicker}</p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.04em]">{title}</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{description}</p>
              <Link href={href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-red">{action}<ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">The Way We Work</p><h2 className="font-display text-4xl font-semibold leading-[1] tracking-[-0.05em] sm:text-6xl">Less Noise.<br />More Direction.</h2></div>
          <div className="grid gap-0 border-t border-[#1a1515]/15">{support.map((item, index) => <div key={item} className="flex items-center gap-5 border-b border-[#1a1515]/15 py-5"><span className="text-xs font-semibold text-primary">0{index + 1}</span><Check className="size-4 text-primary" /><p className="text-base font-medium text-[#1a1515]">{item}</p></div>)}</div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#DB1F26] py-20 text-white sm:py-24"><div className="pointer-events-none absolute -right-20 -top-28 size-96 rounded-full border-[48px] border-white/10" /><div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 md:flex-row md:items-end md:justify-between"><div><p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">Let&apos;s Connect</p><h2 className="font-display mt-3 max-w-2xl text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-6xl">Connecting You to Your Next Property Opportunity.</h2></div><Link href="/contact" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-neutral-900">Contact Amata <ArrowRight className="size-4" /></Link></div></section>
    </main>
  );
}
