import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import { company } from "@/config";
import { PROPERTY_HERO_IMAGE } from "@/lib/brand-assets";
import { SERVICES } from "@/lib/services";

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={PROPERTY_HERO_IMAGE}
        alt="Contemporary home in an Amata residential development, Harare"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[70%_center] motion-safe:animate-hero-zoom"
      />
      {/* Legibility: solid on the text side, image shows through on the right; extra bottom fade for mobile. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,11,12,.95)_0%,rgba(13,11,12,.82)_42%,rgba(13,11,12,.25)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(13,11,12,.9)_0%,rgba(13,11,12,0)_45%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(219,31,38,.28),transparent_36%)]" />

      <div className="mx-auto flex min-h-[min(780px,calc(100svh-7.5rem))] max-w-7xl flex-col justify-between gap-10 px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
          <div className="max-w-3xl animate-fade-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md">
              <MapPin className="size-3.5 text-[#DB1F26]" aria-hidden />
              Harare · Zimbabwe
            </p>

            <h1 id="home-hero-title" className="mt-7">
              <span className="block font-sans text-sm font-semibold uppercase tracking-[0.18em] text-brand-red-on-dark">
                Residential Stands for Sale in Harare &amp; Across Zimbabwe
              </span>
              <span className="mt-4 block font-display text-[clamp(2.75rem,9vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                Find Your Next Place to Build.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              Stands in established and emerging developments, with clear information on pricing and payment structures, and a team alongside you from first conversation to completion.
            </p>

            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Link
                href="/developments"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#DB1F26] px-6 text-sm font-semibold text-white shadow-xl shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[#c41b22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Developments <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Speak to Amata
              </Link>
            </div>
          </div>

          <nav aria-label="How Amata can help" className="hidden rounded-3xl border border-white/15 bg-ink/30 p-3 shadow-2xl backdrop-blur-xl lg:block">
            <p className="px-3 pb-3 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">How We Can Help</p>
            <ul className="space-y-1">
              {SERVICES.map(({ slug, title, short, icon: Icon }) => (
                <li key={slug}>
                  <Link
                    href={`/services#${slug}`}
                    className="group flex items-center gap-3 rounded-2xl p-3 text-white/85 transition hover:bg-[#DB1F26] hover:text-white focus-visible:bg-[#DB1F26] focus-visible:outline-none"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 transition group-hover:bg-white/15">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug">{title}</span>
                      <span className="mt-0.5 block truncate text-xs text-white/55 group-hover:text-white/90">{short}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="grid gap-3 border-t border-white/15 pt-5 text-sm text-white/75 sm:grid-cols-3">
          <li className="flex items-center gap-2.5">
            <MapPin className="size-4 shrink-0 text-[#DB1F26]" aria-hidden />
            The LookOut Estate, 50 Greendale Avenue, Harare
          </li>
          <li>
            <a href={`tel:${company.phone1Tel}`} className="inline-flex min-h-11 items-center gap-2.5 transition hover:text-white">
              <Phone className="size-4 shrink-0 text-[#DB1F26]" aria-hidden />
              Call {company.phone1}
            </a>
          </li>
          <li className="hidden items-center gap-2.5 sm:flex">
            <ShieldCheck className="size-4 shrink-0 text-[#DB1F26]" aria-hidden />
            Guidance from Enquiry to Completion
          </li>
        </ul>
      </div>
    </section>
  );
}
