import { z } from "zod";
import { beheerDb, goed } from "@/lib/delen/opslag";
import { mailLinkKlopt } from "@/lib/delen/themamail";

/** Afmelden met de knop in het mailprogramma zelf (RFC 8058): die stuurt een POST zonder verdere vragen. */
export async function POST(request: Request) {
  const u = new URL(request.url);
  const id = u.searchParams.get("id") ?? "";
  if (!z.uuid().safeParse(id).success || !mailLinkKlopt("afmelden", id, u.searchParams.get("s") ?? "")) return new Response(null, { status: 400 });
  try {
    goed(await beheerDb().rpc("delen_mail_afmelden", { p_id: id }));
    return new Response(null, { status: 200 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
