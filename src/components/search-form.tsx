"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EXAMPLES = ["Paracetamol", "Amoxicillin", "Losartan", "Metformin", "Cetirizine", "Salbutamol", "Omeprazole"];

export function SearchForm({
  defaultValue = "",
  size = "default",
  autoFocus = false,
  className,
}: {
  defaultValue?: string;
  size?: "default" | "lg";
  autoFocus?: boolean;
  className?: string;
}) {
  const lg = size === "lg";
  // On the home page the example in the box changes now and then, so it never feels static.
  const [exampleIdx, setExampleIdx] = useState(0);
  useEffect(() => {
    if (!lg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setExampleIdx((i) => (i + 1) % EXAMPLES.length), 3500);
    return () => clearInterval(id);
  }, [lg]);
  return (
    <Form
      action="/search"
      role="search"
      className={cn(
        "flex w-full items-center gap-2 rounded-xl border-2 border-primary/25 bg-card p-1.5 shadow-[0_3px_0_oklch(0.4_0.085_165/0.12)] transition-shadow focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30",
        className,
      )}
    >
      <label htmlFor="medicine-search" className="sr-only">
        Medicine name
      </label>
      <Search
        aria-hidden="true"
        className={cn("ml-2.5 shrink-0 text-muted-foreground", lg ? "size-5" : "size-4.5")}
      />
      <input
        id="medicine-search"
        name="q"
        type="search"
        required
        minLength={2}
        maxLength={60}
        autoComplete="off"
        autoFocus={autoFocus}
        defaultValue={defaultValue}
        placeholder={`Medicine name, e.g. ${lg ? EXAMPLES[exampleIdx] : "Paracetamol"}`}
        className={cn(
          "min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground",
          lg ? "h-11 text-base sm:h-12 sm:text-lg" : "h-10 text-base",
        )}
      />
      <Button
        type="submit"
        className={cn("shrink-0 rounded-lg font-semibold", lg ? "h-11 px-5 text-base sm:h-12 sm:px-6" : "h-10 px-5")}
      >
        Search
      </Button>
    </Form>
  );
}
