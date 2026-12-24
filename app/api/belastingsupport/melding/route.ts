import { type NextRequest, NextResponse } from "next/server";
import { haalBsMelding, isKenmerk, mailBsMelding } from "@/lib/belastingsupport";

export const dynamic = "force-dynamic";

/** Belastingsupport meldt hier een kenmerk. Onbekend of al gemaild levert geen mail op. */
export async function POST(req: NextRequest) {
  const { id } = ((await req.json().catch(() => null)) ?? {}) as { id?: unknown };
  if (!isKenmerk(id)) return NextResponse.json({ ok: false }, { status: 404 });
  try {
    const m = await haalBsMelding(id);
    if (!m) return NextResponse.json({ ok: false }, { status: 404 });
    if (!m.gemaild) await mailBsMelding(id, m);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[belastingsupport] melding mailen mislukt", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
