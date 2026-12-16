import { createHash, timingSafeEqual } from "node:crypto";
import { delenAan } from "@/lib/delen/aan";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { wachtrijBericht } from "@/lib/delen/post";
import { json, mis, STORING } from "@/lib/delen/route";

export const dynamic = "force-dynamic";
const som = (s: string) => createHash("sha256").update(s).digest();

/** Draait elke ochtend via vercel.json: bewaartermijnen uitvoeren en het team een seintje geven als er iets wacht. */
export async function GET(request: Request) {
  const geheim = process.env.CRON_SECRET?.trim();
  if (!geheim || !timingSafeEqual(som(request.headers.get("authorization") ?? ""), som(`Bearer ${geheim}`))) return mis("Geen toegang.", 401);
  if (!delenAan()) return json({ ok: true, uit: true });
  try {
    const db = beheerDb();
    const opgeruimd = goed<Record<string, number>>(await db.rpc("delen_opruimen"));
    const wacht = await db.from("delen_bijdragen").select("id", { count: "exact", head: true }).eq("status", "in_wacht");
    const meldingen = goed(await db.from("delen_meldingen").select("bijdrage_id").is("afgehandeld_op", null).limit(1000)) as { bijdrage_id: string }[];
    const gemeld = new Set(meldingen.map((m) => m.bijdrage_id)).size;
    if (wacht.count || gemeld) await wachtrijBericht(wacht.count ?? 0, gemeld);
    return json({ ok: true, opgeruimd });
  } catch {
    return mis(STORING, 503);
  }
}
