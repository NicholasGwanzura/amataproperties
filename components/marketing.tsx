import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for the public site only. Dashboards keep the
 * denser primitives in components/ui.tsx.
 */

/** Page gutter and max width used by every public section. */
export const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

/** For text beside a photo that runs to the screen edge: lines the text up with CONTAINER. */
export const BLEED_TEXT_LEFT = "px-4 sm:px-6 lg:pr-0 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]";
export const BLEED_TEXT_RIGHT = "px-4 sm:px-6 lg:pl-0 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]";

const pillVariants = {
  red: "bg-brand-red text-white hover:bg-[#c41b22]",
  ink: "bg-ink text-white hover:bg-ink-raised",
  outline: "border border-[#1a1515]/20 bg-white text-ink hover:border-ink",
  "outline-dark": "border border-white/35 text-white hover:border-white hover:bg-white/10",
} as const;

export type PillVariant = keyof typeof pillVariants;

/** Class string, so <a>, <button> and <Link> can all look identical. */
export function pill(variant: PillVariant = "red", className?: string) {
  return cn(
    "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold transition-colors duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
    (variant === "ink" || variant === "outline-dark") && "focus-visible:outline-white",
    pillVariants[variant],
    className,
  );
}

export function PillLink({ variant = "red", className, ...props }: ComponentProps<typeof Link> & { variant?: PillVariant }) {
  return <Link className={pill(variant, className)} {...props} />;
}

/** Three heading sizes for the whole public site: see .title-1/2/3 in globals.css. */
export function Heading({
  as: Tag = "h2",
  title,
  children,
  dark = false,
  className,
}: {
  as?: "h1" | "h2";
  title: ReactNode;
  children?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Tag className={Tag === "h1" ? "title-1" : "title-2"}>{title}</Tag>
      {children && (
        <p className={cn("mt-4 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8", dark ? "text-white/80" : "text-[#1a1515]/75")}>{children}</p>
      )}
    </div>
  );
}

/**
 * Site-plan line pattern (stands along access roads) for the solid red bands.
 * The parent needs `relative isolate overflow-hidden`. `fade` keeps the lines away from the text.
 */
export function SitePlanPattern({ fade = "center" }: { fade?: "center" | "left" }) {
  const id = `site-plan-${fade}`;
  return (
    <svg
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 size-full text-white/30 max-sm:opacity-45",
        fade === "center"
          ? "[mask-image:radial-gradient(ellipse_42%_75%_at_center,rgba(0,0,0,0.15)_35%,black_100%)]"
          : "[mask-image:linear-gradient(to_right,rgba(0,0,0,0.12)_25%,black_85%)]",
      )}
    >
      <defs>
        <pattern id={id} width="320" height="224" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <g fill="none" stroke="currentColor" strokeWidth="1.25">
            {/* Two rows of stands, back to back, between access roads */}
            <path d="M24 24H296V200H24Z M24 112H296" />
            <path d="M78 24V112 M132 24V112 M186 24V112 M240 24V112" />
            <path d="M92 112V200 M160 112V200 M228 112V200" />
            {/* Road centre lines */}
            <path d="M0 0H320 M0 0V224" strokeDasharray="10 10" />
          </g>
          <path d="M132 24H186V112H132Z M228 112H296V200H228Z" fill="currentColor" fillOpacity="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
