"use client";

import { LocateFixed, Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useUserLocation } from "@/hooks/use-user-location";
import { AREAS } from "@/lib/pharmalink/areas";
import { cn } from "@/lib/utils";

export function LocationButton() {
  const { location, requestLocation, chooseArea, clearLocation } = useUserLocation();

  // Picked an area instead of sharing a position: say so, and let them change it.
  if (location.status === "ready" && location.source === "area") {
    return (
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">
          Sorted by distance from <strong className="text-foreground">{location.areaName}</strong>
        </span>
        <button
          type="button"
          onClick={clearLocation}
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
        >
          <X className="size-3.5" aria-hidden="true" /> Change
        </button>
      </div>
    );
  }

  const message =
    location.status === "denied"
      ? "Location is blocked. Choose your area instead, or allow it in your browser settings."
      : location.status === "unavailable"
        ? "Couldn't get your location. Choose your area instead, or try again."
        : null;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant={location.status === "ready" ? "secondary" : "outline"}
          onClick={requestLocation}
          disabled={location.status === "locating"}
          className={cn(
            "h-9 gap-2 rounded-full px-4 text-sm",
            location.status === "ready" ? "text-primary" : "bg-card",
          )}
        >
          {location.status === "locating" ? (
            <Loader2 className="animate-spin" />
          ) : (
            <LocateFixed />
          )}
          {location.status === "ready" ? "Sorted by distance" : "Use my location"}
        </Button>
      </div>

      {location.status !== "ready" && (
        <div role="group" aria-label="Or choose your area" className="flex flex-wrap items-center gap-1.5 text-sm">
          <span className="text-muted-foreground">or choose your area:</span>
          {AREAS.map((area) => (
            <button
              key={area.name}
              type="button"
              onClick={() => chooseArea(area)}
              className="rounded-full border border-primary/30 bg-card px-3 py-1 text-xs font-medium transition-colors hover:bg-brand-soft hover:text-primary"
            >
              {area.name}
            </button>
          ))}
        </div>
      )}
      {message && <p className="text-xs text-muted-foreground">{message}</p>}
    </div>
  );
}
