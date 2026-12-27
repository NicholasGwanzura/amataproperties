import Image from "next/image";
import { Search } from "lucide-react";
import { CONTAINER, pill } from "@/components/marketing";
import { parseRange, PRICE_BUCKETS, Select, SIZE_BUCKETS } from "@/components/search-filters";
import { PROPERTY_HERO_IMAGE } from "@/lib/brand-assets";
import { cn, usd } from "@/lib/utils";

export type HeroDevelopment = {
  location: string;
  fromPrice: number;
  depositPercent: number;
  paymentMonths: number;
  sizes: number[];
};

const inRange = (value: number, bucket: string) => {
  const range = parseRange(bucket);
  return range !== null && value >= range.min && value < range.max;
};

export function HomeHero({ developments }: { developments: HeroDevelopment[] }) {
  // Offer only choices that lead to at least one development.
  const locations = [...new Set(developments.map((d) => d.location))].sort();
  const prices = PRICE_BUCKETS.filter((b) => developments.some((d) => inRange(d.fromPrice, b.value)));
  const sizes = SIZE_BUCKETS.filter((b) => developments.some((d) => d.sizes.some((s) => inRange(s, b.value))));

  const priced = developments.map((d) => d.fromPrice).filter((n) => n > 0);
  const deposits = developments.map((d) => d.depositPercent).filter((n) => n > 0);
  const months = Math.max(0, ...developments.map((d) => d.paymentMonths));
  const facts = [
    priced.length > 0 && { label: "Stands From", value: usd(Math.min(...priced)) },
    deposits.length > 0 && { label: "Deposits From", value: `${Math.round(Math.min(...deposits))}%` },
    months > 0 && { label: "Terms Up To", value: `${months} Months` },
  ].filter((fact) => fact !== false);

  return (
    <section aria-labelledby="home-hero-title" className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={PROPERTY_HERO_IMAGE}
        alt="Modern family home with a landscaped garden and paved driveway"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[72%_center] motion-safe:animate-hero-zoom"
      />
      {/* Ink only behind the text: an even wash on phones, the left side on desktop. */}
      <div className="absolute inset-0 -z-10 bg-ink/65 lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(13,11,12,.86)_0%,rgba(13,11,12,.68)_35%,rgba(13,11,12,0)_72%)] lg:block" />

      <div className={cn(CONTAINER, "flex flex-col gap-7 pb-6 pt-8 sm:gap-10 sm:pb-8 sm:pt-16 lg:min-h-[min(820px,calc(100svh-7.5rem))] lg:gap-8 lg:pb-8 lg:pt-8")}>
        <div className="flex flex-1 items-center">
          <div className="max-w-2xl animate-fade-in">
            <h1 id="home-hero-title">
              <span className="block text-base font-medium text-white/85">
                Residential Stands for Sale in Harare &amp; Across Zimbabwe
              </span>
              <span className="mt-4 block text-balance text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                Find Your Next Place to Build.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-pretty text-base leading-7 text-white/85 sm:text-lg">
              Clear pricing, clear payment terms, and a team alongside you from first conversation to completion.
            </p>

            {facts.length > 0 && (
              <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-4 sm:mt-8 sm:gap-x-10">
                {facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm text-white/80">{label}</dt>
                    <dd className="mt-0.5 text-lg font-semibold tabular-nums tracking-tight sm:text-2xl">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {/* Plain GET form: the Developments page reads the same parameters. */}
        <form
          id="hero-search"
          action="/developments"
          method="get"
          role="search"
          aria-label="Find a stand"
          className="grid grid-cols-2 items-end gap-3 rounded-2xl bg-white p-4 text-ink shadow-2xl shadow-black/30 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:gap-4"
        >
          <label className="col-span-2 block text-sm font-semibold lg:col-span-1">
            <span className="mb-1.5 block">Location</span>
            <Select name="location" defaultValue="">
              <option value="">All Locations</option>
              {locations.map((location) => <option key={location} value={location}>{location}</option>)}
            </Select>
          </label>
          <label className="block min-w-0 text-sm font-semibold">
            <span className="mb-1.5 block">Price</span>
            <Select name="price" defaultValue="">
              <option value="">Any Price</option>
              {prices.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
            </Select>
          </label>
          <label className="block min-w-0 text-sm font-semibold">
            <span className="mb-1.5 block">Size</span>
            <Select name="size" defaultValue="">
              <option value="">Any Size</option>
              {sizes.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
            </Select>
          </label>
          <button type="submit" className={pill("red", "col-span-2 px-8 lg:col-span-1")}>
            <Search className="size-4" aria-hidden /> Find a Stand
          </button>
        </form>
      </div>
    </section>
  );
}
