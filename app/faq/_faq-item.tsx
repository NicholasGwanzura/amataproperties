"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { toTitleCase } from "@/lib/title-case";

export function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-question`;
  const panelId = `${id}-answer`;

  return (
    <div className="border-b border-[#1a1515]/15">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-center justify-between gap-4 min-h-14 py-4 text-left text-base font-semibold text-foreground transition hover:text-primary"
        >
          {toTitleCase(q)}
          <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform group-hover:text-primary", open && "rotate-180")} />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="pb-5 pr-8 text-base leading-7 text-muted-foreground">{a}</p>
      </div>
    </div>
  );
}
