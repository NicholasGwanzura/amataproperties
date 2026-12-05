import { BadgePercent, CalendarClock, Flame, Percent, Ruler, Sparkles } from "lucide-react";
import { money } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { toTitleCase } from "@/lib/title-case";
import { PROPERTY_HERO_IMAGE } from "@/lib/brand-assets";
import { PropertyCard, type PropertyCardMeta } from "@/components/property-card";

type CardStand = { status: string; sizeSqm: number };
type CardDevelopment = {
  id: string;
  slug: string;
  name: string;
  location: string;
  developerName: string;
  startingPrice: number | string;
  pricePerSqm: number | string;
  depositAmount: number | string;
  interestRate: number | string;
  paymentDurationMonths: number;
  heroImage: string;
  stands: CardStand[];
  promo?: boolean | null;
};

type Badge = { label: string; variant: string };

function getBadges(development: CardDevelopment): Badge[] {
  const total = development.stands.length;
  const available = development.stands.filter((s) => s.status === "AVAILABLE").length;
  const sold = development.stands.filter((s) => s.status === "SOLD").length;
  const reserved = development.stands.filter((s) => s.status === "RESERVED").length;
  const presale = development.stands.filter((s) => s.status === "PRESALE").length;
  const committed = sold + reserved + presale;
  const badges: Badge[] = [];

  if (total === 0) {
    badges.push({ label: "Coming Soon", variant: "info" });
  } else if (available === 0) {
    badges.push({ label: "Sold Out", variant: "danger" });
  } else if (total > 0 && committed / total >= 0.5) {
    badges.push({ label: "On Sale", variant: "success" });
  } else if (total > 0 && committed / total >= 0.25) {
    badges.push({ label: "On Sale", variant: "warning" });
  }

  if (development.promo) badges.push({ label: "Promo", variant: "promo" });
  if (badges.length === 0) badges.push({ label: "Available", variant: "info" });

  return badges;
}

const badgeStyles: Record<string, { icon: React.ElementType; bg: string; text: string }> = {
  "Sold Out": { icon: Flame, bg: "bg-brand-red/90", text: "text-white" },
  "On Sale": { icon: Sparkles, bg: "bg-emerald-500/90", text: "text-white" },
  Promo: { icon: BadgePercent, bg: "bg-amber-500/90", text: "text-white" },
  Available: { icon: () => null, bg: "bg-white/95", text: "text-emerald-800" },
  "Coming Soon": { icon: () => null, bg: "bg-ink/70", text: "text-white" },
};

export function DevelopmentCard({ development }: { development: CardDevelopment }) {
  const badges = getBadges(development);
  const available = development.stands.filter((s) => s.status === "AVAILABLE").length;
  const total = development.stands.length;
  const sold = development.stands.filter((s) => s.status === "SOLD").length;
  const reserved = development.stands.filter((s) => s.status === "RESERVED").length;
  const presale = development.stands.filter((s) => s.status === "PRESALE").length;
  const availabilityPct = total > 0 ? Math.round((available / total) * 100) : 0;
  const sizes = development.stands.map((s) => s.sizeSqm);
  const minSize = Math.min(...sizes);
  const maxSize = Math.max(...sizes);
  // Developments can be published before their stands are imported.
  const sizeLabel = sizes.length === 0 ? null : minSize === maxSize ? `${minSize} sqm` : `${minSize}–${maxSize} sqm`;
  const heroImage = development.heroImage?.startsWith("/") ? development.heroImage : PROPERTY_HERO_IMAGE;

  const meta: PropertyCardMeta[] = [
    ...(sizeLabel ? [{ icon: Ruler, label: sizeLabel }] : []),
    { icon: Percent, label: `${money(development.depositAmount)} Deposit` },
    { icon: CalendarClock, label: `${development.paymentDurationMonths} Months` },
  ];

  return (
    <PropertyCard
      href={`/developments/${development.slug}`}
      name={toTitleCase(development.name)}
      image={heroImage}
      imageAlt={development.name}
      badges={badges.map((badge) => {
        const style = badgeStyles[badge.label] ?? badgeStyles["Available"];
        const Icon = style.icon;
        return (
          <span
            key={badge.label}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-sm",
              style.bg,
              style.text,
            )}
          >
            <Icon className="size-3" />
            {badge.label}
          </span>
        );
      })}
      chip={development.developerName}
      location={development.location}
      meta={meta}
      priceLabel="Starting Price"
      price={money(development.startingPrice)}
      priceNote={`${money(development.pricePerSqm)} / sqm · ${development.interestRate}% p.a.`}
      secondary={{ href: `/developments/${development.slug}#reserve`, label: "Reserve Stand" }}
      extra={
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground">
              <span className="text-brand-red">{available}</span> of {total} stands available
            </span>
            <span className="font-medium text-muted-foreground">{availabilityPct}% open</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1a1515]/10">
            <div className="h-full rounded-full bg-brand-red" style={{ width: `${availabilityPct}%` }} />
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {sold} sold · {reserved} reserved · {presale} on presale
          </p>
        </div>
      }
    />
  );
}
