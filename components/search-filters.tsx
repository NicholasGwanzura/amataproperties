import Link from "next/link";
import type { ComponentProps } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { pill } from "@/components/marketing";

export type DevelopmentFilters = {
  q?: string;
  location?: string;
  price?: string;
  size?: string;
  terms?: string;
};

/** Range buckets are encoded as "min-max"; an empty max means open-ended. */
export const PRICE_BUCKETS = [
  { value: "0-25000", label: "Under USD 25k" },
  { value: "25000-50000", label: "USD 25k – 50k" },
  { value: "50000-", label: "USD 50k+" },
];

export const SIZE_BUCKETS = [
  { value: "0-600", label: "Up to 600 m²" },
  { value: "600-900", label: "600 – 900 m²" },
  { value: "900-", label: "900 m²+" },
];

export function parseRange(value?: string): { min: number; max: number } | null {
  const match = value?.match(/^(\d+)-(\d*)$/);
  if (!match) return null;
  return { min: Number(match[1]), max: match[2] ? Number(match[2]) : Infinity };
}

/** Native select with its own chevron, so the arrow keeps clear of the edge. */
export function Select({ children, ...props }: ComponentProps<"select">) {
  return (
    <span className="relative block min-w-0">
      <select {...props} className="h-12 w-full appearance-none pr-10">{children}</select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
    </span>
  );
}

export function SearchFilters({
  values,
  locations,
  terms,
}: {
  values: DevelopmentFilters;
  locations: string[];
  terms: number[];
}) {
  const active = Object.values(values).some(Boolean);
  const selectActive = Boolean(values.location || values.price || values.size || values.terms);

  // Plain GET form: filtering happens on the server, so it works without JavaScript.
  return (
    <form action="/developments" method="get" role="search" className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr_auto]">
      <label className="flex min-w-0 items-center gap-2 rounded-lg border bg-background px-3">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <span className="sr-only">Search</span>
        <input
          name="q"
          defaultValue={values.q}
          placeholder="Search location or development"
          className="min-h-11 w-full min-w-0 border-0 bg-transparent px-0 shadow-none outline-none focus:shadow-none"
        />
      </label>
      {/*
        Mobile disclosure. The selects are a sibling rather than children so that one copy of
        them can also sit in the row on large screens, where the disclosure is hidden.
      */}
      <details className="group peer col-span-2 lg:hidden" open={selectActive}>
        <summary className="flex min-h-11 cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-center gap-2 rounded-full border border-[#1a1515]/20 text-sm font-semibold">
          <ChevronDown className="size-4 group-open:rotate-180" aria-hidden /> More Filters
        </summary>
      </details>
      <div className="col-span-2 hidden gap-3 peer-open:grid sm:grid-cols-2 lg:!contents">
        <Select name="location" defaultValue={values.location ?? ""} aria-label="Location">
          <option value="">All Locations</option>
          {locations.map((location) => <option key={location} value={location}>{location}</option>)}
        </Select>
        <Select name="price" defaultValue={values.price ?? ""} aria-label="Starting price">
          <option value="">Any Price</option>
          {PRICE_BUCKETS.map((bucket) => <option key={bucket.value} value={bucket.value}>{bucket.label}</option>)}
        </Select>
        <Select name="size" defaultValue={values.size ?? ""} aria-label="Stand size">
          <option value="">Any Size</option>
          {SIZE_BUCKETS.map((bucket) => <option key={bucket.value} value={bucket.value}>{bucket.label}</option>)}
        </Select>
        <Select name="terms" defaultValue={values.terms ?? ""} aria-label="Payment terms">
          <option value="">Any Terms</option>
          {terms.map((months) => <option key={months} value={String(months)}>{months} Months</option>)}
        </Select>
      </div>
      <div className="col-start-2 row-start-1 flex gap-2 lg:col-start-auto lg:row-start-auto">
        <button type="submit" className={pill("red", "px-5")}>
          <SlidersHorizontal className="size-4" /> Filter
        </button>
        {active ? (
          <Link href="/developments" aria-label="Clear filters" className={pill("outline", "w-12 px-0")}>
            <X className="size-4" />
          </Link>
        ) : null}
      </div>
    </form>
  );
}
