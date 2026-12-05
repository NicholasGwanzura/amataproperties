"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/config";
import { LISTINGS } from "@/lib/listings";
import { cn } from "@/lib/utils";

export function WhatsAppBubble() {
  const pathname = usePathname();
  // Listing detail pages show their own fixed Call / WhatsApp bar on mobile.
  const hasMobileBar = LISTINGS.some((l) => pathname === `/developments/${l.slug}`);

  return (
    <a
      href={waLink("Hello Amata, I would like to enquire about a property.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Amata on WhatsApp"
      className={cn(
        "fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 ring-4 ring-white transition hover:-translate-y-1 hover:bg-[#20bd5a] print:hidden",
        hasMobileBar && "max-lg:hidden",
      )}
    >
      <MessageCircle className="size-7" fill="currentColor" />
      <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[#25D366]/35" />
    </a>
  );
}
