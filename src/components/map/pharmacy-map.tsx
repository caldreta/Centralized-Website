"use client";

import dynamic from "next/dynamic";

import { cn } from "@/lib/utils";

import { MapErrorBoundary } from "./map-error-boundary";
import type { PharmacyMapProps } from "./types";

// Leaflet touches `window` on import, so it only loads in the browser.
const PharmacyMapInner = dynamic(() => import("./pharmacy-map-inner"), {
  ssr: false,
  loading: () => (
    <div className="pl-map-loading grid size-full place-items-center text-sm text-muted-foreground">
      Loading map…
    </div>
  ),
});

export function PharmacyMap({
  className,
  ...props
}: PharmacyMapProps & { className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border bg-muted shadow-[0_1px_3px_rgb(15_40_40/0.05)]",
        className,
      )}
      role="region"
      aria-label="Map of pharmacies"
    >
      <MapErrorBoundary>
        <PharmacyMapInner {...props} />
      </MapErrorBoundary>
    </div>
  );
}
