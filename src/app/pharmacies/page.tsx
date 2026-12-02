import type { Metadata } from "next";

import { PharmacyDirectory } from "@/components/pharmacy-directory";
import { getPharmacies } from "@/lib/pharmalink/queries";

export const metadata: Metadata = {
  title: "Pharmacies",
};

export default async function PharmaciesPage() {
  const pharmacies = await getPharmacies();
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70">
        <div aria-hidden="true" className="pl-contours pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pharmacies</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Independent pharmacies that share their stock on PharmaLink. Open one to see what
            it has today.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
        <PharmacyDirectory pharmacies={pharmacies} />
      </div>
    </>
  );
}
