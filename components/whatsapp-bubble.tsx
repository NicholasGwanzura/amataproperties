"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/config";
import { LISTINGS } from "@/lib/listings";
import { cn } from "@/lib/utils";

export function WhatsAppBubble() {
  const pathname = usePathname();
  // Listing detail pages show their own fixed Call / WhatsApp bar on mobile.
  const hasMobileBar = LISTINGS.some((l) => pathname === `/developments/${l.slug}`);

  // The home hero search sits where the bubble floats, so wait until it has scrolled away.
  const [overSearch, setOverSearch] = useState(pathname === "/");
  useEffect(() => {
    const search = document.getElementById("hero-search");
    if (!search) {
      setOverSearch(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setOverSearch(entry.isIntersecting || entry.boundingClientRect.top > 0);
    });
    observer.observe(search);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={waLink("Hello Amata, I would like to enquire about a property.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Amata on WhatsApp"
      className={cn(
        "fixed bottom-5 right-5 z-50 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 ring-4 ring-white transition-colors hover:bg-[#20bd5a] lg:size-14 print:hidden",
        hasMobileBar && "max-lg:hidden",
        overSearch && "hidden",
      )}
    >
      <MessageCircle className="size-6 lg:size-7" fill="currentColor" aria-hidden />
    </a>
  );
}
