import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Assistant } from "@/components/assistant";
import { PharmacyMap } from "@/components/map/pharmacy-map";
import { PopularSearches } from "@/components/popular-searches";
import { SearchForm } from "@/components/search-form";
import { buttonVariants } from "@/components/ui/button";
import { getPharmacies } from "@/lib/pharmalink/queries";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Search your medicine",
    body: "Type the generic or brand name. No account needed.",
  },
  {
    title: "See who has it",
    body: "Pharmacies with stock appear on the map, nearest first if you share your location.",
  },
  {
    title: "Visit the pharmacy",
    body: "Get directions or call ahead, then buy at the counter as usual.",
  },
];

export default async function HomePage() {
  const pharmacies = await getPharmacies();
  const cities = new Set(pharmacies.map((p) => p.city));

  return (
    <>
      <section className="relative z-10 overflow-x-clip border-b border-border/70 bg-gradient-to-b from-[oklch(0.935_0.045_248)] to-background">
        {/* contour lines, like a map of the pilot area */}
        <div aria-hidden="true" className="pl-contours pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl space-y-8 px-4 pt-14 pb-16 sm:pt-24 sm:pb-24">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-sky uppercase">
            <span className="h-px w-8 bg-sky" aria-hidden="true" />
            {pharmacies.length > 0
              ? `${pharmacies.length} ${pharmacies.length === 1 ? "pharmacy" : "pharmacies"} in Trece Martires, Tanza & General Trias`
              : "Pilot pharmacies in Trece Martires, Tanza & General Trias are joining soon"}
          </p>
          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
              Find your medicine <span className="text-primary">before you leave home</span>
            </h1>
            <p className="max-w-xl text-pretty text-muted-foreground sm:text-lg">
              See which nearby pharmacies have it in stock, so you only make one trip.
            </p>
          </div>
          <SearchForm size="lg" className="max-w-2xl text-left" />
          <PopularSearches />
        </div>
      </section>

      <Assistant className="mx-auto mt-10 w-[calc(100%-2rem)] max-w-3xl" />

      <section aria-labelledby="how-heading" className="mx-auto w-full max-w-6xl px-4 py-14">
        <h2 id="how-heading" className="sr-only">
          How it works
        </h2>
        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-0">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4 sm:block sm:border-l sm:border-border sm:px-8 sm:first:border-l-0 sm:first:pl-0">
              <span className="font-heading text-5xl leading-none font-medium text-sky sm:block" aria-hidden="true">
                {i + 1}
              </span>
              <div className="sm:mt-3">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="pharmacies-heading" className="mx-auto w-full max-w-6xl px-4 pb-16">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="pharmacies-heading" className="text-2xl font-semibold tracking-tight">
              Participating pharmacies
            </h2>
            <p className="text-sm text-muted-foreground">
              {pharmacies.length > 0 ? (
                <>
                  {pharmacies.length} {pharmacies.length === 1 ? "pharmacy" : "pharmacies"} across{" "}
                  {cities.size} {cities.size === 1 ? "city" : "cities"} in Cavite
                </>
              ) : (
                "The first pharmacies appear here once they finish counting their stock."
              )}
            </p>
          </div>
          <Link
            href="/pharmacies"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 gap-1.5 rounded-lg border-primary/30 bg-card px-4")}
          >
            Browse pharmacies <ArrowRight className="size-4" />
          </Link>
        </div>
        <PharmacyMap
          className="h-80 border-2 border-primary/20 sm:h-96"
          points={pharmacies.map((p) => ({
            id: p.id,
            name: p.name,
            latitude: p.latitude,
            longitude: p.longitude,
            popupDetail: p.address,
            href: `/pharmacies/${p.id}`,
          }))}
        />
      </section>
    </>
  );
}
