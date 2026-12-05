"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { toTitleCase } from "@/lib/title-case";

export type MapPin = {
  slug: string;
  name: string;
  badge: string;
  location: string;
  fromPrice: string;
  href: string;
  lat: number;
  lng: number;
  approximate: boolean;
};

function esc(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const PIN_SVG = `<svg width="34" height="44" viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M17 1C8.2 1 1 8 1 16.6 1 28 17 43 17 43s16-15 16-26.4C33 8 25.8 1 17 1z" fill="#DB1F26" stroke="#ffffff" stroke-width="2"/><circle cx="17" cy="16.5" r="6" fill="#ffffff"/></svg>`;

export function DevelopmentsMap({ pins, single = false }: { pins: MapPin[]; single?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasApproximate = pins.some((p) => p.approximate);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || pins.length === 0) return;
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    import("leaflet").then((L) => {
      if (cancelled || !containerRef.current) return;
      map = L.map(containerRef.current, {
        scrollWheelZoom: false,
        keyboard: true,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      // Avoid scroll-jacking: enable wheel zoom only after the user clicks the map.
      map.on("click", () => map?.scrollWheelZoom.enable());
      map.on("mouseout", () => map?.scrollWheelZoom.disable());

      const bounds = L.latLngBounds([]);
      for (const pin of pins) {
        const icon = L.divIcon({
          className: "amata-pin",
          html: `<div style="position:relative;width:34px;height:44px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))">${PIN_SVG}</div>${
            single
              ? ""
              : `<span style="position:absolute;left:38px;top:8px;white-space:nowrap;background:#0d0b0c;color:#fff;font:600 11px/1 system-ui,sans-serif;padding:4px 7px;border-radius:999px">${esc(toTitleCase(pin.name))}</span>`
          }`,
          iconSize: [34, 44],
          iconAnchor: [17, 43],
          popupAnchor: [0, -40],
        });

        const marker = L.marker([pin.lat, pin.lng], {
          icon,
          title: toTitleCase(pin.name),
          alt: `${toTitleCase(pin.name)} location`,
          keyboard: true,
        }).addTo(map);

        marker.bindPopup(
          `<div style="min-width:180px;font-family:system-ui,sans-serif">
            <p style="margin:0;font-size:15px;font-weight:700;color:#0d0b0c">${esc(toTitleCase(pin.name))}</p>
            <p style="margin:2px 0 0;font-size:12px;color:#555">${esc(pin.location)}</p>
            <p style="margin:6px 0 0"><span style="display:inline-block;background:#DB1F26;color:#fff;font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px">${esc(pin.badge)}</span></p>
            <p style="margin:6px 0 0;font-size:13px;font-weight:600;color:#0d0b0c">From ${esc(pin.fromPrice)}</p>
            ${single ? "" : `<a href="${esc(pin.href)}" style="display:inline-block;margin-top:8px;font-size:13px;font-weight:600;color:#DB1F26">View Development</a>`}
          </div>`,
        );
        bounds.extend([pin.lat, pin.lng]);
      }

      if (single || pins.length === 1) {
        map.setView([pins[0].lat, pins[0].lng], single ? 14 : 13);
      } else {
        map.fitBounds(bounds, { paddingTopLeft: [48, 56], paddingBottomRight: [170, 48], maxZoom: 14 });
      }
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [pins, single]);

  return (
    <div>
      <div
        ref={containerRef}
        role="region"
        aria-label="Map of Amata developments"
        className="h-[360px] w-full overflow-hidden bg-muted/30 sm:h-[420px] lg:h-[480px]"
      />
      {hasApproximate && (
        <p className="border-t border-[#1a1515]/10 px-5 py-3 text-xs text-muted-foreground">
          Pin locations are approximate. Contact us for exact directions.
        </p>
      )}
    </div>
  );
}
