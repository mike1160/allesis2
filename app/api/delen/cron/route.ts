import { createHash, timingSafeEqual } from "node:crypto";
import { delenAan } from "@/lib/delen/aan";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { json, mis, STORING } from "@/lib/delen/route";

export const dynamic = "force-dynamic";
const som = (s: string) => createHash("sha256").update(s).digest();

/** Draait elke ochtend via vercel.json: bewaartermijnen uitvoeren. Stuurt sinds 1 januari 2027 geen mail meer: het project staat op pauze. */
export async function GET(request: Request) {
  const geheim = process.env.CRON_SECRET?.trim();
  if (!geheim || !timingSafeEqual(som(request.headers.get("authorization") ?? ""), som(`Bearer ${geheim}`))) return mis("Geen toegang.", 401);
  if (!delenAan()) return json({ ok: true, uit: true });
  try {
    const opgeruimd = goed<Record<string, number>>(await beheerDb().rpc("delen_opruimen"));
    return json({ ok: true, opgeruimd });
  } catch {
    return mis(STORING, 503);
  }
}
