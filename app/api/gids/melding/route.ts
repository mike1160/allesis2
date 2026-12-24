import { type NextRequest, NextResponse } from "next/server";
import { haalMelding, isKenmerk, mailMelding } from "@/lib/gids-melding";

export const dynamic = "force-dynamic";

/** De gids meldt hier een kenmerk. Een onbekend kenmerk of een melding die al gemaild is, levert geen mail op. */
export async function POST(req: NextRequest) {
  const { id } = (await req.json().catch(() => ({}))) as { id?: unknown };
  if (!isKenmerk(id)) return NextResponse.json({ ok: false }, { status: 404 });
  try {
    const m = await haalMelding(id);
    if (!m) return NextResponse.json({ ok: false }, { status: 404 });
    if (!m.gemaild) await mailMelding(id, m);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[gids] melding mailen mislukt", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
