import { Building2, Handshake, Home, MapPin, TrendingUp, type LucideIcon } from "lucide-react";

/**
 * Amata's five service lines — the single source for the home page, services
 * page, footer and hero. Order and names match the official brand poster.
 */
export type Service = {
  slug: string;
  title: string;
  /** Short line for compact lists (hero panel, cards). */
  short: string;
  kicker: string;
  description: string;
  href: string;
  action: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "residential-property-sales",
    title: "Residential Property Sales",
    short: "Buy or Sell a Home with Guidance",
    kicker: "Homes for Living",
    description:
      "We connect buyers with quality homes and help sellers reach serious, qualified buyers, guiding each sale from first conversation to completion.",
    href: "/contact",
    action: "Discuss a Home Sale or Purchase",
    icon: Home,
  },
  {
    slug: "land-and-stand-sales",
    title: "Land & Stand Sales",
    short: "Residential Stands and Land",
    kicker: "Find a Place to Build",
    description:
      "Residential stands and land in established and emerging developments across Zimbabwe, with clear information on pricing, payment structures and documentation.",
    href: "/developments",
    action: "Explore Available Stands",
    icon: MapPin,
  },
  {
    slug: "commercial-and-industrial-property",
    title: "Commercial & Industrial Property",
    short: "Space for Business",
    kicker: "Property for Business",
    description:
      "We help businesses and investors find, buy and sell commercial and industrial property, from offices and retail space to warehousing and industrial land.",
    href: "/contact",
    action: "Discuss Commercial Property",
    icon: Building2,
  },
  {
    slug: "property-marketing-and-development-partnerships",
    title: "Property Marketing & Development Partnerships",
    short: "Take a Development to Market",
    kicker: "Built for Developers",
    description:
      "We partner with developers and landowners on marketing and sales, using digital campaigns, social media, photography and video to grow exposure, enquiries and sales.",
    href: "/contact",
    action: "Partner with Amata",
    icon: Handshake,
  },
  {
    slug: "real-estate-investment-opportunities",
    title: "Real Estate Investment Opportunities",
    short: "Property for Income and Growth",
    kicker: "Invest with Clarity",
    description:
      "We connect investors with property opportunities for income and long-term growth, and help them understand the details before they commit.",
    href: "/contact",
    action: "Explore Investment Opportunities",
    icon: TrendingUp,
  },
];

/** One-line summary used in metadata and short descriptions. */
export const SERVICES_SUMMARY =
  "residential property sales, land and stand sales, commercial and industrial property, property marketing and development partnerships, and real estate investment opportunities";
