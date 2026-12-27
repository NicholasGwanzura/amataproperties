import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { BLEED_TEXT_LEFT, BLEED_TEXT_RIGHT, CONTAINER, Heading, PillLink, SitePlanPattern } from "@/components/marketing";
import { SERVICES, SERVICES_SUMMARY, type Service } from "@/lib/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: `Amata Properties offers ${SERVICES_SUMMARY} across Harare and Zimbabwe.`,
  alternates: { canonical: "/services" },
};

const PHOTOS: Record<string, { src: string; alt: string; position?: string }> = {
  "residential-property-sales": { src: "/photos/house-keys.jpg", alt: "House keys being handed over beside a rolled site plan" },
  "land-and-stand-sales": { src: "/photos/site-plan-on-stand.jpg", alt: "Two buyers looking over a site plan with a consultant on an open stand" },
  "commercial-and-industrial-property": { src: "/photos/industrial-park.jpg", alt: "Aerial view of warehouses and open plots in an industrial park" },
  "property-marketing-and-development-partnerships": { src: "/photos/layout-plan-review.jpg", alt: "Three professionals reviewing a development layout plan", position: "object-right" },
  "real-estate-investment-opportunities": { src: "/photos/modern-home.jpg", alt: "Modern family home with a landscaped garden and paved driveway", position: "object-right" },
};

/** Each row's text, split from the service description so it can be scanned. */
const DETAILS: Record<string, { lead: string; points: string[] }> = {
  "residential-property-sales": {
    lead: "Whether you are buying or selling a home, we guide you from first conversation to completion.",
    points: ["Quality homes for buyers", "Serious, qualified buyers for sellers", "One team throughout the sale"],
  },
  "land-and-stand-sales": {
    lead: "Residential stands and land in established and emerging developments across Zimbabwe.",
    points: ["Clear pricing", "Payment structures explained", "Clear information on documentation"],
  },
  "commercial-and-industrial-property": {
    lead: "We help businesses and investors find, buy and sell commercial and industrial property.",
    points: ["Offices and retail space", "Warehousing", "Industrial land"],
  },
  "property-marketing-and-development-partnerships": {
    lead: "We partner with developers and landowners to market and sell their developments.",
    points: ["Digital campaigns and social media", "Photography and video", "A focus on enquiries and sales"],
  },
  "real-estate-investment-opportunities": {
    lead: "We connect investors with property opportunities and help them understand the details before they commit.",
    points: ["Property for income", "Property for long-term growth", "Clear details before you commit"],
  },
};

const support = [
  { title: "Understand", desc: "We start with your needs and objectives." },
  { title: "Advise", desc: "We share the property information that matters to your decision." },
  { title: "Connect", desc: "We match you to suitable opportunities." },
  { title: "Facilitate", desc: "We keep the next steps and the transaction clear." },
  { title: "Build Relationships", desc: "We stay in touch with clients and developers for the long term." },
];

/** Page order: stands lead, then two wide rows, then two cards. */
const bySlug = (slug: string) => SERVICES.find((service) => service.slug === slug)!;
const FEATURE = bySlug("land-and-stand-sales");
const ROWS = [bySlug("residential-property-sales"), bySlug("commercial-and-industrial-property")];
const CARDS = [bySlug("property-marketing-and-development-partnerships"), bySlug("real-estate-investment-opportunities")];

function ServicePhoto({ slug, sizes, className }: { slug: string; sizes: string; className?: string }) {
  const { src, alt, position } = PHOTOS[slug];
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className={cn("object-cover", position)} />
    </div>
  );
}

function ServiceText({ service, primary = false }: { service: Service; primary?: boolean }) {
  const { slug, title, href, action, icon: Icon } = service;
  const { lead, points } = DETAILS[slug];
  return (
    <>
      <h3 className="flex items-start gap-3 text-balance text-[clamp(1.625rem,2.4vw,2.125rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
        <Icon className="mt-[0.1em] size-7 shrink-0 text-brand-red" strokeWidth={1.75} aria-hidden />
        {title}
      </h3>
      <p className="mt-4 max-w-lg text-pretty text-base leading-7 text-[#1a1515]/75 sm:text-lg sm:leading-8">{lead}</p>
      <ul className="mt-6 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-base font-medium leading-6">
            <Check className="mt-0.5 size-5 shrink-0 text-brand-red" aria-hidden /> {point}
          </li>
        ))}
      </ul>
      <PillLink href={href} variant={primary ? "red" : "outline"} className="mt-8">
        {action} <ArrowRight className={cn("size-4", !primary && "text-brand-red")} aria-hidden />
      </PillLink>
    </>
  );
}

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-ink py-12 text-white sm:py-16">
        <div className={CONTAINER}>
          <Heading as="h1" dark title="Property, Thoughtfully Handled.">
            Your trusted real estate partner in Zimbabwe, connecting people to quality property opportunities for living, business and investment.
          </Heading>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={CONTAINER}>
          <Heading title="Five Ways We Connect You to Property Opportunity.">
            We work with clients and development partners to make property opportunities easier to understand, find, and act on.
          </Heading>
        </div>

        {/* Lead service: photo runs to the right edge, with the text panel over its quiet side. */}
        <article id={FEATURE.slug} className="relative mt-12 scroll-mt-24 sm:mt-16 lg:flex lg:min-h-[640px] lg:items-center">
          <ServicePhoto
            slug={FEATURE.slug}
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:left-1/4 lg:right-0 lg:aspect-auto lg:rounded-l-2xl"
          />
          <div className={cn(CONTAINER, "relative")}>
            <div className="relative -mt-10 rounded-2xl bg-white p-6 shadow-xl shadow-black/10 sm:p-9 lg:mt-0 lg:w-[28rem]">
              <ServiceText service={FEATURE} primary />
            </div>
          </div>
        </article>

        {/* Two wide rows: each photo runs to its own edge of the screen. */}
        <div className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">
          {ROWS.map((service, index) => {
            const photoRight = index % 2 === 1;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className={cn("grid scroll-mt-24 gap-8 lg:items-center lg:gap-16", photoRight ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]")}
              >
                <ServicePhoto
                  slug={service.slug}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={cn("aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[560px]", photoRight ? "lg:order-2 lg:rounded-l-2xl" : "lg:rounded-r-2xl")}
                />
                <div className={photoRight ? BLEED_TEXT_LEFT : BLEED_TEXT_RIGHT}>
                  <ServiceText service={service} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-16 sm:mt-24 md:grid-cols-2 md:gap-8 md:px-6 lg:gap-12 lg:px-8">
          {CARDS.map((service) => (
            <article key={service.slug} id={service.slug} className="scroll-mt-24">
              <ServicePhoto slug={service.slug} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] md:rounded-2xl" />
              <div className="px-4 pt-8 sm:px-6 md:px-0">
                <ServiceText service={service} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-white py-16 sm:py-20">
        <div className={cn(CONTAINER, "grid gap-10 lg:grid-cols-2 lg:gap-16")}>
          <div>
            <h2 className="title-2">Less Noise.<br />More Direction.</h2>
            <p className="mt-4 max-w-md text-pretty text-base leading-7 text-[#1a1515]/75">
              Whichever service you need, we work through the same five steps, so you always know what comes next.
            </p>
            <PillLink href="/contact" className="mt-8">
              Start a Conversation <ArrowRight className="size-4" aria-hidden />
            </PillLink>
          </div>
          <ol>
            {support.map(({ title, desc }, index) => {
              const last = index === support.length - 1;
              return (
                <li key={title} className={cn("relative flex gap-5 sm:gap-6", !last && "pb-8")}>
                  {!last && <span className="absolute bottom-0 left-6 top-12 w-px -translate-x-1/2 bg-brand-red/35" aria-hidden />}
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-full border-[1.5px] border-brand-red text-base font-semibold tabular-nums",
                      last ? "bg-brand-red text-white" : "bg-white text-brand-red",
                    )}
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <div className="pt-2.5">
                    <h3 className="text-xl font-semibold leading-7 tracking-tight">{title}</h3>
                    <p className="mt-1 text-pretty text-base leading-7 text-[#1a1515]/75">{desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-red py-16 text-white sm:py-20">
        <SitePlanPattern fade="left" />
        <div className={cn(CONTAINER, "flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between")}>
          <Heading title="Connecting You to Your Next Property Opportunity." />
          <PillLink href="/contact" variant="ink" className="shrink-0">Contact Amata <ArrowRight className="size-4" /></PillLink>
        </div>
      </section>
    </main>
  );
}
