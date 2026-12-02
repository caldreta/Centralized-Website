import Link from "next/link";

import { cn } from "@/lib/utils";

const POPULAR = ["Paracetamol", "Amoxicillin", "Losartan", "Metformin", "Cetirizine", "Salbutamol"];

export function PopularSearches({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2 text-sm", className)}>
      <span className="text-muted-foreground">Popular:</span>
      {POPULAR.map((name) => (
        <Link
          key={name}
          href={`/search?q=${encodeURIComponent(name)}`}
          className="rounded-md border border-dashed border-primary/30 bg-transparent px-3 py-1.5 transition-colors hover:border-primary/40 hover:bg-brand-soft hover:text-primary"
        >
          {name}
        </Link>
      ))}
    </div>
  );
}
