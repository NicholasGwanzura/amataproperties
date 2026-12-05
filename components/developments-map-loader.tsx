"use client";

import dynamic from "next/dynamic";
import type { MapPin } from "@/components/developments-map";

const DevelopmentsMap = dynamic(
  () => import("@/components/developments-map").then((m) => m.DevelopmentsMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[360px] animate-pulse bg-muted/30 sm:h-[420px] lg:h-[480px]" />
    ),
  },
);

export function DevelopmentsMapLoader({ pins, single }: { pins: MapPin[]; single?: boolean }) {
  return <DevelopmentsMap pins={pins} single={single} />;
}
