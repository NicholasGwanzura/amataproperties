import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Eyebrow plus serif h2 used for every section on development detail pages. */
export function SectionHead({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">
          <span className="h-px w-7 bg-brand-red" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-base leading-7 text-[#1a1515]/75">{children}</p>}
    </div>
  );
}

/** Detail-page section with consistent rhythm and a subtle separator between sections. */
export function DetailSection({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("border-t border-[#1a1515]/10 py-12 first:border-t-0 first:pt-0 sm:py-14", className)}>
      {children}
    </section>
  );
}

export type Fact = { label: string; value: string; title?: string };

/** One bar of key facts that overlaps the bottom of the hero. */
export function FactsBar({ facts }: { facts: Fact[] }) {
  return (
    <div className="mx-auto -mt-12 max-w-7xl px-4">
      <dl className="card-surface relative z-10 overflow-hidden">
        <div className="-mb-px -mr-px grid grid-cols-2 sm:grid-cols-3 lg:[grid-template-columns:repeat(var(--facts),minmax(0,1fr))]" style={{ "--facts": facts.length } as React.CSSProperties}>
          {facts.map((f) => (
            <div key={f.label} className="min-w-0 border-b border-r border-[#1a1515]/10 p-4 max-sm:[&:last-child:nth-child(odd)]:col-span-2 sm:p-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{f.label}</dt>
              <dd title={f.title} className="mt-1.5 text-base font-semibold leading-snug tabular-nums [overflow-wrap:anywhere] sm:text-lg">
                {f.value}
              </dd>
            </div>
          ))}
        </div>
      </dl>
    </div>
  );
}

export function IconTile({ children }: { children: ReactNode }) {
  return <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-red/10 text-brand-red">{children}</span>;
}
