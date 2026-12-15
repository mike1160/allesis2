import type { NextRequest } from "next/server";
import { maakIcs, vandaag } from "@/lib/thailand-pakket/pakket";
import { leesLink, planRijen } from "../stel-samen";

export function GET(req: NextRequest) {
  const l = leesLink(Object.fromEntries(req.nextUrl.searchParams));
  if (!l) return new Response("Not found", { status: 404 });
  const rijen = planRijen(l.b, l.taal).rijen.filter((r) => r.dag >= vandaag());
  return new Response(maakIcs(l.ref, rijen), {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="thailand-allesis.ics"', "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
