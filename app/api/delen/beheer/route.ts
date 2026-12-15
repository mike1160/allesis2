import { z } from "zod";
import { beheerder } from "@/lib/delen/beheer";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { json, leesInvoer, mis, STORING } from "@/lib/delen/route";
import { verversDelen } from "@/lib/delen/ververs";

const Ids = z.array(z.uuid()).min(1, "Vink eerst een bijdrage aan.").max(200, "Doe er hooguit 200 tegelijk.");
const Schema = z.discriminatedUnion("actie", [
  z.object({ actie: z.literal("beoordelen"), ids: Ids, status: z.enum(["goedgekeurd", "afgewezen", "in_wacht"]), reden: z.string().max(300).nullable().default(null) }),
  z.object({ actie: z.literal("meldingen_afhandelen"), id: z.uuid() }),
]);

export async function POST(request: Request) {
  const wie = await beheerder();
  if (!wie) return mis("Log opnieuw in met je 2FA-code.", 401);
  const { data, antwoord } = await leesInvoer(request, Schema);
  if (antwoord) return antwoord;
  try {
    const db = beheerDb();
    if (data.actie === "beoordelen") {
      const rijen = goed<unknown[]>(await db.rpc("delen_beoordelen", { p_ids: data.ids, p_status: data.status, p_reden: data.reden, p_actor: wie }));
      verversDelen();
      return json({ ok: true, aantal: rijen.length });
    }
    return json({ ok: true, aantal: goed<number>(await db.rpc("delen_meldingen_afhandelen", { p_bijdrage: data.id, p_actor: wie })) });
  } catch {
    return mis(STORING, 503);
  }
}
