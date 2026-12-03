import type { Metadata } from "next";

import { AI_FAQ, FAQ } from "@/lib/pharmalink/faq";
import { isAssistantEnabled } from "@/lib/pharmalink/assistant";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/70">
        <div
          aria-hidden="true"
          className="pl-contours pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-3xl space-y-3 px-4 py-10 sm:py-14">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-sky uppercase">
            <span className="h-px w-8 bg-sky" aria-hidden="true" />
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
          {(isAssistantEnabled() ? [...FAQ, AI_FAQ] : FAQ).map((item) => (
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
