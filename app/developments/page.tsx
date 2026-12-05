export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, SearchX } from "lucide-react";

export const metadata: Metadata = {
  title: "Developments",
  description:
    "Explore residential and industrial stands in Spitzkop and Willdale, Harare, with clear pricing, local expertise, and support from Amata.",
  alternates: { canonical: "/developments" },
  openGraph: {
    url: "/developments",
    title: "Developments | Amata",
    description:
      "Explore residential and industrial stands in Spitzkop and Willdale, Harare, with clear pricing, local expertise, and support from Amata.",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Amata Properties – residential stands in Zimbabwe" }],
  },
};
import { DevelopmentCard } from "@/components/development-card";
import { parseRange, SearchFilters, type DevelopmentFilters } from "@/components/search-filters";
import { SectionHead } from "@/components/detail-ui";
import { getAllDevelopments } from "@/lib/db/queries/developments";
import { DevelopmentsMapLoader } from "@/components/developments-map-loader";
import type { MapPin as MapPinData } from "@/components/developments-map";
import { ListingCard } from "@/components/listing-card";
import { LISTINGS, listingFromPrice, type Listing } from "@/lib/listings";
import { money, usd } from "@/lib/utils";

type Development = Awaited<ReturnType<typeof getAllDevelopments>>[number];

function first(value: string | string[] | undefined) {
  const v = Array.isArray(value) ? value[0] : value;
  return v?.trim() || undefined;
}

function matchesFilters(development: Development, filters: DevelopmentFilters) {
  if (filters.q) {
    const needle = filters.q.toLowerCase();
    const haystack = `${development.name} ${development.location} ${development.developerName}`.toLowerCase();
    if (!haystack.includes(needle)) return false;
  }
  if (filters.location && development.location !== filters.location) return false;

  const price = parseRange(filters.price);
  if (price) {
    const startingPrice = Number(development.startingPrice);
    if (startingPrice < price.min || startingPrice >= price.max) return false;
  }

  const size = parseRange(filters.size);
  if (size) {
    // A development matches when at least one stand buyers can act on is in range.
    const hasStand = development.stands.some(
      (stand) => stand.status === "AVAILABLE" && stand.sizeSqm >= size.min && stand.sizeSqm < size.max,
    );
    if (!hasStand) return false;
  }

  if (filters.terms && String(development.paymentDurationMonths) !== filters.terms) return false;
  return true;
}

function matchesListingFilters(listing: Listing, filters: DevelopmentFilters) {
  if (filters.q) {
    const haystack = `${listing.name} ${listing.location} ${listing.category}`.toLowerCase();
    if (!haystack.includes(filters.q.toLowerCase())) return false;
  }
  if (filters.location && listing.location !== filters.location) return false;

  const price = parseRange(filters.price);
  if (price) {
    const from = listingFromPrice(listing);
    if (from < price.min || from >= price.max) return false;
  }

  const size = parseRange(filters.size);
  if (size && !listing.options.some((o) => o.sizeSqm >= size.min && o.sizeSqm < size.max)) return false;

  const terms = Number(filters.terms);
  if (filters.terms && Number.isFinite(terms) && listing.paymentMonths > terms) return false;
  return true;
}

export default async function DevelopmentsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters: DevelopmentFilters = {
    q: first(params.q),
    location: first(params.location),
    price: first(params.price),
    size: first(params.size),
    terms: first(params.terms),
  };

  let developments = [] as Development[];
  try {
    developments = await getAllDevelopments();
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Unable to load developments; rendering the empty state.", error);
    }
  }

  // DB developments win over curated listings that share a slug.
  const dbSlugs = new Set(developments.map((d) => d.slug));
  const listings = LISTINGS.filter((l) => !dbSlugs.has(l.slug));

  const locations = [...new Set([...developments.map((d) => d.location), ...listings.map((l) => l.location)])].sort();
  const terms = [...new Set([...developments.map((d) => d.paymentDurationMonths), ...listings.map((l) => l.paymentMonths)])].sort((a, b) => a - b);
  const results = developments.filter((d) => matchesFilters(d, filters));
  const listingResults = listings.filter((l) => matchesListingFilters(l, filters));
  const totalResults = results.length + listingResults.length;
  const availableStands = results.reduce((s, d) => s + d.stands.filter((st) => st.status === "AVAILABLE").length, 0);

  const pins: MapPinData[] = [
    ...listings.map((l) => ({
      slug: l.slug,
      name: l.name,
      badge: l.badge,
      location: l.location,
      fromPrice: usd(listingFromPrice(l)),
      href: `/developments/${l.slug}`,
      lat: l.coordinates.lat,
      lng: l.coordinates.lng,
      approximate: l.coordinates.approximate,
    })),
    ...developments.flatMap((d) => {
      const lat = d.latitude == null ? NaN : parseFloat(d.latitude);
      const lng = d.longitude == null ? NaN : parseFloat(d.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return [];
      return [{
        slug: d.slug,
        name: d.name,
        badge: "Available",
        location: d.location,
        fromPrice: money(Number(d.startingPrice)),
        href: `/developments/${d.slug}`,
        lat,
        lng,
        approximate: false,
      }];
    }),
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
      <header className="mb-8 max-w-3xl">
        <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">
          <span className="h-px w-7 bg-brand-red" />
          Property Opportunities
        </p>
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Find the Right Place for What Comes Next</h1>
        <p className="mt-3 text-base leading-7 text-[#1a1515]/75">
          Browse available opportunities with clear information, local context, and a team ready to help.
        </p>
      </header>

      <div className="card-surface mb-6 p-3">
        <SearchFilters values={filters} locations={locations} terms={terms} />
      </div>

      {totalResults > 0 && (
        <p className="mb-5 flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          <MapPin className="size-3.5 text-brand-red" />
          {totalResults} Development{totalResults !== 1 ? "s" : ""}
          {availableStands > 0 ? ` · ${availableStands} Stand${availableStands !== 1 ? "s" : ""} Available` : ""}
        </p>
      )}

      {totalResults === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center border-dashed py-24 text-center">
          <SearchX className="mb-4 size-10 text-muted-foreground/40" />
          <p className="text-lg font-semibold">No Developments Match Those Filters</p>
          <p className="mt-1 text-sm text-muted-foreground">Try widening your search, or tell us what you need and we&apos;ll look for you.</p>
          <div className="mt-6 flex gap-4 text-sm font-semibold">
            <Link href="/developments" className="text-brand-red underline-offset-4 hover:underline">Clear Filters</Link>
            <Link href="/contact" className="text-foreground underline-offset-4 hover:underline">Contact Amata</Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listingResults.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
          {results.map((development) => (
            <DevelopmentCard key={development.id} development={development} />
          ))}
        </div>
      )}

      {pins.length > 0 && (
        <section className="mt-14 border-t border-[#1a1515]/10 pt-12 sm:mt-16 sm:pt-14">
          <SectionHead eyebrow="Map" title="Find Our Developments">
            See where each development sits in Harare, then open a pin for pricing and details.
          </SectionHead>
          <div className="card-surface mt-6 overflow-hidden">
            <DevelopmentsMapLoader pins={pins} />
          </div>
        </section>
      )}
    </main>
  );
}
