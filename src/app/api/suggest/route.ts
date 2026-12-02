import type { NextRequest } from "next/server";

import { suggestMedicines } from "@/lib/pharmalink/queries";

/** Autocomplete for the search box: medicine names only, never prices or stock counts. */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  try {
    const suggestions = await suggestMedicines(q);
    return Response.json(suggestions, {
      headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" },
    });
  } catch (error) {
    // Suggestions are a convenience; the search itself still works without them.
    console.error("suggest failed:", error);
    return Response.json([]);
  }
}
