import { CalendarClock, Percent, Ruler } from "lucide-react";
import { usd } from "@/lib/utils";
import { toTitleCase } from "@/lib/title-case";
import { listingFromPrice, listingSizeRange, type Listing } from "@/lib/listings";
import { PropertyCard } from "@/components/property-card";

export function ListingCard({ listing, priority }: { listing: Listing; priority?: boolean }) {
  return (
    <PropertyCard
      priority={priority}
      href={`/developments/${listing.slug}`}
      name={toTitleCase(listing.name)}
      image={listing.heroImage}
      imageAlt={listing.name}
      badges={
        <span className="inline-flex items-center rounded-full bg-brand-red px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
          {listing.badge}
        </span>
      }
      chip={listing.category}
      location={listing.location}
      meta={[
        { icon: Ruler, label: listingSizeRange(listing) },
        { icon: Percent, label: `${listing.depositPercent}% Deposit` },
        { icon: CalendarClock, label: `${listing.paymentMonths} Months` },
      ]}
      priceLabel="From (Incl. VAT)"
      price={usd(listingFromPrice(listing))}
      priceNote={`${usd(listing.pricePerSqmExVat)} / sqm excl. VAT`}
      secondary={{ href: `/developments/${listing.slug}#enquire`, label: "Enquire" }}
    />
  );
}
