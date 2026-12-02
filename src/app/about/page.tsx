import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

const FAQ = [
  {
    q: "Where does the stock information come from?",
    a: "Each participating pharmacy records its medicines, deliveries, sales and returns in the PharmaLink inventory and point-of-sale system. Every change updates what you see here.",
  },
  {
    q: "Is a medicine guaranteed to be there when I arrive?",
    a: "No. The site shows what the pharmacy last recorded, and stock can sell out in the meantime. For urgent needs, call the pharmacy before you go.",
  },
  {
    q: "Can I order or pay online?",
    a: "No. PharmaLink only shows availability and location. You buy and pay at the pharmacy counter as usual.",
  },
  {
    q: "Why don't I see prices?",
    a: "Each pharmacy sets its own prices. PharmaLink focuses on whether a medicine is available, not on price comparison.",
  },
  {
    q: "What does “Rx” mean?",
    a: "The medicine needs a doctor’s prescription. Bring your prescription to the pharmacy.",
  },
  {
    q: "Does PharmaLink keep my location?",
    a: "No. If you tap “Use my location”, your browser shares it with this page only to sort pharmacies by distance. It is not sent to our database or stored.",
  },
  {
    q: "My pharmacy wants to join. Who do we contact?",
    a: "PharmaLink is in its pilot phase with selected independent pharmacies in Trece Martires City, Tanza and General Trias City. Contact the PharmaLink team at the Lyceum of the Philippines University – Cavite.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70">
        <div
          aria-hidden="true"
          className="pl-contours pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-3xl space-y-3 px-4 py-10 sm:py-14">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-warm uppercase">
            <span className="h-px w-8 bg-warm" aria-hidden="true" />
            Capstone project · LPU–Cavite
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            About PharmaLink
          </h1>
          <p className="text-pretty text-muted-foreground">
            PharmaLink connects the inventories of independent pharmacies in
            Cavite into one place where anyone can check whether a medicine is
            available nearby, so you can avoid going from store to store. It is
            a Software Engineering project of the College of Computer Studies,
            Lyceum of the Philippines University – Cavite.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-3xl px-4 py-10">
        <dl className="divide-y divide-border/60 rounded-xl border bg-card shadow-[0_1px_3px_rgb(15_40_40/0.04)]">
          {FAQ.map((item) => (
            <div key={item.q} className="space-y-1 p-5">
              <dt className="font-medium">{item.q}</dt>
              <dd className="text-sm text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
