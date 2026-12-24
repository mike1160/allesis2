import { type NextRequest, NextResponse } from "next/server";
import { isGidsRef } from "@/lib/gids";
import { haalOrderStatus, ingGeconfigureerd, isBetaald } from "@/lib/ing-checkout";

export const dynamic = "force-dynamic";

/** Betaalstatus van een gidsvermelding. Geeft geen klantgegevens en alleen orders met een GID-kenmerk. */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!ingGeconfigureerd()) return NextResponse.json({ fout: "niet beschikbaar" }, { status: 503 });
  const order = await haalOrderStatus(id).catch(() => null);
  const referentie = order?.reference ?? "";
  if (!order || !isGidsRef(referentie)) return NextResponse.json({ fout: "onbekend" }, { status: 404 });
  return NextResponse.json(
    { betaald: isBetaald(order.status), referentie, order: order.id, centen: order.amount?.value ?? 0, test: order.integration?.test === true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
