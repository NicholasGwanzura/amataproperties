import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, SALES_LINES, waLink } from "@/config";
import { SERVICES } from "@/lib/services";
import { CONTAINER } from "@/components/marketing";

const exploreLinks = [
  { href: "/developments", label: "Developments" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/cookies", label: "Cookies" },
];

const serviceLinks = SERVICES.map(({ slug, title }) => ({ href: `/services#${slug}`, label: title }));

// Only profiles configured in config/company.ts are shown.
const socialLinks = [
  { href: company.social.facebook as string, label: "Facebook", icon: Facebook },
  { href: company.social.instagram as string, label: "Instagram", icon: Instagram },
  { href: company.social.linkedin as string, label: "LinkedIn", icon: Linkedin },
].filter((link) => link.href);

const headingClass = "mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50";
const linkClass = "inline-flex min-h-11 items-center text-sm text-white/75 transition hover:text-white focus-visible:text-white focus-visible:outline-white";
const iconButtonClass =
  "grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#DB1F26] hover:bg-[#DB1F26] hover:text-white";

export function AppFooter() {
  const [primaryLine, secondaryLine] = SALES_LINES;

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Brand accent line */}
      <div className="h-1 bg-gradient-to-r from-[#DB1F26] via-[#DB1F26]/60 to-transparent" />

      <div className={CONTAINER}>
        {/* Quick contact strip */}
        <div className="grid gap-px overflow-hidden rounded-b-2xl border-x border-b border-white/10 bg-white/10 sm:grid-cols-3">
          <a href={primaryLine?.href ?? `tel:${company.phone1Tel}`} className="group flex items-center gap-4 bg-ink px-5 py-5 transition hover:bg-white/[0.04]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#DB1F26]/15 text-[#DB1F26] transition group-hover:bg-[#DB1F26] group-hover:text-white"><Phone className="size-4" aria-hidden /></span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Call Us</span>
              <span className="mt-0.5 block text-sm font-semibold">{primaryLine?.number ?? company.phone1}</span>
            </span>
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 bg-ink px-5 py-5 transition hover:bg-white/[0.04]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#DB1F26]/15 text-[#DB1F26] transition group-hover:bg-[#DB1F26] group-hover:text-white"><MessageCircle className="size-4" aria-hidden /></span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">WhatsApp</span>
              <span className="mt-0.5 block text-sm font-semibold">Chat with Our Team</span>
            </span>
          </a>
          <a href={`mailto:${company.email}`} className="group flex items-center gap-4 bg-ink px-5 py-5 transition hover:bg-white/[0.04]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#DB1F26]/15 text-[#DB1F26] transition group-hover:bg-[#DB1F26] group-hover:text-white"><Mail className="size-4" aria-hidden /></span>
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Email</span>
              <span className="mt-0.5 block truncate text-sm font-semibold">{company.email}</span>
            </span>
          </a>
        </div>

        {/* Main columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.3fr_0.7fr_1.1fr_1fr] lg:gap-12 lg:py-16">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex" aria-label="Amata Properties home">
              <Image src="/amata-logo-white.svg" alt="Amata Properties" width={240} height={63} className="-ml-[22px] h-12 w-auto object-contain" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
              Your trusted real estate partner in Zimbabwe, connecting people to quality property for living, business and investment.
            </p>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Amata on ${label}`} className={iconButtonClass}>
                    <Icon className="size-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Footer" className="col-span-1">
            <p className={headingClass}>Explore</p>
            <ul>
              {exploreLinks.map(({ href, label }) => (
                <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="col-span-1">
            <p className={headingClass}>What We Do</p>
            <ul>
              {serviceLinks.map(({ href, label }) => (
                <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <p className={headingClass}>Visit Us</p>
            <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-sm leading-6 text-white/75 transition hover:text-white">
              <MapPin className="mt-1 size-4 shrink-0 text-[#DB1F26]" aria-hidden />
              <span>
                {company.address}
                <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-white">Get Directions <ArrowUpRight className="size-3" aria-hidden /></span>
              </span>
            </a>
            <div className="mt-5 flex items-start gap-3">
              <Phone className="mt-1 size-4 shrink-0 text-[#DB1F26]" aria-hidden />
              <div className="flex flex-col items-start">
                {[primaryLine, secondaryLine].filter(Boolean).map((line) => (
                  <a key={line!.number} href={line!.href} className={linkClass}>{line!.number}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 pb-24 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between md:pb-6 md:pr-24">
          <p>© {new Date().getFullYear()} {company.name} {company.legalSuffix}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5">
            {legalLinks.map(({ href, label }) => (
              <li key={href}><Link href={href} className="inline-flex min-h-11 min-w-11 items-center transition hover:text-white focus-visible:outline-white">{label}</Link></li>
            ))}
          </ul>
          <a
            href="https://spiritusglobal.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-2 pr-3.5 text-white/60 transition hover:border-[#DB1F26]/60 hover:bg-[#DB1F26]/10 hover:text-white"
          >
            <span className="size-1.5 rounded-full bg-[#DB1F26]" aria-hidden />
            Developed &amp; Maintained by <span className="font-semibold text-white/85 group-hover:text-white">Spiritus Systems</span>
            <ArrowUpRight className="size-3 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
