import { ArrowRight } from "lucide-react";
import { CONTAINER, PillLink } from "@/components/marketing";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className={cn(CONTAINER, "flex min-h-[60vh] flex-col items-center justify-center py-20 text-center")}>
      <h1 className="title-1 max-w-3xl">This Page Has Moved On.</h1>
      <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
        Error 404: the page you are looking for doesn&apos;t exist or has been moved. These are good places to pick things up again.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <PillLink href="/developments">
          Explore Developments <ArrowRight className="size-4" aria-hidden />
        </PillLink>
        <PillLink href="/contact" variant="outline">
          Contact Amata
        </PillLink>
        <PillLink href="/" variant="outline" className="border-transparent bg-transparent">
          Back to Home
        </PillLink>
      </div>
    </main>
  );
}
