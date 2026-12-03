"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { askForLocationOnce } from "@/hooks/use-user-location";
import type { Suggestion } from "@/lib/pharmalink/queries";
import { cn } from "@/lib/utils";

const EXAMPLES = ["Paracetamol", "Amoxicillin", "Losartan", "Metformin", "Cetirizine", "Salbutamol", "Omeprazole"];

/** Bold the part of a suggestion that the visitor has typed. */
function Highlighted({ text, term }: { text: string; term: string }) {
  const i = text.toLowerCase().indexOf(term.trim().toLowerCase());
  if (i < 0 || !term.trim()) return <>{text}</>;
  const end = i + term.trim().length;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-semibold text-primary">{text.slice(i, end)}</strong>
      {text.slice(end)}
    </>
  );
}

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
  const router = useRouter();
  const listId = useId();

  // On the home page the example in the box changes now and then, so it never feels static.
  const [exampleIdx, setExampleIdx] = useState(0);
  useEffect(() => {
    if (!lg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setExampleIdx((i) => (i + 1) % EXAMPLES.length), 3500);
    return () => clearInterval(id);
  }, [lg]);

  // Autocomplete: medicine names that are in stock somewhere, fetched as the visitor types.
  const [value, setValue] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const typed = useRef(false); // only suggest once the visitor has typed

  useEffect(() => {
    const term = value.trim();
    if (!typed.current || term.length < 2) {
      setSuggestions([]);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(term)}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data: unknown = await res.json();
        // Keep only well-formed entries, so an unexpected response can never break the page.
        const list = Array.isArray(data)
          ? data.filter(
              (x): x is Suggestion =>
                typeof x?.label === "string" && typeof x?.query === "string",
            )
          : [];
        setSuggestions(list);
        setActive(-1);
      } catch {
        // aborted or offline: suggestions are optional
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value]);

  const showList = open && suggestions.length > 0;

  function choose({ query }: Suggestion) {
    setValue(query);
    setOpen(false);
    setSuggestions([]);
    askForLocationOnce();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      // With the list open, Escape only closes it; the browser would also clear the box.
      if (showList) e.preventDefault();
      setOpen(false);
      return;
    }
    if (!suggestions.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter" && showList && active >= 0) {
      e.preventDefault();
      choose(suggestions[active]);
    }
  }

  return (
    <Form
      action="/search"
      role="search"
      onSubmit={askForLocationOnce}
      className={cn(
        "relative flex w-full items-center gap-2 rounded-xl border-2 border-primary/25 bg-card p-1.5 shadow-[0_3px_0_oklch(0.48_0.19_260/0.16)] transition-shadow focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30",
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
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
        required
        minLength={2}
        maxLength={60}
        autoComplete="off"
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => {
          typed.current = true;
          setValue(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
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

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Medicine suggestions"
          className="pl-fade absolute top-full right-0 left-0 z-40 mt-2 overflow-hidden rounded-xl border-2 border-primary/25 bg-card py-1 shadow-[0_10px_24px_oklch(0.24_0.06_258/0.16)]"
        >
          {suggestions.map((s, i) => (
            <li
              key={s.label}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              // mousedown (not click) so the choice lands before the input loses focus
              onMouseDown={(e) => {
                e.preventDefault();
                choose(s);
              }}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "flex cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-base",
                i === active && "bg-brand-soft",
              )}
            >
              <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 truncate">
                <Highlighted text={s.label} term={value} />
              </span>
            </li>
          ))}
        </ul>
      )}
    </Form>
  );
}
