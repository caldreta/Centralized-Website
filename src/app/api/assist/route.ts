import { NextRequest, NextResponse } from "next/server";

import { askAssistant, BUSY_MESSAGE, isAssistantEnabled } from "@/lib/pharmalink/assistant";

// Best-effort limits (per server instance): protects the free quota from abuse.
const PER_IP_PER_MINUTE = 20;
const DAILY_CAP = 1500;
const hits = new Map<string, number[]>();
let day = "";
let dayCount = 0;

function busy(status = 429) {
  return NextResponse.json({ kind: "busy", message: BUSY_MESSAGE, pharmacies: [], searchHref: null }, { status });
}

export async function POST(request: NextRequest) {
  if (!isAssistantEnabled()) return NextResponse.json({ error: "disabled" }, { status: 404 });

  let message = "";
  let previous = "";
  try {
    const body = await request.json();
    if (typeof body?.message === "string") message = body.message.trim().slice(0, 300);
    if (typeof body?.previous === "string") previous = body.previous.slice(0, 300);
  } catch {}
  if (message.length < 2) return NextResponse.json({ error: "empty" }, { status: 400 });

  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    dayCount = 0;
  }
  if (dayCount >= DAILY_CAP) return busy();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= PER_IP_PER_MINUTE) return busy();
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) hits.clear();
  dayCount++;

  const reply = await askAssistant(message, previous);
  return NextResponse.json(reply, { headers: { "Cache-Control": "no-store" } });
}
