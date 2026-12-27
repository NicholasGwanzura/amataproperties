import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { pill } from "@/components/marketing";

export type PropertyCardMeta = { icon: ComponentType<{ className?: string }>; label: string };

/**
 * Shared layout for listing and database development cards, so both read as one family.
 * The name link is stretched over the whole card; secondary actions sit above it (z-10).
 */
export function PropertyCard({
  href,
  name,
  image,
  imageAlt,
  badges,
  chip,
  location,
  meta,
  priceLabel,
  price,
  priceNote,
  extra,
  secondary,
  priority = false,
}: {
  href: string;
  name: string;
  image: string;
  imageAlt: string;
  badges: ReactNode;
  chip?: string;
  location: string;
  meta: PropertyCardMeta[];
  priceLabel: string;
  price: string;
  priceNote?: string;
  extra?: ReactNode;
  secondary: { href: string; label: string };
  priority?: boolean;
}) {
  return (
    <article className="scroll-reveal group card-surface relative flex flex-col transition-shadow focus-within:ring-2 focus-within:ring-brand-red/40">
      <div className="p-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
          />
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">{badges}</div>
          {chip && (
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-ink">
              {chip}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <h3 className="title-3">
          <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']">
            {name}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden />
          <span>{location}</span>
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium text-muted-foreground">{priceLabel}</p>
          <p className="text-3xl font-semibold tabular-nums tracking-tight">{price}</p>
          {priceNote && <p className="mt-0.5 text-xs text-muted-foreground">{priceNote}</p>}
        </div>

        {meta.length > 0 && (
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{meta.map(({ label }) => label).join(" · ")}</p>
        )}

        {extra}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#1a1515]/10 px-5 py-3">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand-red">
          View Development
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
        <Link href={secondary.href} className={pill("outline", "relative z-10 h-11 px-4 lg:h-10")}>
          {secondary.label}
        </Link>
      </div>
    </article>
  );
}
