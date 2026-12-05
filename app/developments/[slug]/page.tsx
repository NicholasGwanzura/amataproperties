import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Download, Info, MapPinned, Maximize2 } from "lucide-react";
import { ReservationForm } from "@/components/reservation-form";
import { ButtonLink } from "@/components/ui";
import { FactsBar, SectionHead } from "@/components/detail-ui";
import { StandMapLoader } from "@/components/stand-map-loader";
import { StandsExplorer } from "@/components/stands-explorer";
import { getDevelopmentBySlug } from "@/lib/db/queries/developments";
import { appUrl } from "@/config";
import { ListingDetail } from "@/components/listing-detail";
import { getListing, listingFromPrice } from "@/lib/listings";
import { money, usd } from "@/lib/utils";
import { toTitleCase } from "@/lib/title-case";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const listing = getListing(slug);
  if (listing) {
    const title = `${toTitleCase(listing.name)} | ${listing.category} for Sale in ${listing.area}, Harare`;
    const description = `${listing.summary} From ${usd(listingFromPrice(listing))} incl. VAT.`;
    const url = appUrl(`/developments/${slug}`);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: url },
      openGraph: {
        type: "website",
        url,
        title,
        description,
        images: [{ url: listing.heroImage, alt: listing.name }],
      },
      twitter: { card: "summary_large_image", title, description, images: [listing.heroImage] },
    };
  }

  const dev = await getDevelopmentBySlug(slug).catch(() => null);
  if (!dev) return {};

  const description = `${dev.description.slice(0, 155).trimEnd()}…`;
  const url = appUrl(`/developments/${slug}`);

  const ogImageUrl = dev.heroImage?.startsWith("http") ? dev.heroImage : "/opengraph-image.jpg";

  return {
    title: toTitleCase(dev.name),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${toTitleCase(dev.name)} | Amata`,
      description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: dev.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${toTitleCase(dev.name)} | Amata`,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function DevelopmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ stand?: string }>;
}) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (listing) return <ListingDetail listing={listing} />;

  const sp = await searchParams;
  const dev = await getDevelopmentBySlug(slug).catch(() => null);
  if (!dev) notFound();

  const available = dev.stands.filter((s) => s.status === "AVAILABLE");
  const sizes = dev.stands.map((s) => s.sizeSqm);
  const totalStands = dev.stands.length;
  const soldCount = dev.stands.filter((s) => s.status === "SOLD").length;
  const reservedCount = dev.stands.filter((s) => s.status === "RESERVED").length;
  const presaleCount = dev.stands.filter((s) => s.status === "PRESALE").length;

  const avgSize = sizes.reduce((s, v) => s + v, 0) / sizes.length;
  const largeThreshold = Math.round(avgSize * 1.5);
  const largeStands = dev.stands.filter((s) => s.sizeSqm >= largeThreshold);
  const maxSize = Math.max(...sizes);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative min-h-[52vh] overflow-hidden bg-ink">
        <Image
          src={dev.heroImage}
          alt={dev.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-4 pb-20 pt-24 text-white">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/developments" className="hover:text-white hover:underline">Developments</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">{toTitleCase(dev.name)}</li>
            </ol>
          </nav>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-brand-red-on-dark">
            <MapPinned className="size-4" /> {dev.location}, {dev.province}
          </p>
          <h1 className="font-display max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            {toTitleCase(dev.name)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white sm:text-lg">
            {dev.description}
          </p>
        </div>
      </section>

      {/* ── Quick Stats ── */}
      <FactsBar
        facts={[
          { label: "Starting Price", value: money(Number(dev.startingPrice)) },
          { label: "Price Per Sqm", value: money(Number(dev.pricePerSqm)) },
          { label: "Deposit Required", value: money(Number(dev.depositAmount)) },
          { label: "Stand Sizes", value: `${Math.min(...sizes)}–${maxSize} sqm`, title: `${totalStands} total stands` },
          ...(largeStands.length > 0
            ? [{ label: "Large Stands", value: String(largeStands.length), title: `${largeThreshold}+ sqm, up to ${maxSize} sqm` }]
            : []),
        ]}
      />

      {/* ── Main Content + Sidebar ── */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-12 pb-14 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0 space-y-12">
          {/* Overview */}
          <div>
            <SectionHead eyebrow="Overview" title="Development Details">
              {dev.description}
            </SectionHead>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {dev.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 card-surface p-4">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="text-sm font-semibold">{amenity}</span>
                </div>
              ))}
            </div>
            {/* Infrastructure status */}
            <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <Info className="mt-0.5 size-4 shrink-0" />
              <span>{dev.infrastructureStatus}</span>
            </div>
            {/* Large stand callout */}
            {largeStands.length > 0 && (
              <div className="mt-3 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm text-foreground">
                <Maximize2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <strong>{largeStands.length} large stand{largeStands.length === 1 ? "" : "s"}</strong> available at{" "}
                  {largeThreshold}+ sqm, including sizes up to <strong>{maxSize} sqm</strong> — ideal for buyers wanting extra space.
                </span>
              </div>
            )}
          </div>

          {/* Gallery */}
          <div>
            <SectionHead title="Gallery" />
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {dev.gallery.map((image) => (
                <a
                  key={image}
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card-surface card-interactive relative aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={image}
                    alt={`${dev.name} gallery image`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 100vw"
                  />
                </a>
              ))}
            </div>
          </div>

          {!!dev.geoJson && (
            <div>
              <SectionHead title="Interactive GIS Stand Map">
                Green is available, yellow is presale, orange is reserved, red is sold, and grey is
                blocked.
              </SectionHead>
              <div className="card-surface mt-5 overflow-hidden">
                <StandMapLoader
                  stands={dev.stands.map((s) => ({
                    id: s.id,
                    standNumber: s.standNumber,
                    sizeSqm: s.sizeSqm,
                    price: Number(s.price),
                    status: s.status,
                  }))}
                  geoJson={dev.geoJson}
                />
              </div>
            </div>
          )}

          {/* Stands Table */}
          <div id="stands">
            <SectionHead
              title="Available Stands"
              eyebrow={`${available.length} of ${totalStands} Available`}
            >
              {soldCount > 0 || reservedCount > 0 || presaleCount > 0
                ? `${soldCount} sold · ${reservedCount} reserved · ${presaleCount} in presale`
                : "All stands currently available for reservation."}
            </SectionHead>
            <div className="mt-5">
              {available.length > 0 ? (
                <StandsExplorer
                  stands={available.map((s) => ({
                    id: s.id,
                    standNumber: s.standNumber,
                    sizeSqm: s.sizeSqm,
                    price: Number(s.price),
                    status: s.status,
                  }))}
                  largeThreshold={largeThreshold}
                />
              ) : (
                <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
                  No stands currently available. Check back soon or contact our sales team.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Right Sidebar ── */}
        <aside className="space-y-6">
          {/* Pricing Card */}
          <div className="card-surface p-5">
            <h2 className="font-display text-2xl font-semibold">Pricing &amp; Terms</h2>
            <div className="mt-4 space-y-4">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Infrastructure Status</p>
                <p className="text-sm font-semibold">{dev.infrastructureStatus}</p>
              </div>
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Payment Terms</p>
                <p className="text-sm leading-6 text-muted-foreground">{dev.paymentTerms}</p>
              </div>
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Terms &amp; Conditions</p>
                <p className="text-sm leading-6 text-muted-foreground">{dev.termsAndConditions}</p>
              </div>
            </div>
            <ButtonLink
              href={dev.brochureUrl ?? "#"}
              className="mt-5 w-full"
            >
              <Download className="mr-2 size-4" /> Download Brochure
            </ButtonLink>
          </div>

          {/* Reservation Form - Sticky on desktop */}
          <div className="card-surface overflow-hidden">
            <div className="border-b border-primary/10 bg-gradient-to-r from-primary/5 to-transparent px-5 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">Quick Reserve</p>
            </div>
            <ReservationForm development={dev} preselectedStandId={sp.stand} />
          </div>
        </aside>
      </section>
    </main>
  );
}
