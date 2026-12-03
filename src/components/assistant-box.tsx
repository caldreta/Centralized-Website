"use client";

import { Loader2, MapPin, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { useUserLocation } from "@/hooks/use-user-location";
import { directionsUrl, distanceKm, telHref } from "@/lib/pharmalink/format";
import type { AssistantReply } from "@/lib/pharmalink/assistant";

type Msg = { role: "user"; text: string } | { role: "bot"; reply: AssistantReply };

const EXAMPLES = [
  "Closest pharmacy with paracetamol?",
  "Which pharmacies are open now in Tanza?",
  "May cetirizine ba sa General Trias?",
];
const FALLBACK: AssistantReply = {
  kind: "busy",
  message: "The assistant is unavailable right now. Please use the search box.",
  pharmacies: [],
  nearest: false,
  searchHref: null,
};

/** Floating chat: a button pinned to the bottom-right that opens a small chat window. */
export function AssistantBox() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const { position, requestLocation } = useUserLocation();
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function ask(message: string) {
    const q = message.trim();
    if (q.length < 2 || loading) return;
    setText("");
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setLoading(true);
    let reply = FALLBACK;
    try {
      const res = await fetch("/api/assist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: q, previous: [...msgs].reverse().find((x) => x.role === "user")?.text ?? "" }),
      });
      const data = await res.json();
      if (data && typeof data.message === "string" && Array.isArray(data.pharmacies)) reply = data;
    } catch {}
    setMsgs((m) => [...m, { role: "bot", reply }]);
    setLoading(false);
  }

  function sorted(r: AssistantReply) {
    return [...r.pharmacies].sort((a, b) => (position ? distanceKm(position, a) - distanceKm(position, b) : 0));
  }

  return (
    <div className="fixed right-4 bottom-20 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section
          role="dialog"
          aria-label="Ask PharmaLink"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="pl-fade flex h-[min(34rem,calc(100dvh-10rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-2xl sm:w-96"
        >
          <header className="flex items-center gap-2 bg-primary px-4 py-3 text-primary-foreground">
            <Sparkles className="size-5" aria-hidden="true" />
            <div className="flex-1 leading-tight">
              <p className="font-heading font-semibold">Ask PharmaLink</p>
              <p className="text-xs opacity-80">AI · finds medicines in stock, no medical advice</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-md p-1 hover:bg-white/15">
              <X className="size-5" />
            </button>
          </header>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-background p-3 text-sm">
            <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-secondary px-3 py-2">
              Hi! Ask me which pharmacy has a medicine, in English or Filipino.
            </p>
            {msgs.length === 0 && (
              <div className="flex flex-col items-start gap-2">
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => void ask(ex)}
                    className="rounded-full border border-primary/25 bg-card px-3 py-1.5 text-left text-xs text-primary hover:bg-secondary"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            )}
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <p key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-primary-foreground">
                  {m.text}
                </p>
              ) : (
                <div key={i} className="space-y-2">
                  <p className="max-w-[90%] rounded-2xl rounded-bl-sm bg-secondary px-3 py-2">{m.reply.message}</p>
                  {m.reply.nearest && m.reply.pharmacies.length > 0 &&
                    (position ? (
                      <p className="max-w-[90%] rounded-2xl rounded-bl-sm bg-brand-soft px-3 py-2 font-medium">
                        Closest to you: {sorted(m.reply)[0].name}, about {distanceKm(position, sorted(m.reply)[0]).toFixed(1)} km away.
                      </p>
                    ) : (
                      <button type="button" onClick={requestLocation} className="rounded-full border border-primary/25 bg-card px-3 py-1.5 text-xs text-primary hover:bg-secondary">
                        Use my location to find the closest
                      </button>
                    ))}
                  {sorted(m.reply)
                    .map((p) => (
                      <div key={p.id} className="rounded-lg border border-l-4 border-l-status-in bg-card p-3">
                        <Link href={`/pharmacies/${p.id}`} onClick={() => setOpen(false)} className="font-semibold text-primary hover:underline">
                          {p.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {p.address}
                          {position && ` · ${distanceKm(position, p).toFixed(1)} km away`}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {p.openText}
                          {p.needsPrescription && " · Prescription required"}
                        </p>
                        {p.medicines.length > 0 && <p className="text-xs">In stock: {p.medicines.join(", ")}</p>}
                        <div className="mt-1.5 flex gap-3 text-xs">
                          <a href={directionsUrl(p)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                            <MapPin className="size-3.5" /> Directions
                          </a>
                          {p.contactNumber && (
                            <a href={telHref(p.contactNumber)} className="inline-flex items-center gap-1 text-primary hover:underline">
                              <Phone className="size-3.5" /> Call
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  {m.reply.searchHref && (
                    <Link href={m.reply.searchHref} onClick={() => setOpen(false)} className="text-xs text-primary hover:underline">
                      See full search results
                    </Link>
                  )}
                </div>
              ),
            )}
            {loading && (
              <p className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-secondary px-3 py-2 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Checking stock…
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="flex gap-2 border-t border-border bg-card p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void ask(text);
            }}
          >
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, 300))}
              aria-label="Your question"
              placeholder="Type a medicine or question…"
              className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            <button
              type="submit"
              disabled={loading || text.trim().length < 2}
              aria-label="Send"
              className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
            >
              <Send className="size-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Ask PharmaLink, AI assistant"}
        className="flex h-14 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-lg ring-4 ring-primary/20 transition hover:scale-105 focus-visible:ring-ring/60 focus-visible:outline-none"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask PharmaLink"}</span>
      </button>
    </div>
  );
}
