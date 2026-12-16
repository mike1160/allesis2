import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import { delenAan } from "@/lib/delen/aan";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import type { Soort } from "@/lib/delen/soorten";

/** Wat de openbare sleutel mag lezen. Meer kolommen vragen geeft een fout van de database. */
const OPENBAAR = "id, slug, soort, thema, titel, tekst, vraag_id, herkomst, kwaliteit, aantal_hielp, aantal_herken, aantal_dank, gepubliceerd_op";

export type Bijdrage = {
  id: string; slug: string; soort: Soort; thema: string; titel: string; tekst: string; vraag_id: string | null;
  herkomst: "bezoeker" | "team"; kwaliteit: number; aantal_hielp: number; aantal_herken: number; aantal_dank: number; gepubliceerd_op: string;
};

/** Service role: alleen in server-routes en het beheer. */
export function beheerDb(): SupabaseClient {
  const db = getSupabaseAdmin();
  if (!db) throw new Error("SUPABASE_SERVICE_ROLE_KEY ontbreekt");
  return db;
}

let lezer: SupabaseClient | null = null;

/**
 * Weigert de database tijdens het bouwen, dan bouwen we de pagina leeg in plaats van heel allesis.nl tegen te houden.
 * Bij de eerstvolgende verversing (minuten tot een uur) komt de inhoud er alsnog in. Buiten het bouwen blijft een fout een fout.
 */
export const leesVeilig: typeof fetch = async (invoer, opties) => {
  if (process.env.NEXT_PHASE !== "phase-production-build") return fetch(invoer, opties);
  const r = await fetch(invoer, opties).catch(() => null);
  if (r?.ok) return r;
  console.warn(`[delen] database niet bereikbaar tijdens het bouwen (${r?.status ?? "geen verbinding"}): pagina wordt eerst leeg gebouwd`);
  return new Response("[]", { status: 200, headers: { "Content-Type": "application/json", "Content-Range": "*/0" } });
};

/**
 * Alle openbare pagina's lezen met de openbare sleutel. Zo beslist de database wat zichtbaar is,
 * en kan een fout in een pagina nooit een tekst uit de wachtrij tonen.
 * Staat Delen uit, dan vragen we niets op: de tabellen bestaan dan misschien nog niet en de build van de hele site zou mislukken.
 */
export function leesDb(): SupabaseClient {
  if (!delenAan()) notFound();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase is niet ingesteld");
  return (lezer ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: leesVeilig } }));
}

export function goed<T>(r: { data: T | null; error: { message: string; code?: string } | null }): T {
  if (r.error) throw Object.assign(new Error(`Database: ${r.error.code ?? ""}`), { melding: r.error.message });
  return r.data as T;
}

type Zoek = { thema?: string; soorten?: Soort[]; volgorde?: "nieuw" | "behulpzaam"; max?: number; minKwaliteit?: number };

export async function openbareBijdragen({ thema, soorten, volgorde = "nieuw", max = 20, minKwaliteit }: Zoek = {}): Promise<Bijdrage[]> {
  let q = leesDb().from("delen_bijdragen").select(OPENBAAR);
  if (thema) q = q.eq("thema", thema);
  if (soorten) q = q.in("soort", soorten);
  if (minKwaliteit) q = q.gte("kwaliteit", minKwaliteit);
  if (volgorde === "behulpzaam") q = q.gt("aantal_hielp", 0).order("aantal_hielp", { ascending: false });
  return goed(await q.order("gepubliceerd_op", { ascending: false }).limit(max)) as Bijdrage[];
}

export async function bijdrageOpSlug(slug: string): Promise<Bijdrage | null> {
  return goed(await leesDb().from("delen_bijdragen").select(OPENBAAR).eq("slug", slug).limit(1) as { data: Bijdrage[] | null; error: null })[0] ?? null;
}

export async function bijdrageOpId(id: string): Promise<Bijdrage | null> {
  return goed(await leesDb().from("delen_bijdragen").select(OPENBAAR).eq("id", id).limit(1) as { data: Bijdrage[] | null; error: null })[0] ?? null;
}

export async function antwoordenOp(vraagId: string): Promise<Bijdrage[]> {
  return goed(
    await leesDb().from("delen_bijdragen").select(OPENBAAR).eq("vraag_id", vraagId).order("aantal_hielp", { ascending: false }).order("gepubliceerd_op", { ascending: true }).limit(50),
  ) as Bijdrage[];
}

/** Het echte aantal openbare ervaringen, zonder vragen. Met thema: alleen dat onderwerp. */
export async function aantalOpenbaar(thema?: string): Promise<number> {
  let q = leesDb().from("delen_bijdragen").select("id", { count: "exact", head: true }).neq("soort", "vraag");
  if (thema) q = q.eq("thema", thema);
  const { count, error } = await q;
  return error ? 0 : (count ?? 0);
}

export async function aantalAntwoorden(vraagIds: string[]): Promise<Map<string, number>> {
  const n = new Map<string, number>();
  if (!vraagIds.length) return n;
  const rijen = goed(await leesDb().from("delen_bijdragen").select("vraag_id").in("vraag_id", vraagIds).limit(1000)) as { vraag_id: string }[];
  for (const r of rijen) n.set(r.vraag_id, (n.get(r.vraag_id) ?? 0) + 1);
  return n;
}

/** Eerst hetzelfde thema, aangevuld met nieuwe bijdragen uit andere thema's. */
export async function verwant(thema: string, zonder: string | null, max = 3): Promise<Bijdrage[]> {
  const soorten: Soort[] = ["tip", "verhaal", "brief", "wijsheid", "ingesproken"];
  const zelfde = await openbareBijdragen({ thema, soorten, max: max + 1 });
  const rest = zelfde.filter((b) => b.id !== zonder).length >= max ? [] : await openbareBijdragen({ soorten, max: max * 3 });
  const uit = new Map([...zelfde, ...rest].filter((b) => b.id !== zonder).map((b) => [b.id, b]));
  return [...uit.values()].slice(0, max);
}

/** Telt een stap in de trechter. Mislukt dat, dan merkt de bezoeker er niets van. */
export async function tel(route: string, stap: string): Promise<void> {
  try {
    await beheerDb().rpc("delen_tel", { p_route: route, p_stap: stap });
  } catch {}
}
