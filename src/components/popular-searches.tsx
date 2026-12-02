"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const THEMES = [
  { label: "Fever & pain", items: ["Paracetamol", "Ibuprofen", "Mefenamic Acid"] },
  { label: "Cough & cold", items: ["Carbocisteine", "Ambroxol", "Loratadine"] },
  { label: "Allergy", items: ["Cetirizine", "Loratadine"] },
  { label: "Blood pressure", items: ["Losartan", "Amlodipine"] },
  { label: "Diabetes", items: ["Metformin", "Gliclazide"] },
  { label: "Infection", items: ["Amoxicillin", "Azithromycin"] },
  { label: "Stomach", items: ["Omeprazole", "Loperamide", "Oral Rehydration Salts"] },
  { label: "Asthma", items: ["Salbutamol"] },
];

const ROTATE_MS = 5000;

/** Themed search suggestions. They rotate on their own until the visitor touches them. */
export function PopularSearches({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    if (hovering || chosen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % THEMES.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [hovering, chosen]);

  const theme = THEMES[active];

  return (
    <div
      className={cn("space-y-3 text-sm", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div role="group" aria-label="Suggestion themes" className="flex flex-wrap gap-x-4 gap-y-1">
        {THEMES.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setChosen(true);
            }}
            className={cn(
              "border-b-2 pb-0.5 text-xs font-semibold tracking-wide uppercase transition-colors",
              i === active
                ? "border-warm text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={active} className="pl-fade flex min-h-9 flex-wrap items-center gap-2">
        {theme.items.map((name) => (
          <Link
            key={name}
            href={`/search?q=${encodeURIComponent(name)}`}
            className="rounded-md border border-dashed border-primary/30 bg-transparent px-3 py-1.5 transition-colors hover:border-primary/40 hover:bg-brand-soft hover:text-primary"
          >
            {name}
          </Link>
        ))}
      </div>
    </div>
  );
}
