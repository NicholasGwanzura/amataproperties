"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LogIn, LogOut, Menu, Phone, X } from "lucide-react";
import { useState, useEffect } from "react";
import { company } from "@/config";
import { SITE } from "@/lib/site-config";
import { getOpenJobs } from "@/lib/careers";
import { CONTAINER, pill } from "@/components/marketing";
import { cn } from "@/lib/utils";

const dashboardProfiles: Record<string, { name: string; role: string }> = {
  "/sysadmin": { name: "System Admin", role: "Sys Admin" },
  "/agent": { name: "Agent", role: "Sales Agent" },
  "/accounts": { name: "Accounts Team", role: "Accounts" },
  "/admin": { name: "Admin User", role: "Administrator" },
  "/ceo": { name: "Executive", role: "CEO" },
  "/client": { name: "Client Portal", role: "Client" },
};

const navLinks = [
  { href: "/developments", label: "Developments" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const roleLabels: Record<string, string> = {
  SYSTEM_ADMIN: "Sys Admin",
  ADMINISTRATOR: "Administrator",
  AGENT: "Sales Agent",
  ACCOUNTS: "Accounts",
  CEO: "CEO",
  CLIENT: "Client",
};

function getProfile(pathname: string) {
  const route = Object.keys(dashboardProfiles).find(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  return route ? dashboardProfiles[route] : null;
}

export function AppHeader() {
  const pathname = usePathname();
  const profile = getProfile(pathname);
  const isAuthPage = ["/login", "/forgot-password", "/reset-password"].some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sessionProfile, setSessionProfile] = useState<{ name: string; role: string } | null>(null);

  const displayProfile = sessionProfile ?? profile;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    let cancelled = false;
    if (!profile) {
      setSessionProfile(null);
      return;
    }

    fetch("/api/auth/session", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { user?: { name?: string; role?: string } } | null) => {
        if (cancelled || !data?.user?.name) return;
        setSessionProfile({
          name: data.user.name,
          role: data.user.role ? roleLabels[data.user.role] ?? data.user.role.replaceAll("_", " ") : profile.role,
        });
      })
      .catch(() => {
        if (!cancelled) setSessionProfile(null);
      });

    return () => {
      cancelled = true;
    };
  }, [profile]);

  const hiring = getOpenJobs().length > 0;

  return (
    <>
      {/* Announcement bar: sits outside the sticky header so it scrolls away */}
      {!displayProfile && !isAuthPage && (
        <div className="flex items-center justify-center gap-2 bg-ink px-4 text-xs font-medium tracking-wide text-white">
          <span className="size-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden />
          <span className="truncate">
            <span className="sm:hidden">{hiring ? "We're Hiring" : company.name}</span>
            <span className="hidden sm:inline">{hiring ? "We're Hiring: Property Negotiator." : `${company.tagline}.`}</span>
          </span>
          <Link href={hiring ? "/careers" : "/developments"} className="inline-flex min-h-11 shrink-0 items-center font-semibold text-white underline decoration-brand-red decoration-2 underline-offset-4 hover:decoration-white focus-visible:outline-white">
            {hiring ? "Apply Now" : "View Developments"}
          </Link>
        </div>
      )}

      <header
        className={cn(
          "sticky top-0 z-40 border-b border-border/60 bg-white transition-shadow duration-300",
          scrolled ? "shadow-[0_1px_24px_rgba(0,0,0,0.12)]" : "shadow-sm",
        )}
      >
        <div className={cn(CONTAINER, "flex items-center justify-between gap-4", displayProfile ? "py-3" : "h-16 lg:h-[72px]")}>
          {/* Amata wordmark */}
          <Link href="/" className="group flex min-h-11 min-w-0 items-center">
            <Image src="/amata-logo.svg" alt="Amata Properties" width={320} height={84} className={cn("w-auto object-contain", displayProfile ? "h-14" : "-ml-[22px] h-12 lg:-ml-[25px] lg:h-14")} priority />
          </Link>

        {/* Dashboard mode */}
        {displayProfile ? (
          <nav className="flex items-center gap-2">
            {/* Profile pill — desktop only */}
            <div className="hidden items-center gap-2.5 rounded-full border border-border/60 bg-muted/60 px-3 py-1.5 sm:flex">
              <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {displayProfile.name.charAt(0)}
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold text-foreground">{displayProfile.name}</span>
                <span className="block text-[11px] text-muted-foreground">{displayProfile.role}</span>
              </span>
            </div>
            {/* Avatar initial — mobile only */}
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground sm:hidden">
              {displayProfile.name.charAt(0)}
            </span>
            {/* Use <a> not <Link> so sign-out is a real full-page GET,
                not an RSC soft-navigation that would leak the redirect payload */}
            <a
              href="/api/auth/sign-out"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-background px-3 text-sm font-medium text-foreground transition hover:bg-muted"
            >
              <LogOut className="size-4 text-muted-foreground" />
              <span className="text-sm">Logout</span>
            </a>
          </nav>
        ) : (
          <>
            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`group relative inline-flex h-11 items-center rounded-full px-3 text-sm font-medium transition-colors hover:text-ink xl:px-4 ${isActive(link.href) ? "text-ink" : "text-muted-foreground"}`}
                >
                  {link.label}
                  <span className={`absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-brand-red transition-transform duration-200 group-hover:scale-x-100 xl:left-4 xl:right-4 ${isActive(link.href) ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              ))}

              <span className="mx-3 hidden h-5 w-px bg-border xl:block" />

              {/* Phone */}
              <a
                href={`tel:${SITE.phone1Tel}`}
                className="hidden h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-ink xl:flex"
              >
                <Phone className="size-3.5 text-brand-red" aria-hidden />
                {SITE.phone1}
              </a>

              <span className="mx-3 h-5 w-px bg-border" />

              <Link href="/login" className="inline-flex h-11 items-center px-2 text-sm font-semibold text-ink underline-offset-4 hover:underline">
                Log In
              </Link>

              <Link href="/developments" className={pill("red", "ml-2 h-11 px-5")}>
                Reserve a Stand
              </Link>
            </nav>

            {/* Mobile toggle */}
            <button
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-white text-ink transition hover:bg-muted lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </>
        )}
        </div>

        {/* Mobile menu */}
        {mobileOpen && !displayProfile && (
          <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border/60 bg-white pb-6 lg:hidden">
            <div className={CONTAINER}>
              <nav className="flex flex-col divide-y divide-border border-b border-border">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`flex min-h-12 items-center text-lg font-medium ${isActive(link.href) ? "text-brand-red" : "text-ink"}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link href="/developments" onClick={() => setMobileOpen(false)} className={pill("red", "px-3")}>
                  Reserve a Stand
                </Link>
                <a href={`tel:${SITE.phone1Tel}`} className={pill("outline", "px-3")}>
                  <Phone className="size-4 text-brand-red" aria-hidden />
                  Call Us
                </a>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-ink"
                >
                  <LogIn className="size-4 text-brand-red" aria-hidden />
                  Log In
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
