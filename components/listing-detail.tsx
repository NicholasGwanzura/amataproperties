import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Check, Clock, FileCheck2, Mail, MapPin, MapPinned, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { DevelopmentsMapLoader } from "@/components/developments-map-loader";
import { DetailSection, FactsBar, IconTile, SectionHead } from "@/components/detail-ui";
import { ListingCard } from "@/components/listing-card";
import { appUrl, company, waLink } from "@/config";
import { LISTINGS, listingFromPrice, listingHighestPrice, listingSizeRange, type Listing } from "@/lib/listings";
import { toTitleCase } from "@/lib/title-case";
import { usd } from "@/lib/utils";

function jsonLd(listing: Listing) {
  const url = appUrl(`/developments/${listing.slug}`);
  const image = appUrl(listing.heroImage);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: toTitleCase(listing.name),
      description: listing.summary,
      image,
      category: listing.category,
      url,
      brand: { "@type": "Organization", name: company.name },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: listingFromPrice(listing),
        highPrice: listingHighestPrice(listing),
        offerCount: listing.options.length,
        availability: "https://schema.org/InStock",
        url,
      },
      location: {
        "@type": "Place",
        name: listing.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: listing.area,
          addressRegion: listing.city,
          addressCountry: "ZW",
        },
        geo: { "@type": "GeoCoordinates", latitude: listing.coordinates.lat, longitude: listing.coordinates.lng },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: appUrl("/") },
        { "@type": "ListItem", position: 2, name: "Developments", item: appUrl("/developments") },
        { "@type": "ListItem", position: 3, name: toTitleCase(listing.name), item: url },
      ],
    },
  ];
}

export function ListingDetail({ listing }: { listing: Listing }) {
  const name = toTitleCase(listing.name);
  const fromPrice = listingFromPrice(listing);
  const vatPct = `${+(listing.vatRate * 100).toFixed(1)}%`;
  const enquiryOption = listing.options.length === 1 ? listing.options[0].label : "stand options";
  const waText = `Hello Amata, I'm interested in ${name} (${enquiryOption}). Please send me more information.`;
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(`Enquiry: ${name}`)}&body=${encodeURIComponent(waText)}`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${listing.name}, ${listing.location}, Zimbabwe`)}`;
  const authorityShort = listing.localAuthority
    ? (listing.localAuthority.match(/\(([^)]+)\)/)?.[1] ?? listing.localAuthority)
    : undefined;
  const otherListings = LISTINGS.filter((l) => l.slug !== listing.slug).slice(0, 2);

  const pin = {
    slug: listing.slug,
    name: listing.name,
    badge: listing.badge,
    location: listing.location,
    fromPrice: usd(fromPrice),
    href: `/developments/${listing.slug}`,
    lat: listing.coordinates.lat,
    lng: listing.coordinates.lng,
    approximate: listing.coordinates.approximate,
  };

  const facts = [
    { label: "Stand Size", value: listingSizeRange(listing) },
    { label: "Rate (Excl. VAT)", value: `${usd(listing.pricePerSqmExVat)} / sqm` },
    { label: "Total From (Incl. VAT)", value: usd(fromPrice) },
    { label: "Deposit", value: `${listing.depositPercent}%` },
    { label: "Payment Term", value: `${listing.paymentMonths} Months` },
    ...(listing.localAuthority && authorityShort
      ? [{ label: "Local Authority", value: authorityShort, title: listing.localAuthority }]
      : []),
  ];

  const hasDates = listing.progress.targetCompletion || listing.progress.readyToBuild;

  return (
    <main className="pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(listing)).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className="relative min-h-[52vh] overflow-hidden bg-ink">
        <Image src={listing.heroImage} alt={name} fill priority className="object-cover opacity-60" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-4 pb-20 pt-24 text-white">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/developments" className="hover:text-white hover:underline">Developments</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">{name}</li>
            </ol>
          </nav>
          <span className="mb-4 inline-flex w-fit rounded-full bg-brand-red px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
            {listing.badge}
          </span>
          <h1 className="font-display max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">{name}</h1>
          <p className="mt-4 text-base font-semibold text-white sm:text-lg">{toTitleCase(listing.headline)}</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-brand-red-on-dark">
            <MapPinned className="size-4" /> {listing.location}
          </p>
        </div>
      </section>

      <FactsBar facts={facts} />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-12 lg:grid-cols-[1fr_380px] lg:gap-12">
        <div className="min-w-0">
          {/* Description */}
          <DetailSection>
            <SectionHead eyebrow={listing.category} title="About This Development" />
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-[#1a1515]/75">
              {listing.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </DetailSection>

          {/* Gallery */}
          {listing.gallery.length > 1 && (
            <DetailSection>
              <SectionHead eyebrow="Visuals" title="Gallery" />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {listing.gallery.map((src, i) => (
                  <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="card-surface group relative block aspect-[4/3] overflow-hidden" aria-label={`Open ${name} image ${i + 1} full size`}>
                    <Image src={src} alt={`${name}, image ${i + 1}`} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
                  </a>
                ))}
              </div>
            </DetailSection>
          )}

          {/* Pricing */}
          <DetailSection>
            <SectionHead eyebrow="Transparent Pricing" title="Pricing & Payment" />
            <div className={`mt-6 grid gap-6 ${listing.options.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {listing.options.map((o) => {
                const depositShare = Math.min(100, Math.max(0, (o.deposit / o.totalInclVat) * 100));
                const rows: [string, string, boolean?][] = [
                  ["Stand Size", `${o.sizeSqm.toLocaleString("en-US")} sqm`],
                  ["Price per sqm (Excl. VAT)", usd(listing.pricePerSqmExVat)],
                  ["VAT", vatPct],
                  ["Total Price (Incl. VAT)", usd(o.totalInclVat), true],
                  [`Deposit (${listing.depositPercent}%)`, usd(o.deposit)],
                  ["Balance", usd(o.balance)],
                  [`Monthly Instalment (${listing.paymentMonths} Months)`, usd(o.monthlyInstalment), true],
                ];
                return (
                  <div key={o.label} className="card-surface overflow-hidden">
                    <div className="flex items-start justify-between gap-4 border-b border-[#1a1515]/10 px-5 py-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Option</p>
                        <p className="mt-0.5 text-lg font-semibold">{o.label} Stand</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Total (Incl. VAT)</p>
                        <p className="mt-0.5 text-lg font-semibold tabular-nums">{usd(o.totalInclVat)}</p>
                      </div>
                    </div>

                    <div className="px-5 pt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-red">Payment at a Glance</p>
                      <div className="mt-3 grid grid-cols-[1fr_1fr_auto] gap-x-4 gap-y-3 sm:gap-x-6">
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">Deposit ({listing.depositPercent}%)</p>
                          <p className="mt-1 text-base font-semibold tabular-nums sm:text-xl">{usd(o.deposit)}</p>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">Then</p>
                          <p className="mt-1 text-base font-semibold tabular-nums sm:text-xl">{usd(o.monthlyInstalment)}</p>
                          <p className="text-xs text-muted-foreground">/ month</p>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">For</p>
                          <p className="mt-1 text-base font-semibold tabular-nums sm:text-xl">{listing.paymentMonths}</p>
                          <p className="text-xs text-muted-foreground">months</p>
                        </div>
                      </div>
                      <div
                        className="mt-4 flex h-2 overflow-hidden rounded-full bg-[#1a1515]/10"
                        role="img"
                        aria-label={`Deposit is ${Math.round(depositShare)}% of the total price`}
                      >
                        <div className="h-full bg-brand-red" style={{ width: `${depositShare}%` }} />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
                        <span>Deposit</span>
                        <span>Balance</span>
                      </div>
                    </div>

                    <table className="mt-4 w-full text-sm">
                      <tbody>
                        {rows.map(([label, value, strong]) => (
                          <tr key={label} className="odd:bg-[#1a1515]/[0.03]">
                            <th scope="row" className={`px-5 py-3 text-left ${strong ? "font-semibold" : "font-medium text-muted-foreground"}`}>
                              {label}
                            </th>
                            <td className={`px-5 py-3 text-right tabular-nums ${strong ? "font-semibold" : ""}`}>{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
            {listing.vatInclusiveRatePerSqm && (
              <p className="mt-4 text-sm text-muted-foreground">
                VAT-inclusive rate: {usd(listing.vatInclusiveRatePerSqm, { decimals: 3 })} per sqm.
              </p>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              Prices in US dollars. VAT at 15.5%. Prices and availability subject to change; confirm with Amata before payment.
            </p>
          </DetailSection>

          {/* Documents */}
          <DetailSection>
            <SectionHead eyebrow="Peace of Mind" title="Documentation & Compliance" />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {listing.documents.map((d) => (
                <li key={d} className="card-surface flex items-center gap-4 p-4">
                  <IconTile><FileCheck2 className="size-5" /></IconTile>
                  <span className="text-sm font-medium">{d}</span>
                </li>
              ))}
              {listing.localAuthority && (
                <li className="card-surface flex items-center gap-4 p-4">
                  <IconTile><ShieldCheck className="size-5" /></IconTile>
                  <span className="text-sm font-medium">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Local Authority</span>
                    {listing.localAuthority}
                  </span>
                </li>
              )}
            </ul>
          </DetailSection>

          {/* Progress */}
          <DetailSection>
            <SectionHead eyebrow="Status" title="Development Progress" />
            {hasDates && (
              <dl className="mt-6 flex flex-wrap gap-3">
                {listing.progress.targetCompletion && (
                  <div className="card-surface px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Target Completion</dt>
                    <dd className="mt-0.5 text-base font-semibold">{listing.progress.targetCompletion}</dd>
                  </div>
                )}
                {listing.progress.readyToBuild && (
                  <div className="card-surface px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Expected Ready to Build</dt>
                    <dd className="mt-0.5 text-base font-semibold">{listing.progress.readyToBuild}</dd>
                  </div>
                )}
              </dl>
            )}
            <ol className="mt-6">
              {listing.progress.items.map((item, i) => {
                const done = item.status === "complete";
                const last = i === listing.progress.items.length - 1;
                return (
                  <li key={item.label} className="relative flex gap-4 pb-6 last:pb-0">
                    {!last && <span aria-hidden className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-[#1a1515]/15" />}
                    {done ? (
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-red text-white">
                        <Check className="size-4" />
                      </span>
                    ) : (
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-amber-500 bg-white text-amber-600">
                        <Clock className="size-4" />
                      </span>
                    )}
                    <div className="flex flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-1">
                      <span className="text-sm font-semibold">{item.label}</span>
                      {done ? (
                        <span className="text-xs font-semibold text-muted-foreground">Complete</span>
                      ) : (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">In Progress</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </DetailSection>

          {/* Highlights */}
          {listing.highlights && listing.highlights.length > 0 && (
            <DetailSection>
              <SectionHead eyebrow="Why Here" title="Strategic Location & Key Features" />
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {listing.highlights.map((h) => (
                  <div key={h.title} className="card-surface p-5">
                    <IconTile><BadgeCheck className="size-5" /></IconTile>
                    <p className="mt-4 text-base font-semibold">{toTitleCase(h.title)}</p>
                    <p className="mt-1.5 text-sm leading-6 text-[#1a1515]/70">{h.detail}</p>
                  </div>
                ))}
              </div>
            </DetailSection>
          )}

          {/* Site plan */}
          {listing.sitePlan && (
            <DetailSection id="site-plan">
              <SectionHead eyebrow="Stand Layout" title="Site Plan" />
              <figure className="card-surface mt-6 overflow-hidden">
                <a href={listing.sitePlan.src} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[4/3] bg-white" aria-label={`Open the ${name} site plan full size`}>
                  <Image src={listing.sitePlan.src} alt={`${name} site plan showing the stand layout`} fill className="object-contain p-2 transition group-hover:scale-[1.01]" sizes="(min-width: 1024px) 760px, 100vw" />
                </a>
                <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1a1515]/10 px-5 py-4 text-sm text-muted-foreground">
                  <span>{listing.sitePlan.caption}</span>
                  <a href={listing.sitePlan.src} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-[#1a1515]/15 bg-white px-5 text-sm font-semibold text-foreground transition hover:border-brand-red/40 hover:bg-muted">
                    <MapPinned className="size-4 text-brand-red" /> View Full Size
                  </a>
                </figcaption>
              </figure>
            </DetailSection>
          )}

          {/* Location */}
          <DetailSection>
            <SectionHead eyebrow={listing.location} title="Location" />
            <div className="card-surface mt-6 overflow-hidden">
              <DevelopmentsMapLoader pins={[pin]} single />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1a1515]/10 px-5 py-4">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-brand-red" />
                  {name}, {listing.location}
                </p>
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-[#1a1515]/15 bg-white px-5 text-sm font-semibold transition hover:border-brand-red/40 hover:bg-muted"
                >
                  <MapPin className="size-4 text-brand-red" /> Get Directions
                </a>
              </div>
            </div>
          </DetailSection>
        </div>

        {/* Enquiry */}
        <aside className="lg:pb-14">
          <div id="enquire" className="scroll-mt-28 rounded-2xl bg-ink p-6 text-white shadow-lg lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red-on-dark">Talk to Amata</p>
            <h2 className="mt-2 text-xl font-semibold">Enquire About {name}</h2>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-white/60">From (Incl. VAT)</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">{usd(fromPrice)}</p>
            <p className="mt-3 text-sm leading-6 text-white/75">Our team can share documents, availability and next steps.</p>
            <div className="mt-5 space-y-2.5">
              <a href={`tel:${company.phone1Tel}`} className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-red text-sm font-semibold text-white transition hover:opacity-90">
                <Phone className="size-4" /> Call {company.phone1}
              </a>
              <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white text-sm font-semibold text-ink transition hover:bg-white/90">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
              <a href={mailto} className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/20 text-sm font-semibold text-white transition hover:bg-white/10">
                <Mail className="size-4" /> Email Us
              </a>
            </div>
            <Link href="/contact" className="mt-4 block text-center text-sm font-semibold text-brand-red-on-dark underline-offset-4 hover:underline">
              Send an Enquiry Online &rarr;
            </Link>
            <p className="mt-5 text-xs leading-5 text-white/60">
              Prices in US dollars. VAT at 15.5%. Prices and availability subject to change; confirm with Amata before payment.
            </p>
          </div>
        </aside>
      </div>

      {/* More developments */}
      {otherListings.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-14">
          <div className="border-t border-[#1a1515]/10 pt-12 sm:pt-14">
            <SectionHead eyebrow="Keep Exploring" title="More Developments" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherListings.map((l) => (
                <ListingCard key={l.slug} listing={l} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-[#1a1515]/10 bg-white/95 px-4 pt-3 backdrop-blur pb-[max(0.75rem,env(safe-area-inset-bottom))] print:hidden lg:hidden">
        <a href={`tel:${company.phone1Tel}`} className="flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-red text-sm font-semibold text-white">
          <Phone className="size-4" /> Call
        </a>
        <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-ink text-sm font-semibold text-white">
          <MessageCircle className="size-4" /> WhatsApp
        </a>
      </div>
    </main>
  );
}
