export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { ArrowRight, Building2 } from "lucide-react";
import Image from "next/image";
import { DevelopmentCard } from "@/components/development-card";
import { HomeHero, type HeroDevelopment } from "@/components/home-hero";
import { BLEED_TEXT_LEFT, BLEED_TEXT_RIGHT, CONTAINER, Heading, PillLink, SitePlanPattern } from "@/components/marketing";
import { getAllDevelopments } from "@/lib/db/queries/developments";
import { ListingCard } from "@/components/listing-card";
import { LISTINGS, listingFromPrice } from "@/lib/listings";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";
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

const STEPS = [
  { title: "Understand", desc: "We take time to understand your needs and investment objectives." },
  { title: "Advise", desc: "We explain relevant property information and acquisition steps." },
  { title: "Connect", desc: "We connect clients and developers with suitable opportunities." },
  { title: "Facilitate", desc: "We help move enquiries and property transactions forward." },
  { title: "Build Relationships", desc: "We aim to create lasting value for clients and partners." },
];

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

  const heroDevelopments: HeroDevelopment[] = [
    ...listings.map((l) => ({
      location: l.location,
      fromPrice: listingFromPrice(l),
      depositPercent: l.depositPercent,
      paymentMonths: l.paymentMonths,
      sizes: l.options.map((o) => o.sizeSqm),
    })),
    ...developments.map((d) => {
      const price = Number(d.startingPrice);
      const deposit = Number(d.depositAmount);
      return {
        location: d.location,
        fromPrice: price,
        depositPercent: d.depositType === "percentage" ? deposit : price > 0 ? (deposit / price) * 100 : 0,
        paymentMonths: d.paymentDurationMonths,
        sizes: d.stands.filter((stand) => stand.status === "AVAILABLE").map((stand) => stand.sizeSqm),
      };
    }),
  ];

  return (
    <main>
      <HomeHero developments={heroDevelopments} />

      {/* ── Developments ── */}
      <section id="developments" className={cn(CONTAINER, "py-16 sm:py-24")}>
        <div className="flex flex-col">
          <div className="flex items-end justify-between gap-6">
            <Heading title="Explore Our Developments">
              Browse residential developments and stands, with development information and a team ready to explain the next steps.
            </Heading>
            <PillLink href="/developments" variant="outline" className="hidden shrink-0 lg:inline-flex">
              View All
            </PillLink>
          </div>
          <div className="mt-10">
            {cardCount === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed px-4 py-20 text-center">
                <Building2 className="mb-4 size-10 text-muted-foreground/40" aria-hidden />
                <p className="text-lg font-semibold text-muted-foreground">No Developments Listed Yet</p>
                <p className="mt-1 text-sm text-muted-foreground">Check back soon. New developments will appear here.</p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {listings.map((listing) => <ListingCard key={listing.slug} listing={listing} />)}
                {developments.map((development) => <DevelopmentCard key={development.id} development={development} />)}
              </div>
            )}
          </div>
          <PillLink href="/developments" variant="outline" className="mt-8 lg:hidden">
            View All
          </PillLink>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="border-t bg-white text-[#1a1515]">
        <div className="grid lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:min-h-[760px]">
            <Image
              src="/photos/family-building-home.jpg"
              alt="A smiling family of four in front of their brick home under construction"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className={cn(BLEED_TEXT_RIGHT, "py-12 sm:py-16 lg:self-center lg:py-20")}>
            <Heading title="Connecting You to Prime Opportunities">
              Your trusted real estate partner in Zimbabwe, connecting people to quality property opportunities for living, business and investment.
            </Heading>
            <ul className="mt-8 border-b border-[#1a1515]/15">
              {SERVICES.map(({ slug, title, short }) => (
                <li key={slug} className="border-t border-[#1a1515]/15">
                  <Link href={`/services#${slug}`} className="group flex min-h-11 items-center justify-between gap-4 py-5">
                    <div>
                      <h3 className="title-3 transition-colors group-hover:text-brand-red">{title}</h3>
                      <span className="mt-1 block text-sm leading-6 text-[#1a1515]/70">{short}</span>
                    </div>
                    <ArrowRight className="size-5 shrink-0 text-brand-red transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Property Journey ── */}
      <section className="border-t bg-white py-16 sm:py-24">
        <div className={CONTAINER}>
          <Heading title="A Clearer Path to Your Next Move">
            From first conversation to completion, with the right specialist alongside you at every step.
          </Heading>
          <ol className="mt-12 grid lg:mt-14 lg:grid-cols-5 lg:gap-8">
            {STEPS.map(({ title, desc }, index) => {
              const last = index === STEPS.length - 1;
              return (
                <li key={title} className="scroll-reveal relative flex gap-5 pb-9 last:pb-0 lg:block lg:pb-0">
                  {/* Path to the next step: down the side on small screens, across on large */}
                  {!last && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-[23px] top-12 w-0.5 bg-brand-red/25 lg:-right-8 lg:bottom-auto lg:left-12 lg:top-[23px] lg:h-0.5 lg:w-auto"
                    />
                  )}
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-full border-2 border-brand-red text-lg font-semibold leading-none tabular-nums",
                      last ? "bg-brand-red text-white" : "bg-white text-brand-red",
                    )}
                  >
                    {index + 1}
                  </span>
                  <div className="pt-2.5 lg:pt-6">
                    <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                    <p className="mt-2 max-w-sm text-pretty text-[15px] leading-6 text-[#1a1515]/75">{desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <PillLink href="/contact" variant="outline" className="mt-10 lg:mt-12">
            Talk to Our Team <ArrowRight className="size-4" aria-hidden />
          </PillLink>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="reserve" className="grid bg-brand-red text-white lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:order-2 lg:aspect-auto lg:min-h-[460px]">
          <Image
            src="/photos/house-keys.jpg"
            alt="House keys being handed over beside a rolled site plan"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className={cn(BLEED_TEXT_LEFT, "relative isolate flex flex-col items-start justify-center overflow-hidden py-14 sm:py-20")}>
          <SitePlanPattern fade="left" />
          <h2 className="title-2">Ready for a Better Move?</h2>
          <p className="mt-4 max-w-lg text-pretty text-base leading-7 sm:text-lg sm:leading-8 lg:pr-12">
            Tell us what you are looking for. We connect buyers, investors, sellers, and developers with property opportunities.
          </p>
          <PillLink href="/contact" variant="ink" className="mt-8">
            Contact Amata <ArrowRight className="size-4" aria-hidden />
          </PillLink>
        </div>
      </section>
    </main>
  );
}
