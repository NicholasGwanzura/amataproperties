
export type ListingStatus = "ready-to-build" | "servicing-underway" | "road-works-underway";

export type ListingOption = {
  label: string;
  sizeSqm: number;
  totalInclVat: number;
  deposit: number;
  balance: number;
  monthlyInstalment: number;
};

export type ListingProgressItem = { label: string; status: "complete" | "in-progress" };

export type Listing = {
  slug: string;
  name: string;
  category: "Residential Stands" | "Industrial Stands";
  headline: string;
  location: string;
  area: string;
  city: "Harare";
  localAuthority?: string;
  summary: string;
  description: string[];
  badge: string;
  status: ListingStatus;
  pricePerSqmExVat: number;
  vatRate: number;
  vatInclusiveRatePerSqm?: number;
  depositPercent: number;
  paymentMonths: number;
  options: ListingOption[];
  documents: string[];
  progress: {
    targetCompletion?: string;
    readyToBuild?: string;
    items: ListingProgressItem[];
  };
  highlights?: { title: string; detail: string }[];
  coordinates: { lat: number; lng: number; approximate: boolean };
  heroImage: string;
  gallery: string[];
  /** Surveyed general plan / stand layout, shown in a Site Plan section. */
  sitePlan?: { src: string; caption: string };
};


export const LISTINGS: Listing[] = [
  {
    slug: "christopher-mews",
    name: "Christopher Mews",
    category: "Residential Stands",
    headline: "Residential Stands for Sale | Spitzkop, Harare",
    location: "Spitzkop, Harare",
    area: "Spitzkop",
    city: "Harare",
    localAuthority: "Zvimba Rural District Council (Zvimba RDC)",
    summary:
      "A residential development in Spitzkop offering an opportunity to secure land in an emerging residential community. Essential infrastructure works are underway and almost complete.",
    description: [
      "Christopher Mews is a residential development in Spitzkop, offering an opportunity to secure land in an emerging residential community.",
      "Supporting development documentation is in place, and essential infrastructure works are underway and almost complete.",
      "The development is attractive for homeowners and property investors looking to secure residential land, whether building a family home or investing.",
    ],
    badge: "Ready to Build – January 2027",
    status: "servicing-underway",
    pricePerSqmExVat: 85,
    vatRate: 0.155,
    depositPercent: 30,
    paymentMonths: 15,
    options: [
      {
        label: "315 sqm",
        sizeSqm: 315,
        totalInclVat: 30925,
        deposit: 9300,
        balance: 21625,
        monthlyInstalment: 1440,
      },
    ],
    documents: [
      "Title Deed",
      "Subdivision Permit",
      "Development Permit",
      "Approved Layout Plan",
      "Environmental Management Agency (EMA) Certificate",
    ],
    progress: {
      targetCompletion: "December 2026",
      readyToBuild: "January 2027",
      items: [
        { label: "Sewer Infrastructure", status: "complete" },
        { label: "Water Infrastructure", status: "complete" },
        { label: "Tarred Road Construction", status: "complete" },
      ],
    },
    coordinates: { lat: -17.7975, lng: 30.8990, approximate: true },
    heroImage: "/developments/christopher-mews.jpg",
    gallery: ["/developments/christopher-mews.jpg"],
  },
  {
    slug: "spitzkop-gardens",
    name: "Spitzkop Gardens",
    category: "Residential Stands",
    headline: "Residential Stands for Sale | Spitzkop, Harare",
    location: "Spitzkop, Harare",
    area: "Spitzkop",
    city: "Harare",
    localAuthority: "Zvimba Rural District Council (Zvimba RDC)",
    summary:
      "A residential development in Spitzkop with servicing works complete and stands ready for construction. Secure a stand and begin planning your home.",
    description: [
      "Spitzkop Gardens is a residential development offering an excellent opportunity to build your dream home or invest in residential property in Spitzkop.",
      "Servicing works are complete and the development is ready for construction. Buyers can secure stands and begin planning their homes.",
    ],
    badge: "Ready to Build",
    status: "ready-to-build",
    pricePerSqmExVat: 105,
    vatRate: 0.155,
    depositPercent: 50,
    paymentMonths: 8,
    options: [
      {
        label: "275 sqm",
        sizeSqm: 275,
        totalInclVat: 33350,
        deposit: 16700,
        balance: 16650,
        monthlyInstalment: 2100,
      },
    ],
    documents: ["Compliance Certificate", "Title Deeds"],
    progress: {
      items: [
        { label: "Servicing Works", status: "complete" },
        { label: "Development Status: Ready to Build", status: "complete" },
      ],
    },
    coordinates: { lat: -17.7825, lng: 30.8835, approximate: true },
    heroImage: "/developments/spitzkop-gardens-entrance.jpg",
    gallery: ["/developments/spitzkop-gardens-entrance.jpg", "/developments/spitzkop-gardens-house.jpg"],
  },
  {
    slug: "charles-prince-industrial-park",
    name: "Charles Prince Industrial Park",
    category: "Industrial Stands",
    headline: "Prime Industrial Stands for Sale | Willdale, Harare",
    location: "Willdale, Harare",
    area: "Willdale",
    city: "Harare",
    summary:
      "Prime industrial stands from 2,000 sqm to 6,600 sqm along the Harare–Chinhoyi Road, adjacent to Charles Prince Airport. Title deed available.",
    description: [
      "Charles Prince Industrial Park is strategically positioned along the Harare–Chinhoyi Road, adjacent to Charles Prince Airport.",
      "Stand sizes range from 2,000 sqm to 6,600 sqm, ideal for industrial operations, warehousing, logistics and other commercial ventures.",
      "The park sits within a growing industrial and infrastructure corridor, whether you are establishing operations, expanding or securing land for future investment.",
    ],
    badge: "Title Deed Available",
    status: "road-works-underway",
    pricePerSqmExVat: 85,
    vatRate: 0.155,
    vatInclusiveRatePerSqm: 98.175,
    depositPercent: 30,
    paymentMonths: 18,
    options: [
      {
        label: "2,000 sqm",
        sizeSqm: 2000,
        totalInclVat: 196350,
        deposit: 58905,
        balance: 137445,
        monthlyInstalment: 7635,
      },
      {
        label: "6,600 sqm",
        sizeSqm: 6600,
        totalInclVat: 647955,
        deposit: 194386.5,
        balance: 453568.5,
        monthlyInstalment: 25203.81,
      },
    ],
    documents: ["Title Deed"],
    progress: {
      items: [{ label: "Road Opening Works", status: "in-progress" }],
    },
    highlights: [
      { title: "Prime Road Frontage", detail: "Directly along the Harare–Chinhoyi Road." },
      { title: "Airport Proximity", detail: "Next to Charles Prince Airport." },
      {
        title: "Railway Connectivity",
        detail: "Close to the railway network, offering potential logistical advantages.",
      },
      { title: "Government Infrastructure", detail: "Near the New Parliament." },
      { title: "Infrastructure Development", detail: "Road opening works in progress." },
      { title: "Secure Ownership", detail: "Title deed available." },
    ],
    coordinates: { lat: -17.747, lng: 30.918, approximate: true },
    heroImage: "/developments/charles-prince-1.jpg",
    gallery: [
      "/developments/charles-prince-1.jpg",
      "/developments/charles-prince-2.jpg",
      "/developments/charles-prince-3.jpg",
      "/developments/charles-prince-4.jpg",
      "/developments/charles-prince-5.jpg",
    ],
  },
];

export function getListing(slug: string): Listing | undefined {
  return LISTINGS.find((l) => l.slug === slug);
}

/** Lowest total price (incl. VAT) across a listing's stand options. */
export function listingFromPrice(listing: Listing): number {
  return Math.min(...listing.options.map((o) => o.totalInclVat));
}

export function listingHighestPrice(listing: Listing): number {
  return Math.max(...listing.options.map((o) => o.totalInclVat));
}

/** Human-readable stand size, e.g. "315 sqm" or "2,000–6,600 sqm". */
export function listingSizeRange(listing: Listing): string {
  const sizes = listing.options.map((o) => o.sizeSqm);
  const min = Math.min(...sizes);
  const max = Math.max(...sizes);
  const fmt = (n: number) => n.toLocaleString("en-US");
  return min === max ? `${fmt(min)} sqm` : `${fmt(min)}–${fmt(max)} sqm`;
}
