import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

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
    <article className="scroll-reveal group card-surface card-interactive relative flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">{badges}</div>
        {chip && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur">
            {chip}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0 text-brand-red" />
          <span>{location}</span>
        </div>

        <h3 className="font-display mt-2 text-2xl font-semibold leading-tight">
          <Link href={href} className="outline-none after:absolute after:inset-0 after:content-['']">
            {name}
          </Link>
        </h3>

        {meta.length > 0 && (
          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {meta.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 whitespace-nowrap"
              >
                <Icon className="size-3.5 shrink-0 text-brand-red" />
                {label}
              </li>
            ))}
          </ul>
        )}

        {extra}

        <div className="mt-auto pt-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{priceLabel}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{price}</p>
          {priceNote && <p className="mt-0.5 text-xs text-muted-foreground">{priceNote}</p>}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#1a1515]/10 px-5 py-4 sm:px-6">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand-red">
          View Development
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
        <Link
          href={secondary.href}
          className="relative z-10 inline-flex h-9 items-center whitespace-nowrap rounded-full border border-[#1a1515]/15 bg-white px-4 text-sm font-semibold transition hover:border-brand-red/40 hover:bg-muted"
        >
          {secondary.label}
        </Link>
      </div>
    </article>
  );
}
