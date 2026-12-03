"use client";

import { Loader2, MapPin, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useUserLocation } from "@/hooks/use-user-location";
import { directionsUrl, distanceKm, telHref } from "@/lib/pharmalink/format";
import type { AssistantReply } from "@/lib/pharmalink/assistant";
import { cn } from "@/lib/utils";

const EXAMPLES = ["Which pharmacy in Tanza has paracetamol and is open now?", "May cetirizine ba sa General Trias?"];

export function AssistantBox({ className }: { className?: string }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<AssistantReply | null>(null);
  const { position } = useUserLocation();

  async function ask(message: string) {
    if (message.trim().length < 2 || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/assist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setReply(
        data && typeof data.message === "string" && Array.isArray(data.pharmacies)
          ? data
          : { kind: "busy", message: "The assistant is unavailable right now. Please use the search box.", pharmacies: [], searchHref: null },
      );
    } catch {
      setReply({ kind: "busy", message: "The assistant is unavailable right now. Please use the search box.", pharmacies: [], searchHref: null });
    } finally {
      setLoading(false);
    }
  }

  const pharmacies = reply
    ? [...reply.pharmacies].sort((a, b) =>
        position ? distanceKm(position, a) - distanceKm(position, b) : 0,
      )
    : [];

  return (
    <section aria-labelledby="assist-heading" className={cn("rounded-xl border-2 border-primary/20 bg-card p-4 sm:p-5", className)}>
      <h2 id="assist-heading" className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles className="size-5 text-sky" aria-hidden="true" /> Ask PharmaLink
        <span className="rounded-full bg-sky-soft px-2 py-0.5 text-xs font-medium text-primary">AI · optional</span>
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Ask in your own words. It only checks which pharmacies have a medicine in stock. It gives no medical advice.
      </p>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(text);
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 300))}
          aria-label="Ask a question about medicine availability"
          placeholder={EXAMPLES[0]}
          className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <Button type="submit" disabled={loading} className="h-10 rounded-lg px-4">
          {loading ? <Loader2 className="size-4 animate-spin" aria-label="Asking" /> : "Ask"}
        </Button>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setText(ex);
              void ask(ex);
            }}
            className="rounded-full border border-primary/20 bg-background px-3 py-1 text-xs text-muted-foreground hover:text-foreground"
          >
            {ex}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-3">
        {reply && (
          <div className="pl-fade space-y-3">
            <p className="text-sm">{reply.message}</p>
            {pharmacies.length > 0 && (
              <ul className="space-y-2">
                {pharmacies.map((p) => (
                  <li key={p.id} className="rounded-lg border border-border border-l-4 border-l-status-in bg-background p-3 text-sm">
                    <Link href={`/pharmacies/${p.id}`} className="font-semibold text-primary hover:underline">
                      {p.name}
                    </Link>
                    <p className="text-muted-foreground">
                      {p.address}
                      {position && ` · ${distanceKm(position, p).toFixed(1)} km away`}
                    </p>
                    <p className="text-muted-foreground">{p.openText}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs">
                      <a href={directionsUrl(p)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                        <MapPin className="size-3.5" /> Directions
                      </a>
                      {p.contactNumber && (
                        <a href={telHref(p.contactNumber)} className="inline-flex items-center gap-1 text-primary hover:underline">
                          <Phone className="size-3.5" /> Call
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {reply.searchHref && (
              <Link href={reply.searchHref} className="text-sm text-primary hover:underline">
                See full search results
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
